import { describe, expect, it } from '@jest/globals';

import { buildReceiptPayload, type ReceiptInput } from '@/lib/receipt';

const input: ReceiptInput = {
  t: (key, values) => `${key}:${JSON.stringify(values ?? {})}`,
  money: (amount) => String(amount),
  shopName: 'Test shop',
  countryCode: 'SN',
  customer: { name: 'Awa', phone: '771234567' },
  kind: 'payment',
  amount: 100,
  items: '',
  newBalance: 50,
};

describe('receipt balance safety', () => {
  it('does not prepare a receipt when the balance could not be read', () => {
    expect(buildReceiptPayload({ ...input, newBalance: null })).toBeNull();
  });

  it('uses the regular receipt for a remaining balance', () => {
    expect(buildReceiptPayload(input)?.text).toContain('receiptTemplate');
    expect(buildReceiptPayload(input)?.text).toContain('50');
  });

  it('uses the settled receipt only for a confirmed zero balance', () => {
    expect(buildReceiptPayload({ ...input, newBalance: 0 })?.text).toContain('receiptSettledTemplate');
  });
});
