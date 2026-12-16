import type { Job } from '@/ui/LocalStudio';
import { s as w } from './strings';
import { prepare } from './logic';
import { png } from '@/ui/studio';
export const run: Job = async (values) => {
  const v = prepare(values);
  const a = v[0]!;
  const b = v[1]!;
  const canvas = document.createElement('canvas');
  canvas.width = 1000;
  canvas.height = 1400;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#fffdf6';
  ctx.fillRect(0, 0, 1000, 1400);
  ctx.font = '38px cursive';
  let y = 72;
  for (const line of a.split('\n')) {
    let row = '';
    for (const word of line.split(' ')) {
      if (ctx.measureText(row + word).width > 890) {
        ctx.fillStyle = b;
        ctx.fillText(row, 48, y);
        row = '';
        y += 55;
      }
      row += word + ' ';
    }
    ctx.fillStyle = b;
    ctx.fillText(row, 48, y);
    y += 55;
  }
  if (y > 1450) throw Error(w.limit);
  for (let i = 81; i < 1400; i += 55) {
    ctx.fillStyle = '#bfd3e4';
    ctx.fillRect(0, i, 1000, 2);
  }
  return png(canvas);
};
