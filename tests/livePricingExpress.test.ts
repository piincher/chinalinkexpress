import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FALLBACK_PRICING, liveDeliveryTiers, parseBackendPricing } from '../src/features/pricing/lib/livePricing';

const backend = {
  sea: { ratePerCbm: 310000, kgPerCbm: 200, minCbm: 0.1 },
  air: [
    { code: 'NORMAL', rate: 10500 },
    { code: 'SENSITIVE', rate: 12000 },
    { code: 'PHONE', rate: 12000 },
  ],
};

test('express rate is read live and feeds the Express tier', () => {
  const p = parseBackendPricing({ ...backend, express: { KG: 14000 } });
  assert.equal(p?.air.express, 14000);
  assert.equal(p?.air.phones, 12000);
  assert.equal(liveDeliveryTiers(p!).find((t) => t.id === 'air_express')?.rateFCFA, 14000);
});

test('a backend without express still prices live, with the published express rate', () => {
  const p = parseBackendPricing(backend);
  assert.equal(p?.live, true);
  assert.equal(p?.air.express, 13000);
  assert.equal(FALLBACK_PRICING.air.express, 13000);
});
