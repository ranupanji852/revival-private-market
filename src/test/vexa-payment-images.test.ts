import { describe, expect, it } from 'vitest';
import { TOPUP_DATA } from '@/features/vexa/data/topupData';
import { VEXA_CREDITS_METHOD } from '@/features/vexa/lib/format';
import { resolveVexaImage } from '@/features/vexa/lib/images';

describe('Payment media source coverage', () => {
  it('resolves every payment method logo to its exact imported asset', () => {
    for (const method of [...TOPUP_DATA.paymentMethods, VEXA_CREDITS_METHOD]) {
      const image = resolveVexaImage(method.picture_url);
      expect(image, method.account_name).toMatch(/^\/__l5e\/assets-v1\//);
      expect(image?.split('/').at(-1)).toBe(method.picture_url.split('/').at(-1));
    }
  });
});