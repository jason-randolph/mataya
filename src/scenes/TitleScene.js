import Phaser from 'phaser';
import { playSound, resumeAudio, startTitleMusic, stopTitleMusic } from '../SoundManager.js';

export class TitleScene extends Phaser.Scene {
  constructor() {
    super('Title');
  }

  create() {
    const { width, height } = this.scale;

    // Sky gradient background
    const sky = this.add.graphics();
    sky.fillGradientStyle(0x87CEEB, 0x87CEEB, 0xE8F5E9, 0xE8F5E9, 1);
    sky.fillRect(0, 0, width, height);

    // Mountains in background
    for (let i = 0; i < 8; i++) {
      const m = this.add.image(i * 110 + 30, height - 120, 'mountain');
      m.setScale(1 + Math.random() * 0.8);
      m.setAlpha(0.5 + Math.random() * 0.3);
    }

    // Clouds
    for (let i = 0; i < 4; i++) {
      const cloud = this.add.image(100 + i * 200, 50 + Math.random() * 40, 'cloud');
      cloud.setScale(0.8 + Math.random() * 0.5);
      cloud.setAlpha(0.7);
      this.tweens.add({
        targets: cloud,
        x: cloud.x + 30,
        duration: 3000 + Math.random() * 2000,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
    }

    // Ground
    this.add.image(width / 2, height - 30, 'ground');

    // Trees
    this.add.image(80, height - 80, 'tree').setScale(1.2);
    this.add.image(720, height - 80, 'tree').setScale(1.2).setFlipX(true);

    // Mataya standing
    const mataya = this.add.image(200, height - 100, 'mataya').setScale(2.5);
    this.tweens.add({
      targets: mataya,
      y: mataya.y - 6,
      duration: 1200,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // A friendly dino peeking from the side
    const dino = this.add.image(700, height - 110, 'dino_trex').setScale(2);
    dino.setFlipX(true);
    this.tweens.add({
      targets: dino,
      x: dino.x + 15,
      duration: 2000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // Title text with shadow
    const titleShadow = this.add.text(width / 2 + 3, 73, 'Mataya\nThe Explorer', {
      fontSize: '52px',
      fontFamily: 'Georgia, serif',
      color: '#2c1810',
      align: 'center',
      lineSpacing: 4
    }).setOrigin(0.5);

    const title = this.add.text(width / 2, 70, 'Mataya\nThe Explorer', {
      fontSize: '52px',
      fontFamily: 'Georgia, serif',
      color: '#FFD700',
      align: 'center',
      stroke: '#FF6B00',
      strokeThickness: 4,
      lineSpacing: 4
    }).setOrigin(0.5);

    // Subtle title pulse
    this.tweens.add({
      targets: title,
      scaleX: 1.03,
      scaleY: 1.03,
      duration: 1500,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // Subtitle
    this.add.text(width / 2, 150, 'Dino Dodge Adventure!', {
      fontSize: '22px',
      fontFamily: 'Arial, sans-serif',
      color: '#ffffff',
      stroke: '#4CAF50',
      strokeThickness: 3
    }).setOrigin(0.5);

    // Play button
    const btnWidth = 200;
    const btnHeight = 60;
    const btnX = width / 2;
    const btnY = height - 160;

    const playBtn = this.add.graphics();
    playBtn.fillStyle(0xFF6B9D);
    playBtn.fillRoundedRect(btnX - btnWidth / 2, btnY - btnHeight / 2, btnWidth, btnHeight, 20);
    playBtn.lineStyle(3, 0xFF3370);
    playBtn.strokeRoundedRect(btnX - btnWidth / 2, btnY - btnHeight / 2, btnWidth, btnHeight, 20);

    const playText = this.add.text(btnX, btnY, "LET'S GO!", {
      fontSize: '30px',
      fontFamily: 'Arial Black, sans-serif',
      color: '#ffffff',
      stroke: '#cc3366',
      strokeThickness: 2
    }).setOrigin(0.5);

    // Make button interactive
    const hitArea = this.add.rectangle(btnX, btnY, btnWidth, btnHeight).setInteractive({ useHandCursor: true });

    hitArea.on('pointerover', () => {
      playBtn.clear();
      playBtn.fillStyle(0xFF85B1);
      playBtn.fillRoundedRect(btnX - btnWidth / 2, btnY - btnHeight / 2, btnWidth, btnHeight, 20);
      playBtn.lineStyle(3, 0xFF3370);
      playBtn.strokeRoundedRect(btnX - btnWidth / 2, btnY - btnHeight / 2, btnWidth, btnHeight, 20);
    });

    hitArea.on('pointerout', () => {
      playBtn.clear();
      playBtn.fillStyle(0xFF6B9D);
      playBtn.fillRoundedRect(btnX - btnWidth / 2, btnY - btnHeight / 2, btnWidth, btnHeight, 20);
      playBtn.lineStyle(3, 0xFF3370);
      playBtn.strokeRoundedRect(btnX - btnWidth / 2, btnY - btnHeight / 2, btnWidth, btnHeight, 20);
    });

    hitArea.on('pointerdown', () => {
      resumeAudio();
      playSound('click');
      stopTitleMusic();
      this.cameras.main.fadeOut(400, 0, 0, 0);
      this.time.delayedCall(400, () => {
        this.scene.start('Select');
      });
    });

    // Sparkle particles around the title
    for (let i = 0; i < 8; i++) {
      const sx = width / 2 + (Math.random() - 0.5) * 300;
      const sy = 60 + Math.random() * 100;
      const sparkle = this.add.image(sx, sy, 'sparkle').setScale(0.5 + Math.random() * 0.5);
      sparkle.setAlpha(0);
      this.tweens.add({
        targets: sparkle,
        alpha: { from: 0, to: 0.8 },
        scale: { from: 0.3, to: 1 },
        duration: 800 + Math.random() * 600,
        yoyo: true,
        repeat: -1,
        delay: Math.random() * 2000,
        ease: 'Sine.easeInOut'
      });
    }

    // Request music start - will play immediately if audio unlocked,
    // or auto-start on the user's very first click/key/touch anywhere
    startTitleMusic();

    this.cameras.main.fadeIn(500);
  }
}
