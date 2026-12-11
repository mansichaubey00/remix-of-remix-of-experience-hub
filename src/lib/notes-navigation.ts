// Never attach the current project's session or a caller-supplied return URL.
// The destination manages its own account and validates access independently.
const notesOrigin = "https://noteswap-blue.vercel.app";

export function notesDestination(section: "library" | "upload") {
  return new URL(`/${section}`, notesOrigin).href;
}