import { describe, expect, it } from "vitest";
import { notesDestination } from "@/lib/notes-navigation";

describe("connected Notes navigation", () => {
  it("opens the referenced project's library", () => {
    expect(notesDestination("library")).toBe("https://id-preview--9084174c-f602-4ffd-91f0-cb5fffe2edec.lovable.app/library");
  });

  it("opens uploads on the same trusted destination", () => {
    expect(notesDestination("upload")).toBe("https://id-preview--9084174c-f602-4ffd-91f0-cb5fffe2edec.lovable.app/upload");
  });

  it("never forwards session tokens, return URLs or fragments", () => {
    for (const section of ["library", "upload"] as const) {
      const url = new URL(notesDestination(section));
      expect(url.protocol).toBe("https:");
      expect(url.search).toBe("");
      expect(url.hash).toBe("");
      expect(url.username).toBe("");
      expect(url.password).toBe("");
    }
  });
});