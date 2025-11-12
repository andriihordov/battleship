import path from 'node:path';

export default (env, argv) => {
  const isProd = argv.mode === 'production' || !!env.production;
  return {
    target: 'node',
    mode: isProd ? 'production' : 'development',
    entry: './dist/index.js',
    output: {
      filename: 'battleship.js',
      path: path.resolve('dist'),
      clean: false,
    },
    devtool: isProd ? false : 'source-map',
  };
};
