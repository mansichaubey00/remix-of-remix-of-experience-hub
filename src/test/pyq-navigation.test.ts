import { describe, expect, it } from "vitest";

import { isPyqCourseSlug, pyqCourses, pyqCourseDestination } from "@/lib/pyq-navigation";

describe("connected PYQ navigation", () => {
  it("opens the original B.Tech papers", () => {
    expect(pyqCourseDestination("btech")).toBe("https://graphic-era-question-bank.vercel.app/course/btech");
  });

  it("encodes course names without changing the trusted destination", () => {
    expect(pyqCourseDestination("bcom h")).toBe("https://graphic-era-question-bank.vercel.app/course/bcom%20h");
  });

  it("accepts only the 14 known course routes", () => {
    expect(pyqCourses).toHaveLength(14);
    expect(isPyqCourseSlug("btech")).toBe(true);
    expect(isPyqCourseSlug("../../auth")).toBe(false);
    expect(isPyqCourseSlug("unknown")).toBe(false);
  });

  it("never forwards session tokens, return URLs or fragments", () => {
    for (const course of pyqCourses) {
      const url = new URL(pyqCourseDestination(course.slug));
      expect(url.protocol).toBe("https:");
      expect(url.origin).toBe("https://graphic-era-question-bank.vercel.app");
      expect(url.search).toBe("");
      expect(url.hash).toBe("");
      expect(url.username).toBe("");
      expect(url.password).toBe("");
    }
  });
});
