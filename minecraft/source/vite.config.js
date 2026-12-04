import packageInfo from './package.json';
import {displayGameVersion} from './scripts/gameVersion.js';

/**
* @type {import('vite').UserConfig}
*/
export default {
  base: './',
  plugins: [{
    name: 'minecraft-game-version',
    transformIndexHtml(html) {
      return html.replaceAll('__GAME_VERSION__', displayGameVersion(packageInfo.version));
    }
  }],
  build: {
    sourcemap: true,
    rollupOptions: { input: { index: 'index.html', clima: 'clima.html' } }
  }
}
