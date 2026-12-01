import test from 'node:test';
import assert from 'node:assert/strict';
import { validateEnquiryInput } from './enquiryValidation';

const validPayload = {
  fullName: 'Aoife Connolly',
  email: 'aoife@example.ie',
  phone: '+353 87 123 4567',
  projectType: 'Bespoke Media Wall',
  projectLocation: 'Salthill, Galway',
  description: 'Looking for a walnut media wall across a 3.4m living room wall with lower cabinets.',
  preferredContact: 'Phone',
  budgetRange: 'Prefer to discuss after assessment',
  timeframe: 'Within 1–2 months',
  privacyConsent: true,
  website: '',
  attachment: null,
};

test('accepts a valid enquiry submission', () => {
  const result = validateEnquiryInput(validPayload);
  assert.equal(result.valid, true);
  assert.equal(result.isSpam, false);
  assert.equal(result.sanitized?.fullName, 'Aoife Connolly');
  assert.equal(result.sanitized?.projectType, 'Bespoke Media Wall');
});

test('rejects missing required fields with clear messages', () => {
  const result = validateEnquiryInput({
    ...validPayload,
    fullName: '',
    email: 'not-an-email',
    phone: '12',
    description: 'Too short',
    privacyConsent: false,
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.description);
  assert.ok(result.errors.privacyConsent);
});

test('flags honeypot spam submissions', () => {
  const result = validateEnquiryInput({
    ...validPayload,
    website: 'https://spam-bot.example',
  });
  assert.equal(result.valid, false);
  assert.equal(result.isSpam, true);
});

test('rejects invalid attachment mime types', () => {
  const result = validateEnquiryInput({
    ...validPayload,
    attachment: {
      name: 'script.svg',
      type: 'image/svg+xml',
      size: 200,
      dataUrl: 'data:image/svg+xml;base64,PHN2Zz48L3N2Zz4=',
    },
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.attachment);
});
