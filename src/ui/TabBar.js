// TabBar: simple bottom tab UI implemented with Phaser GameObjects
// Emits events via the provided scene's event emitter: scene.events.emit('tabchanged', label)
export default class TabBar {
  constructor(scene) {
    this.scene = scene;
    this.createElements();
    this.registerResize();
  }

  createElements() {
    const { width, height } = this.scene.scale;
    this.barHeight = Math.max(64, Math.floor(height * 0.12));
    const y = height - this.barHeight / 2;

    // Container centered horizontally at the bottom
    this.container = this.scene.add.container(width / 2, y);

    // Background rectangle for the tab bar
    const bg = this.scene.add.rectangle(0, 0, width, this.barHeight, 0x222222).setOrigin(0.5);
    bg.setStrokeStyle(2, 0x444444);
    this.container.add(bg);

    // Tab labels from left to right
    this.labels = ['Graveyard', 'Battle', 'Inventory'];
    this.buttons = [];
    const spacing = width / this.labels.length;
    this.labels.forEach((label, index) => {
      const x = -width / 2 + spacing * (index + 0.5);
      const txt = this.scene.add.text(x, 0, label, { fontFamily: 'Arial', fontSize: '20px', color: '#ffffff' }).setOrigin(0.5);
      txt.setInteractive({ useHandCursor: true });
      txt.on('pointerup', () => {
        this.scene.events.emit('tabchanged', label);
        this.selectTab(label);
      });
      this.container.add(txt);
      this.buttons.push(txt);
    });

    // Keep UI fixed to camera
    this.container.setScrollFactor(0);
  }

  selectTab(label) {
    // Update visual state for tabs
    this.buttons.forEach((btn) => {
      const isActive = btn.text === label;
      btn.setStyle({ color: isActive ? '#00ff88' : '#ffffff' });
    });
  }

  registerResize() {
    // Reposition on resize to keep bottom alignment
    this.scene.scale.on('resize', (gameSize) => {
      const width = gameSize.width;
      const height = gameSize.height;
      this.container.x = width / 2;
      this.container.y = height - this.barHeight / 2;
      // adjust background width if rectangle exists as first child
      const bg = this.container.getAt(0);
      if (bg && bg.width !== undefined) {
        bg.width = width;
      }
      // reposition buttons
      const spacing = width / this.labels.length;
      this.buttons.forEach((btn, i) => {
        btn.x = -width / 2 + spacing * (i + 0.5);
      });
    });
  }
}
