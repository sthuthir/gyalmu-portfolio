import { handleUploadPresigned, type HandleUploadPresignedBody } from "@vercel/blob/client";
import { issueSignedToken } from "@vercel/blob";
import { NextResponse } from "next/server";
import { isAuthed } from "@/lib/auth";
import { ALLOWED_UPLOAD_TYPES, MAX_UPLOAD_BYTES } from "@/lib/uploads";

// Hands the browser a short-lived presigned URL so large files go straight to Vercel Blob
// (serverless functions can't accept request bodies over ~4.5 MB). Works with both the
// OIDC store connection (BLOB_STORE_ID) and a classic BLOB_READ_WRITE_TOKEN.
export async function POST(request: Request) {
  const body = (await request.json()) as HandleUploadPresignedBody;
  try {
    const result = await handleUploadPresigned({
      body,
      request,
      getSignedToken: async (pathname) => {
        if (!(await isAuthed())) throw new Error("Not signed in");
        const token = await issueSignedToken({
          pathname,
          operations: ["put"],
          allowedContentTypes: ALLOWED_UPLOAD_TYPES,
          maximumSizeInBytes: MAX_UPLOAD_BYTES,
          validUntil: Date.now() + 30 * 60 * 1000,
        });
        return {
          token,
          urlOptions: {
            allowedContentTypes: ALLOWED_UPLOAD_TYPES,
            maximumSizeInBytes: MAX_UPLOAD_BYTES,
            addRandomSuffix: true,
          },
        };
      },
    });
    return NextResponse.json(result);
  } catch (error) {
    console.error("Upload token error", error);
    return NextResponse.json({ error: (error as Error).message }, { status: 400 });
  }
}
