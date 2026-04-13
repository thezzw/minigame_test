// GraveyardScene: placeholder scene showing a title
export default class GraveyardScene extends Phaser.Scene {
  constructor() {
    super('GraveyardScene');
  }

  create() {
    const { width, height } = this.scale;
    // Display English title centered
    this.add.text(width / 2, height / 2 - 40, 'Graveyard', {
      fontFamily: 'Arial',
      fontSize: '40px',
      color: '#ffffff'
    }).setOrigin(0.5);
  }
}
