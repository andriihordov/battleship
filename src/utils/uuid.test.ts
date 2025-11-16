import { getId } from './uuid';

describe('tests for UUID from a DNS_NAMESPACE', () => {
  const testCases = [
    { name: 'example.com', expected: 'cfbff0d1-9375-5685-968c-48ce8b15ae17' },
    { name: 'Alice', expected: '05f7a7dd-100d-5e85-8465-8c36a464fac0' },
    { name: 'Bob', expected: 'f827bffd-bd9e-5441-be36-a92a51d0b79e' },
    { name: 'Andrii Hordov', expected: '7c465ba2-2032-56e3-9ce5-9290ad0bc32b' },
    { name: 'Andrew Winter', expected: '2b545ec5-72d7-5e06-91aa-14a00445b6c7' },
  ];

  const data = testCases.map(({ name, expected }) => [name, expected]);
  test.each(data)(`For name %s UUIDv5 is %s`, (name, expected) => {
    expect(getId(name)).toBe(expected);
  });
  test('should generate a valid UUID from a custom namespace', () => {
    expect(getId('Alice', 'battleship')).toBe('bd1dba50-1062-57a2-898c-d1a51b21d0ca');
  });
});
describe('tests for UUID from a custom namespace', () => {
  const testCases = [
    {
      name: 'example.com',
      namespace: 'battleship',
      expected: 'f59a0320-64fc-57c1-977f-e27eb3f7fb2e',
    },
    { name: 'Alice', namespace: 'battleship', expected: 'bd1dba50-1062-57a2-898c-d1a51b21d0ca' },
    { name: 'Bob', namespace: 'battleship', expected: '31f972e6-a04c-5955-9a81-8494f2596e34' },
    {
      name: 'Andrii Hordov',
      namespace: 'battleship',
      expected: '2950a2f8-34e8-5870-95ff-d9f6f593c0a2',
    },
    {
      name: 'Andrew Winter',
      namespace: 'battleship',
      expected: 'd6dfe039-fa1f-542a-b186-662f9a288e10',
    },
  ];
  test.each(testCases.map(({ name, namespace, expected }) => [name, namespace, expected]))(
    `For name %s in %s UUIDv5 is %s`,
    (name, namespace, expected) => {
      expect(getId(name, namespace)).toBe(expected);
    },
  );
});
