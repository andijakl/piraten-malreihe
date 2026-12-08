import { build } from 'esbuild';

const globalPhaserPlugin = {
  name: 'global-phaser',
  setup(buildApi) {
    buildApi.onResolve({ filter: /^phaser$/ }, () => ({
      path: 'phaser',
      namespace: 'global-phaser',
    }));
    buildApi.onLoad({ filter: /.*/, namespace: 'global-phaser' }, () => ({
      contents: 'module.exports = globalThis.Phaser;',
      loader: 'js',
    }));
  },
};

await build({
  entryPoints: ['src/main.ts'],
  outfile: 'dist/bundle.js',
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: ['es2022'],
  plugins: [globalPhaserPlugin],
  legalComments: 'inline',
  logLevel: 'info',
});
