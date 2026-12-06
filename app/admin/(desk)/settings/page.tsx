import { SettingsEditor } from "@/components/admin/SettingsEditor";
import { getContentFresh, storageMode } from "@/lib/content";

export default async function SettingsPage() {
  const { settings } = await getContentFresh();
  return <SettingsEditor initial={settings} mode={storageMode()} />;
}
