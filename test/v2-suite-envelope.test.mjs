import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContractSuitePipeline } from '../src/v2-suite-envelope.mjs';

test('validateContractSuitePipeline enforces DomainEnvelope/v1 and offlineOnly', () => {
  const res = validateContractSuitePipeline([{ plugin: 'dsh-contract-stance', inputSchema: 'v1' }]);
  assert.equal(res.valid, true);
  assert.equal(res.envelope.offlineOnly, true);
});
