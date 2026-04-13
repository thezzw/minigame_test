// Main entry for the Phaser app
// Configure a mobile-friendly portrait game and register scenes
import GraveyardScene from './scenes/GraveyardScene.js';
import BattleScene from './scenes/BattleScene.js';
import InventoryScene from './scenes/InventoryScene.js';
import UIScene from './scenes/UIScene.js';

const config = {
  type: Phaser.AUTO,
  parent: 'game-container',
  width: 360,
  height: 640,
  backgroundColor: '#111111',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  scene: [GraveyardScene, BattleScene, InventoryScene, UIScene]
};

// Create the game instance
const game = new Phaser.Game(config);

// UIScene is active by default and will launch the default content scene.

export default game;
