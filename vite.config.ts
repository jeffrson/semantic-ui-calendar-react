import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';

export default defineConfig(({ command }) => {
  if (command === 'serve') {
    // Demo app under example/, run via `yarn dev`.
    return {
      root: 'example',
      plugins: [react()],
    };
  }

  return {
    plugins: [
      react(),
      dts({ tsconfigPath: './tsconfig.json' }),
    ],
    build: {
      lib: {
        entry: 'src/index.ts',
        formats: ['es'],
        fileName: 'index',
      },
      rollupOptions: {
        external: (id) =>
          [
            'react',
            'react-dom',
            'react/jsx-runtime',
            'semantic-ui-react',
            'moment',
            'prop-types',
            'keyboard-key',
          ].includes(id) || id.startsWith('lodash/'),
      },
    },
  };
});
