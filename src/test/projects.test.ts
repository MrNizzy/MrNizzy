import { describe, expect, it } from 'vitest';
import { PROJECTS } from '../data/projects';

const KEBAB_CASE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

describe('project case study data', () => {
  it('has 15 projects with unique stable kebab-case slugs', () => {
    expect(PROJECTS).toHaveLength(15);

    const slugs = PROJECTS.map((project) => project.slug);
    for (const slug of slugs) {
      expect(slug).toMatch(KEBAB_CASE);
    }
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs).toEqual(expect.arrayContaining(['froggy-cam', 'ngx-icons-extra']));
  });

  it('provides required bilingual case study copy and substantial highlights', () => {
    for (const project of PROJECTS) {
      for (const language of ['en', 'es'] as const) {
        const caseStudy = project.caseStudy;
        expect(caseStudy.challenge[language].trim().length).toBeGreaterThan(0);
        expect(caseStudy.approach[language].trim().length).toBeGreaterThan(0);
        expect(Array.isArray(caseStudy.highlights[language])).toBe(true);
        expect(caseStudy.highlights[language].length).toBeGreaterThanOrEqual(3);
        for (const highlight of caseStudy.highlights[language]) {
          expect(highlight.trim().length).toBeGreaterThan(0);
        }
      }
    }
  });

  it('keeps existing project data invariants', () => {
    for (const project of PROJECTS) {
      expect(project.title.trim().length).toBeGreaterThan(0);
      expect(project.images.length).toBeGreaterThan(0);
      for (const image of project.images) {
        expect(image.trim().length).toBeGreaterThan(0);
      }
      expect(project.description?.en.trim().length ?? 0).toBeGreaterThan(0);
      expect(project.description?.es.trim().length ?? 0).toBeGreaterThan(0);
      for (const link of project.links) {
        const url = new URL(link.url);
        expect(url.protocol).toBe('https:');
      }
    }
  });
});
