import { expect, it } from 'vitest';
import { prepare } from './logic';
import { run } from './action';
import { fields } from './strings';
it('validates field count and bounds', () => {
  expect(() => prepare([])).toThrow();
  const v = fields.map((x) => x[1]);
  expect(prepare(v)).toEqual(v);
  v[0] = '文'.repeat(2000001);
  expect(() => prepare(v)).toThrow();
});
it('produces a result with the supplied example', async () => {
  const result = await run(
    fields.map((f) => f[1]),
    [],
  );
  expect(result).toBeTruthy();
});
