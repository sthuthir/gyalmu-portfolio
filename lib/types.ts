export type Media = {
  url: string;
  width: number;
  height: number;
  type: "image" | "video";
};

export type GalleryItem = Media & {
  caption?: string;
  /** Force this item onto its own full-width row. */
  full?: boolean;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  published: boolean;
  /** Big handwritten label printed on the CD, e.g. "no.3". */
  discLabel: string;
  discColor: string;
  discTextColor: string;
  /** Optional artwork printed on the CD face instead of a flat colour. */
  discArt: Media | null;
  category: string;
  year: string;
  client: string;
  role: string;
  description: string;
  cover: Media | null;
  gallery: GalleryItem[];
};

export type Fact = { label: string; value: string };
export type Song = { title: string; artist: string };

export type Settings = {
  heroLine1: string;
  heroLine2: string;
  heroSub: string;
  heroPhoto: Media | null;
  email: string;
  aboutPhoto: Media | null;
  aboutCaption: string;
  /** Plain text. *word* renders italic, ~word~ renders in red pen. Blank line = new paragraph. */
  bio: string;
  facts: Fact[];
  playlist: {
    heading: string;
    url: string;
    code: Media | null;
    songs: Song[];
  };
};

export type Content = {
  settings: Settings;
  projects: Project[];
};
