module.exports = {
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaScript: 'latest',
    sourceType: 'module',
    project: './tsconfig.json',
  },
  plugins: ['@typescript-eslint'],
  extends: ['plugin:@typescript-eslint/recommended', 'plugin:prettier/recommended'],
};
