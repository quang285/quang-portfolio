// Newest first. Each entry is one line and an optional link. Leave an array empty to show "Nothing here yet."
export interface ArchiveEntry { year: string; title: string; kind: string; link?: { label: string; href: string } }

// Small projects without their own page. Projects with `archived: true` are added to this section automatically.
export const archive: ArchiveEntry[] = [];

// Notes: knowledge posts.
export const notes: ArchiveEntry[] = [];
