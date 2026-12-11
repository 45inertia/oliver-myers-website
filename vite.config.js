import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import {buildTrees} from './build-custom.js';

// plugin is an object with a name and some hooks
function treesPlugin() {
  return {
    name: 'build-trees',
    async buildStart() {
      await buildTrees(); // vite waits for this before processing files
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), treesPlugin()],
})
