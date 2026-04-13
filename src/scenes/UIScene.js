// UIScene: persistent UI layer that creates the bottom tab bar
import TabBar from '../ui/TabBar.js';

export default class UIScene extends Phaser.Scene {
  constructor() {
    // Keep this scene active so the UI remains visible
    super({ key: 'UIScene', active: true });
  }

  create() {
    // Create a TabBar instance and hook tab change events
    this.tabBar = new TabBar(this);

    // Map human labels to scene keys
    this.sceneMap = {
      Graveyard: 'GraveyardScene',
      Battle: 'BattleScene',
      Inventory: 'InventoryScene'
    };

    // Track currently active content scene
    this.activeContent = null;

    // Handle tab changes: stop previous content scene, launch the new one
    this.events.on('tabchanged', (label) => {
      const key = this.sceneMap[label];
      if (!key) return;
      if (this.activeContent === key) return;

      if (this.activeContent) {
        this.scene.stop(this.activeContent);
      }

      // Launch the requested content scene without stopping this UI scene
      this.scene.launch(key);
      this.activeContent = key;

      // Update tab visuals
      this.tabBar.selectTab(label);
    });

    // Launch the default content scene (Graveyard) and mark tab
    this.scene.launch('GraveyardScene');
    this.activeContent = 'GraveyardScene';
    this.tabBar.selectTab('Graveyard');
  }
}
