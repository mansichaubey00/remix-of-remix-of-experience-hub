// Never attach the current project's session or a caller-supplied return URL.
// The destination manages its own account and validates access independently.
const notesOrigin = "https://id-preview--9084174c-f602-4ffd-91f0-cb5fffe2edec.lovable.app";

export function notesDestination(section: "library" | "upload") {
  return new URL(`/${section}`, notesOrigin).href;
}