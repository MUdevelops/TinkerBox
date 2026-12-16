'use client';
import { LocalStudio, type Job } from '@/ui/LocalStudio';
import { fields } from './strings';
import { prepare } from './logic';
import { s as w } from './strings';
const run: Job = async (values) => {
  const v = prepare(values);
  const a = v[0]!;
  const b = v[1]!;
  const n = a.replace(/[+ ()-]/g, '');
  if (!/^[1-9]\d{6,14}$/.test(n)) throw Error(w.error);
  const url = 'https://wa.me/' + n + '?text=' + encodeURIComponent(b);
  return {
    text: url,
    view: (
      <img alt={w.preview} src={await (await import('qrcode')).toDataURL(url, { width: 240 })} />
    ),
  };
};
export default function Tool() {
  return <LocalStudio fields={fields} job={run} name="whatsapp-link-generator.txt" />;
}
