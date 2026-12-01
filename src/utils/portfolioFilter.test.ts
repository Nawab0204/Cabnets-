import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterProjectsByCategory,
  findProjectBySlug,
  getActivePortfolioCategories,
  type ProjectRecord,
} from './portfolioFilter';

const sampleProjects: ProjectRecord[] = [
  {
    slug: 'media-1',
    title: 'Media Wall Concept',
    category: 'Media Walls',
    isIllustrativeConcept: true,
    shortDescription: 'Desc',
    fullDescription: 'Full',
    designConsiderations: [],
    materialsAndFinishes: [],
    image: '/a.jpg',
    imageAlt: 'A',
    secondaryImages: [],
  },
  {
    slug: 'storage-1',
    title: 'Storage Concept',
    category: 'Storage',
    isIllustrativeConcept: true,
    shortDescription: 'Desc',
    fullDescription: 'Full',
    designConsiderations: [],
    materialsAndFinishes: [],
    image: '/b.jpg',
    imageAlt: 'B',
    secondaryImages: [],
  },
];

test('only activates categories with matching projects', () => {
  const cats = getActivePortfolioCategories(sampleProjects);
  assert.deepEqual(cats, ['All Work', 'Media Walls', 'Storage']);
});

test('filters projects accurately by category', () => {
  assert.equal(filterProjectsByCategory(sampleProjects, 'All Work').length, 2);
  assert.equal(filterProjectsByCategory(sampleProjects, 'Media Walls').length, 1);
  assert.equal(filterProjectsByCategory(sampleProjects, 'Wall Panelling').length, 0);
});

test('finds project by slug or returns undefined', () => {
  assert.equal(findProjectBySlug(sampleProjects, 'storage-1')?.title, 'Storage Concept');
  assert.equal(findProjectBySlug(sampleProjects, 'missing'), undefined);
});
