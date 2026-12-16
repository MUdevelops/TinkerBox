import type { Job } from '@/ui/LocalStudio';
import { s as w } from './strings';
import { prepare } from './logic';
import { csv } from '@/ui/studio';
export const run: Job = async (values) => {
  const v = prepare(values);
  const a = v[0]!;
  const b = v[1]!;
  const rows = await csv(b);
  const nums = rows.map((row) => {
    if (!(+row[2]! > 0) || !Number.isFinite(+row[1]!)) throw Error(w.error);
    return Math.min(100, Math.max(0, (+row[1]! / +row[2]!) * 100));
  });
  return (
    a +
    ' · ' +
    (nums.reduce((x, y) => x + y, 0) / nums.length).toFixed(1) +
    '%\n' +
    rows.map((r, i) => r[0] + ' · ' + nums[i]!.toFixed(1) + '%').join('\n')
  );
};
