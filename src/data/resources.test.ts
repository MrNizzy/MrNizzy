import { describe, expect, it } from 'vitest';
import { localized } from '../i18n/types';
import {
  RESOURCES,
  RESOURCE_CATEGORY_LABELS,
  RESOURCE_TYPE_LABELS,
  SORT_ORDERS,
  SORT_ORDER_LABELS,
  sortResources,
  type Resource,
} from './resources';

function makeResource(id: string, name: string, added: string): Resource {
  return {
    id,
    name,
    url: `https://example.com/${id}`,
    description: localized('Description', 'Descripcion'),
    type: 'Tool',
    category: 'AI',
    added,
  };
}

describe('resource catalog', () => {
  it('has unique stable ids, https URLs and bilingual copy', () => {
    const ids = new Set<string>();

    for (const resource of RESOURCES) {
      expect(resource.id).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(ids.has(resource.id)).toBe(false);
      ids.add(resource.id);

      expect(resource.url.startsWith('https://')).toBe(true);
      expect(resource.description.en.trim()).not.toBe('');
      expect(resource.description.es.trim()).not.toBe('');

      expect(RESOURCE_TYPE_LABELS[resource.type].en).toBeTruthy();
      expect(RESOURCE_TYPE_LABELS[resource.type].es).toBeTruthy();
      expect(RESOURCE_CATEGORY_LABELS[resource.category].en).toBeTruthy();
      expect(RESOURCE_CATEGORY_LABELS[resource.category].es).toBeTruthy();

      for (const tag of resource.tags ?? []) {
        expect(tag.en.trim()).not.toBe('');
        expect(tag.es.trim()).not.toBe('');
      }
    }
  });

  it('provides English and Spanish labels for every sort order', () => {
    for (const order of SORT_ORDERS) {
      expect(SORT_ORDER_LABELS[order].en).toBeTruthy();
      expect(SORT_ORDER_LABELS[order].es).toBeTruthy();
    }
  });
});

describe('sortResources', () => {
  const catalog = [
    makeResource('beta', 'beta', '2026-01-02'),
    makeResource('alpha', 'Alpha', '2026-01-02'),
    makeResource('gamma', 'gamma', '2026-01-03'),
  ];

  it('does not mutate the input catalog', () => {
    const before = catalog.map((resource) => resource.id);

    sortResources(catalog, 'Z–A');
    sortResources(catalog, 'Newest');
    sortResources(catalog, 'Oldest');

    expect(catalog.map((resource) => resource.id)).toEqual(before);
  });

  it('sorts A–Z and Z–A with ties keeping catalog order', () => {
    expect(sortResources(catalog, 'A–Z').map(({ id }) => id)).toEqual([
      'alpha',
      'beta',
      'gamma',
    ]);
    expect(sortResources(catalog, 'Z–A').map(({ id }) => id)).toEqual([
      'gamma',
      'beta',
      'alpha',
    ]);
  });

  it('orders Newest and Oldest by date, later catalog entries winning date ties', () => {
    expect(sortResources(catalog, 'Newest').map(({ id }) => id)).toEqual([
      'gamma',
      'alpha',
      'beta',
    ]);
    expect(sortResources(catalog, 'Oldest').map(({ id }) => id)).toEqual([
      'beta',
      'alpha',
      'gamma',
    ]);
  });
});
