import Phaser from 'phaser';
import { LEVELS } from '../config/levels.js';
import { playSound, resumeAudio } from '../SoundManager.js';

export class LevelCompleteScene extends Phaser.Scene {
  constructor() {
    super('LevelComplete');
  }

  init(data) {
    this.levelNum = data.level || 1;
    this.starsEarned = data.stars || 0;
    this.maxStars = data.maxStars || 3;
    this.mountType = data.mount || 'horse';
    this.mountColor = data.mountColor || 0xFFFFFF;
  }

  create() {
    const { width, height } = this.scale;
    const isLastLevel = this.levelNum >= LEVELS.length;
    const levelData = LEVELS[this.levelNum - 1];

    // Background
    const bg = this.add.graphics();
    bg.fillGradientStyle(0x1A237E, 0x1A237E, 0x4A148C, 0x4A148C, 1);
    bg.fillRect(0, 0, width, height);

    playSound('levelComplete');

    // Stars in background
    for (let i = 0; i < 30; i++) {
      const s = this.add.circle(
        Math.random() * width,
        Math.random() * height * 0.6,
        1 + Math.random() * 2,
        0xFFFFFF
      );
      s.setAlpha(0.3 + Math.random() * 0.5);
      this.tweens.add({
        targets: s,
        alpha: 0.1,
        duration: 1000 + Math.random() * 1500,
        yoyo: true,
        repeat: -1
      });
    }

    // Title
    const title = isLastLevel ? 'YOU DID IT!' : 'LEVEL COMPLETE!';
    this.add.text(width / 2, 60, title, {
      fontSize: '42px',
      fontFamily: 'Arial Black, sans-serif',
      color: '#FFD700',
      stroke: '#FF6600',
      strokeThickness: 4
    }).setOrigin(0.5);

    // Level name
    this.add.text(width / 2, 105, levelData.name, {
      fontSize: '22px',
      fontFamily: 'Georgia, serif',
      color: '#ffffff',
      stroke: '#333333',
      strokeThickness: 2
    }).setOrigin(0.5);

    // Stars earned - animated reveal
    const starY = 165;
    for (let i = 0; i < this.maxStars; i++) {
      const earned = i < this.starsEarned;
      const starImg = this.add.image(
        width / 2 + (i - (this.maxStars - 1) / 2) * 55,
        starY,
        earned ? 'star' : 'star_empty'
      ).setScale(0).setDepth(10);

      const starIndex = i;
      const starEarned = earned;
      this.tweens.add({
        targets: starImg,
        scale: 2,
        duration: 400,
        delay: 400 + i * 300,
        ease: 'Back.easeOut',
        onStart: () => { if (starEarned) playSound('star'); }
      });

      if (earned) {
        // Sparkles around earned stars
        this.time.delayedCall(600 + i * 300, () => {
          for (let j = 0; j < 6; j++) {
            const sp = this.add.image(
              starImg.x + (Math.random() - 0.5) * 40,
              starImg.y + (Math.random() - 0.5) * 40,
              'sparkle'
            ).setScale(0.5 + Math.random()).setDepth(11);
            this.tweens.add({
              targets: sp,
              alpha: 0,
              scale: 0,
              duration: 500,
              delay: j * 50,
              onComplete: () => sp.destroy()
            });
          }
        });
      }
    }

    // Mataya celebration
    const mataya = this.add.image(width / 2, height - 150, 'mataya').setScale(3);
    this.tweens.add({
      targets: mataya,
      y: mataya.y - 15,
      duration: 600,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // Mount next to her
    const mount = this.add.image(width / 2 + 70, height - 130, this.mountType);
    mount.setScale(2.5);
    mount.setTint(this.mountColor);
    this.tweens.add({
      targets: mount,
      y: mount.y - 8,
      duration: 800,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });

    // Message
    const msg = this.starsEarned === this.maxStars
      ? 'PERFECT! All stars!'
      : this.starsEarned > 0
        ? 'Great job, Mataya!'
        : 'Nice try! Play again?';

    this.add.text(width / 2, 220, msg, {
      fontSize: '26px',
      fontFamily: 'Arial, sans-serif',
      color: '#FFD700',
      stroke: '#333333',
      strokeThickness: 3
    }).setOrigin(0.5);

    // Buttons
    const buttonY = height - 45;

    if (!isLastLevel) {
      // Next Level button
      this.createButton(width / 2 + 90, buttonY, 'NEXT LEVEL', 0x4CAF50, () => {
        this.cameras.main.fadeOut(400);
        this.time.delayedCall(400, () => {
          this.scene.start('Game', {
            mount: this.mountType,
            mountColor: this.mountColor,
            level: this.levelNum + 1
          });
        });
      });
    }

    // Replay button
    this.createButton(isLastLevel ? width / 2 + 90 : width / 2 - 90, buttonY, 'REPLAY', 0xFF8800, () => {
      this.cameras.main.fadeOut(400);
      this.time.delayedCall(400, () => {
        this.scene.start('Game', {
          mount: this.mountType,
          mountColor: this.mountColor,
          level: this.levelNum
        });
      });
    });

    // Home button
    this.createButton(isLastLevel ? width / 2 - 90 : width / 2 - 250, buttonY, 'HOME', 0x2196F3, () => {
      this.cameras.main.fadeOut(400);
      this.time.delayedCall(400, () => {
        this.scene.start('Title');
      });
    });

    // Confetti if all stars
    if (this.starsEarned === this.maxStars) {
      this.launchConfetti();
    }

    this.cameras.main.fadeIn(500);
  }

  createButton(x, y, label, color, callback) {
    const w = 140;
    const h = 44;
    const bg = this.add.graphics();
    bg.fillStyle(color);
    bg.fillRoundedRect(x - w / 2, y - h / 2, w, h, 14);
    bg.lineStyle(2, 0xffffff, 0.4);
    bg.strokeRoundedRect(x - w / 2, y - h / 2, w, h, 14);

    this.add.text(x, y, label, {
      fontSize: '16px',
      fontFamily: 'Arial Black, sans-serif',
      color: '#ffffff',
      stroke: '#000000',
      strokeThickness: 2
    }).setOrigin(0.5);

    const hit = this.add.rectangle(x, y, w, h)
      .setInteractive({ useHandCursor: true });

    hit.on('pointerover', () => {
      bg.clear();
      bg.fillStyle(color + 0x222222);
      bg.fillRoundedRect(x - w / 2, y - h / 2, w, h, 14);
      bg.lineStyle(2, 0xffffff, 0.7);
      bg.strokeRoundedRect(x - w / 2, y - h / 2, w, h, 14);
    });
    hit.on('pointerout', () => {
      bg.clear();
      bg.fillStyle(color);
      bg.fillRoundedRect(x - w / 2, y - h / 2, w, h, 14);
      bg.lineStyle(2, 0xffffff, 0.4);
      bg.strokeRoundedRect(x - w / 2, y - h / 2, w, h, 14);
    });
    hit.on('pointerdown', () => { playSound('click'); callback(); });
  }

  launchConfetti() {
    const { width } = this.scale;
    const colors = [0xFF0000, 0xFF8800, 0xFFFF00, 0x00FF00, 0x0088FF, 0xFF00FF, 0xFFD700];

    for (let i = 0; i < 40; i++) {
      const confetti = this.add.rectangle(
        Math.random() * width,
        -20,
        6 + Math.random() * 6,
        10 + Math.random() * 10,
        colors[Math.floor(Math.random() * colors.length)]
      ).setDepth(200);

      this.tweens.add({
        targets: confetti,
        y: 520,
        x: confetti.x + (Math.random() - 0.5) * 150,
        angle: Math.random() * 360,
        duration: 2000 + Math.random() * 2000,
        delay: Math.random() * 1000,
        ease: 'Sine.easeIn',
        onComplete: () => confetti.destroy()
      });
    }
  }
}
