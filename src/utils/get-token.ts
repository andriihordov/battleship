import { pbkdf2Sync } from 'node:crypto';
import { Namespace } from '../types/game';
import { getId } from './uuid';

export const getToken = (...args: string[]) => {
  const dataToToken = args.reduce((acc, cur) => `${acc}-${cur}`, '');
  return pbkdf2Sync(
    Buffer.from(dataToToken, 'utf-8'),
    Buffer.from(getId(dataToToken, Namespace.tokens).replace(/\-/g, ''), 'hex'),
    200000,
    64,
    'sha512',
  ).toString('hex');
};
