import crypto from 'node:crypto';

const DNS_NAMESPACE = '6ba7b810-9dad-11d1-80b4-00c04fd430c8';
const UUID_SPLITTER = {
  pattern: /^([\da-f]{8})([\da-f]{4})([\da-f]{4})([\da-f]{4})([\da-f]{12})$/,
  replacer: '$1-$2-$3-$4-$5',
};
type stringOrBuffer = string | Buffer<ArrayBuffer>;
const makeUUID = (...data: stringOrBuffer[]) => {
  const digest = data.reduce((acc, cur) => acc.update(cur), crypto.createHash('sha-1')).digest();
  const namespaceBytes = digest.subarray(0, 16);
  namespaceBytes[6] = (namespaceBytes[6] & 0x0f) | 0x50;
  namespaceBytes[8] = (namespaceBytes[8] & 0x3f) | 0x80;
  return namespaceBytes;
};
const getId = (name: string, namespace?: string): string => {
  const namespaceBytes = namespace
    ? makeUUID(namespace)
    : Buffer.from(DNS_NAMESPACE.replace(/\-/g, ''), 'hex');
  const { pattern, replacer } = UUID_SPLITTER;
  return makeUUID(namespaceBytes, name).toString('hex').replace(pattern, replacer);
};
export { getId };
