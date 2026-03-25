import Phaser from 'phaser';
import { playSound, resumeAudio } from '../SoundManager.js';

const MOUNT_COLORS = [
  { name: 'White', hex: 0xFFFFFF },
  { name: 'Pink', hex: 0xFF99CC },
  { name: 'Purple', hex: 0xBB77FF },
  { name: 'Blue', hex: 0x77BBFF },
  { name: 'Gold', hex: 0xFFD700 },
  { name: 'Mint', hex: 0x77EEBB },
  { name: 'Peach', hex: 0xFFCC99 },
  { name: 'Lavender', hex: 0xCC99FF },
];

export class SelectScene extends Phaser.Scene {
  constructor() {
    super('Select');
    this.selectedMount = 'horse';
    this.selectedColor = MOUNT_COLORS[0];
  }

  create() {
    const { width, height } = this.scale;
    this.selectedMount = 'horse';
    this.selectedColor = MOUNT_COLORS[0];

    // Background
    const sky = this.add.graphics();
    sky.fillGradientStyle(0xE8D5F5, 0xE8D5F5, 0xFFF8E1, 0xFFF8E1, 1);
    sky.fillRect(0, 0, width, height);

    // Ground
    this.add.image(width / 2, height - 30, 'ground');

    // Title
    this.add.text(width / 2, 35, 'Choose Your Ride!', {
      fontSize: '36px',
      fontFamily: 'Georgia, serif',
      color: '#FFD700',
      stroke: '#8B4513',
      strokeThickness: 4
    }).setOrigin(0.5);

    // --- Mount selection ---
    const horseX = width / 2 - 130;
    const unicornX = width / 2 + 130;
    const mountY = 140;

    // Horse option
    this.horseBg = this.add.graphics();
    this.horseImg = this.add.image(horseX, mountY, 'horse').setScale(2);
    const horseLabel = this.add.text(horseX, mountY + 55, 'Horse', {
      fontSize: '22px',
      fontFamily: 'Arial Black, sans-serif',
      color: '#ffffff',
      stroke: '#8B4513',
      strokeThickness: 3
    }).setOrigin(0.5);

    const horseHit = this.add.rectangle(horseX, mountY + 10, 140, 130)
      .setInteractive({ useHandCursor: true });
    horseHit.on('pointerdown', () => { resumeAudio(); playSound('click'); this.selectMount('horse'); });

    // Unicorn option
    this.unicornBg = this.add.graphics();
    this.unicornImg = this.add.image(unicornX, mountY, 'unicorn').setScale(2);
    const unicornLabel = this.add.text(unicornX, mountY + 55, 'Unicorn', {
      fontSize: '22px',
      fontFamily: 'Arial Black, sans-serif',
      color: '#ffffff',
      stroke: '#8B4513',
      strokeThickness: 3
    }).setOrigin(0.5);

    const unicornHit = this.add.rectangle(unicornX, mountY + 10, 140, 130)
      .setInteractive({ useHandCursor: true });
    unicornHit.on('pointerdown', () => { resumeAudio(); playSound('click'); this.selectMount('unicorn'); });

    // --- Color picker ---
    this.add.text(width / 2, 225, 'Pick a Color!', {
      fontSize: '24px',
      fontFamily: 'Georgia, serif',
      color: '#FF6B9D',
      stroke: '#ffffff',
      strokeThickness: 2
    }).setOrigin(0.5);

    this.colorSwatches = [];
    const swatchStartX = width / 2 - (MOUNT_COLORS.length * 50) / 2 + 25;
    const swatchY = 275;

    MOUNT_COLORS.forEach((color, i) => {
      const sx = swatchStartX + i * 50;
      const bg = this.add.graphics();
      const swatch = this.add.graphics();

      swatch.fillStyle(color.hex);
      swatch.fillCircle(sx, swatchY, 18);
      swatch.lineStyle(2, 0x666666);
      swatch.strokeCircle(sx, swatchY, 18);

      const hit = this.add.circle(sx, swatchY, 20)
        .setInteractive({ useHandCursor: true });

      hit.on('pointerdown', () => { resumeAudio(); playSound('sparkle'); this.selectColor(i); });

      this.colorSwatches.push({ bg, swatch, x: sx, y: swatchY, color });
    });

    // --- Preview area ---
    this.add.text(width / 2, 325, 'Preview', {
      fontSize: '18px',
      fontFamily: 'Arial, sans-serif',
      color: '#888888'
    }).setOrigin(0.5);

    this.previewMount = this.add.image(width / 2 + 15, 385, 'horse').setScale(2.8);
    this.previewMataya = this.add.image(width / 2 + 15, 345, 'mataya_ride').setScale(2.2);

    // Gentle bounce on preview
    this.tweens.add({
      targets: [this.previewMount, this.previewMataya],
      y: '-=4',
      duration: 1000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // --- Go button ---
    const btnWidth = 200;
    const btnHeight = 55;
    const btnX = width / 2;
    const btnY = height - 50;

    this.goBtn = this.add.graphics();
    this.drawGoButton(btnX, btnY, btnWidth, btnHeight, false);

    this.add.text(btnX, btnY, "RIDE!", {
      fontSize: '28px',
      fontFamily: 'Arial Black, sans-serif',
      color: '#ffffff',
      stroke: '#cc6600',
      strokeThickness: 2
    }).setOrigin(0.5);

    const goBtnHit = this.add.rectangle(btnX, btnY, btnWidth, btnHeight)
      .setInteractive({ useHandCursor: true });

    goBtnHit.on('pointerover', () => this.drawGoButton(btnX, btnY, btnWidth, btnHeight, true));
    goBtnHit.on('pointerout', () => this.drawGoButton(btnX, btnY, btnWidth, btnHeight, false));
    goBtnHit.on('pointerdown', () => {
      resumeAudio();
      playSound('click');
      this.cameras.main.fadeOut(400, 0, 0, 0);
      this.time.delayedCall(400, () => {
        this.scene.start('Game', {
          mount: this.selectedMount,
          mountColor: this.selectedColor.hex,
          level: 1
        });
      });
    });

    // Initial highlight
    this.updateMountHighlight();
    this.updateColorHighlight(0);

    this.cameras.main.fadeIn(500);
  }

  selectMount(mount) {
    this.selectedMount = mount;
    this.previewMount.setTexture(mount === 'horse' ? 'horse' : 'unicorn');
    this.updateMountHighlight();
  }

  selectColor(index) {
    this.selectedColor = MOUNT_COLORS[index];
    this.previewMount.setTint(this.selectedColor.hex);
    this.updateColorHighlight(index);
  }

  updateMountHighlight() {
    const { width } = this.scale;
    const horseX = width / 2 - 130;
    const unicornX = width / 2 + 130;

    this.horseBg.clear();
    this.unicornBg.clear();

    if (this.selectedMount === 'horse') {
      this.horseBg.fillStyle(0xFFD700, 0.3);
      this.horseBg.fillRoundedRect(horseX - 70, 75, 140, 130, 16);
      this.horseBg.lineStyle(3, 0xFFD700);
      this.horseBg.strokeRoundedRect(horseX - 70, 75, 140, 130, 16);
    } else {
      this.unicornBg.fillStyle(0xFFD700, 0.3);
      this.unicornBg.fillRoundedRect(unicornX - 70, 75, 140, 130, 16);
      this.unicornBg.lineStyle(3, 0xFFD700);
      this.unicornBg.strokeRoundedRect(unicornX - 70, 75, 140, 130, 16);
    }

    this.previewMount.setTexture(this.selectedMount === 'horse' ? 'horse' : 'unicorn');
    this.previewMount.setTint(this.selectedColor.hex);
  }

  updateColorHighlight(activeIndex) {
    this.colorSwatches.forEach((s, i) => {
      s.bg.clear();
      if (i === activeIndex) {
        s.bg.lineStyle(4, 0xFFD700);
        s.bg.strokeCircle(s.x, s.y, 22);
      }
    });
  }

  drawGoButton(x, y, w, h, hover) {
    this.goBtn.clear();
    this.goBtn.fillStyle(hover ? 0xFFAA33 : 0xFF8800);
    this.goBtn.fillRoundedRect(x - w / 2, y - h / 2, w, h, 18);
    this.goBtn.lineStyle(3, 0xCC6600);
    this.goBtn.strokeRoundedRect(x - w / 2, y - h / 2, w, h, 18);
  }
}
