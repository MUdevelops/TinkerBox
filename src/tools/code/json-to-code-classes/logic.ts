import { s as copy } from './strings';

import { s as w } from './strings';
export function prepare(values: string[]) {
  if (values.length !== 2 || values.some((x) => x.length > 2000000)) throw Error(w.limit);

  return values.map((x) => x.replaceAll('\r\n', '\n'));
}

export const run = async (values: string[]) => {
  const v = prepare(values);
  const a = v[0]!;
  const b = v[1]!;
  const obj = JSON.parse(b);
  if (!obj || Array.isArray(obj) || typeof obj !== 'object') throw Error(w.error);
  const k = [copy.part13, copy.part12, copy.part11, copy.part10, copy.part9].indexOf(a);
  const rows = Object.entries(obj).map(([key, val]) => {
    let id = key.replace(/\W/g, '_');
    if (!/^[a-z]/i.test(id)) id = 'field_' + id;
    const type = (
      typeof val === 'string'
        ? ['str', copy.part8, copy.part7, 'string', copy.part6]
        : typeof val === 'boolean'
          ? ['bool', copy.part5, 'bool', 'bool', copy.part4]
          : typeof val === 'number'
            ? ['float', copy.part3, 'double', 'float64', copy.part2]
            : ['object', copy.part1, 'dynamic', 'any', copy.part0]
    )[k];
    return [
      '    ' + id + ': ' + type,
      '  val ' + id + ': ' + type,
      '  late ' + type + ' ' + id + ';',
      '  ' + id[0]!.toUpperCase() + id.slice(1) + ' ' + type,
      '  let ' + id + ': ' + type,
    ][k];
  });
  return (
    [
      'from dataclasses import dataclass\n@dataclass\nclass Model:\n',
      'data class Model(\n',
      'class Model {\n',
      'type Model struct {\n',
      'struct Model {\n',
    ][k] +
    rows.join(k === 1 ? ',\n' : '\n') +
    (k === 0 ? '' : k === 1 ? '\n)' : '\n}')
  );
};
