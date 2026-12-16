import test from 'node:test';
import assert from 'node:assert/strict';
import { SEED_PHOTOGRAPHERS, SEED_PHOTOS } from '../data/seedExhibition';
import {
  addCommentToPhoto,
  createSubmittedPhoto,
  filterPhotos,
  formatCompactCount,
  getInitials,
  toggleBookmarkPhoto,
  toggleFollowPhotographer,
  toggleLikePhoto,
  validateSubmission,
} from './exhibitionLogic';

test('filterPhotos filters by category, search query, photographer, and savedOnly', () => {
  const archOnly = filterPhotos(SEED_PHOTOS, {
    category: 'Arsitektur',
    query: '',
    photographerHandle: null,
  });
  assert.equal(archOnly.length, 1);
  assert.equal(archOnly[0].id, 'photo-2');

  const queryMatch = filterPhotos(SEED_PHOTOS, {
    category: 'Semua',
    query: 'Hasselblad',
    photographerHandle: null,
  });
  assert.equal(queryMatch.length, 1);
  assert.equal(queryMatch[0].photographerHandle, 'nadia.wijaya');

  const savedOnly = filterPhotos(SEED_PHOTOS, {
    category: 'Semua',
    query: '',
    photographerHandle: null,
    savedOnly: true,
  });
  assert.equal(savedOnly.length, 2);
});

test('toggleLikePhoto toggles and forces likes accurately without dropping below zero', () => {
  const liked = toggleLikePhoto(SEED_PHOTOS, 'photo-1');
  const photo1AfterLike = liked.find((p) => p.id === 'photo-1');
  assert.equal(photo1AfterLike?.likedByMe, true);
  assert.equal(photo1AfterLike?.likes, 343);

  // Forcing true again should be idempotent
  const forcedSame = toggleLikePhoto(liked, 'photo-1', true);
  assert.equal(forcedSame.find((p) => p.id === 'photo-1')?.likes, 343);

  const unliked = toggleLikePhoto(liked, 'photo-1');
  assert.equal(unliked.find((p) => p.id === 'photo-1')?.likedByMe, false);
  assert.equal(unliked.find((p) => p.id === 'photo-1')?.likes, 342);
});

test('toggleBookmarkPhoto and addCommentToPhoto update target photo immutably', () => {
  const bookmarked = toggleBookmarkPhoto(SEED_PHOTOS, 'photo-2');
  assert.equal(bookmarked.find((p) => p.id === 'photo-2')?.savedByMe, true);

  const emptyCommentIgnored = addCommentToPhoto(bookmarked, 'photo-2', {
    authorName: 'Tamu',
    authorHandle: 'tamu',
    text: '   ',
  });
  assert.equal(
    emptyCommentIgnored.find((p) => p.id === 'photo-2')?.comments.length,
    1
  );

  const commented = addCommentToPhoto(bookmarked, 'photo-2', {
    authorName: 'Sari',
    authorHandle: 'sari.foto',
    text: 'Bayangannya sangat dramatis!',
  });
  const target = commented.find((p) => p.id === 'photo-2');
  assert.equal(target?.comments.length, 2);
  assert.equal(target?.comments[1].text, 'Bayangannya sangat dramatis!');
});

test('toggleFollowPhotographer toggles follow state by handle', () => {
  const updated = toggleFollowPhotographer(SEED_PHOTOGRAPHERS, 'nadia.wijaya');
  assert.equal(
    updated.find((p) => p.handle === 'nadia.wijaya')?.following,
    true
  );
  const toggledBack = toggleFollowPhotographer(updated, 'nadia.wijaya');
  assert.equal(
    toggledBack.find((p) => p.handle === 'nadia.wijaya')?.following,
    false
  );
});

test('validateSubmission rejects missing required fields and createSubmittedPhoto normalizes handle', () => {
  const invalid = validateSubmission({
    title: '',
    photographerName: '',
    photographerHandle: '',
    location: '',
    category: 'Jalanan',
    camera: '',
    lens: '',
    aperture: '',
    shutter: '',
    iso: '',
    caption: 'Pendek',
    imageUrl: '',
  });
  assert.ok(invalid.title);
  assert.ok(invalid.photographerName);
  assert.ok(invalid.caption);
  assert.ok(invalid.imageUrl);

  const validInput = {
    title: 'Senja di Pelabuhan Sunda Kelapa',
    photographerName: 'Andi Wijaya',
    photographerHandle: '@Andi Photo',
    location: 'Jakarta Utara',
    category: 'Jalanan' as const,
    camera: 'Ricoh GR III',
    lens: '28mm',
    aperture: 'f/5.6',
    shutter: '1/500s',
    iso: '400',
    caption: 'Kapal pinisi bersandar tenang di bawah langit jingga.',
    imageUrl: 'data:image/png;base64,AAA',
  };
  const validErrors = validateSubmission(validInput);
  assert.equal(Object.keys(validErrors).length, 0);

  const created = createSubmittedPhoto(validInput);
  assert.equal(created.photographerHandle, 'andi.photo');
  assert.equal(created.likedByMe, true);
});

test('formatCompactCount and getInitials format cleanly', () => {
  assert.equal(formatCompactCount(489), '489');
  assert.equal(formatCompactCount(1200), '1.2rb');
  assert.equal(getInitials('Raka Pratama'), 'RP');
  assert.equal(getInitials('Sari'), 'SA');
});
