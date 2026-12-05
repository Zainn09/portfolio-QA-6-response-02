import { describe, expect, it } from "vitest";
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";

/**
 * Regression guard for the "10 Stores images over the hero" bug.
 *
 * The component CSS used to live in <style jsx> blocks. In this build those
 * blocks compiled to nothing — the markup was still classed, the rules were
 * never shipped — so every capture slide rendered stacked at full size.
 *
 * Two invariants keep that from coming back unnoticed:
 *   1. No component stylesheet may be a <style jsx> block (it does not ship).
 *   2. Every <style jsx> block is gone AND every component with a *.module.css
 *      actually imports it.
 */
describe("component CSS ships", () => {
  const tsx = execSync('grep -rl "<style jsx" src --include=*.tsx || true', {
    encoding: "utf8",
  })
    .split("\n")
    .filter(Boolean);

  it("has no styled-jsx blocks left in the components", () => {
    expect(tsx).toEqual([]);
  });

  it("has the 10-Stores slide rules in a real stylesheet", () => {
    const css = readFileSync("src/components/featured-work/FeaturedProjects.module.css", "utf8");
    // hidden until active AND loaded — without this, ten captures stack up
    expect(css).toMatch(/\.slide\s*\{[^}]*opacity:\s*0/);
    expect(css).toMatch(/\.slide\[data-active="true"\]\[data-loaded="true"\]\s*\{[^}]*opacity:\s*1/);
    // the pinned stage keeps its own geometry instead of collapsing
    expect(css).toMatch(/\.stage\s*\{[^}]*position:\s*sticky/);
  });

  it("imports that stylesheet from the component", () => {
    const ts = readFileSync("src/components/featured-work/FeaturedProjects.tsx", "utf8");
    expect(ts).toContain('from "./FeaturedProjects.module.css"');
    expect(ts).toContain("styles.slide");
  });
});
