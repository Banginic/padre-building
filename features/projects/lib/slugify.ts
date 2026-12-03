// lib/slugify.ts

/**
 * Converts a string into a URL-safe slug.
 * Handles French accents/diacritics (é, è, ç, ô, etc.) correctly.
 */
export function slugify(input: string): string {
  return input
    .normalize("NFD")                  // split accented chars into base + diacritic
    .replace(/[\u0300-\u036f]/g, "")   // strip the diacritics
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")      // remove anything not alphanumeric/space/hyphen
    .replace(/\s+/g, "-")              // spaces -> hyphens
    .replace(/-+/g, "-")               // collapse multiple hyphens
    .replace(/^-+|-+$/g, "");          // trim leading/trailing hyphens
}