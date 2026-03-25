import Phaser from 'phaser';
import { LEVELS } from '../config/levels.js';
import { DINO_CONFIG } from '../config/dinos.js';
import { playSound, resumeAudio } from '../SoundManager.js';

export class GameScene extends Phaser.Scene {
  constructor() {
    super('Game');
  }

  init(data) {
    this.mountType = data.mount || 'horse';
    this.mountColor = data.mountColor || 0xFFFFFF;
    this.levelIndex = (data.level || 1) - 1;
    this.levelData = LEVELS[this.levelIndex];
    this.stars = 0;
    this.dinoIndex = 0;
    this.scrollSpeed = this.levelData.speed;
    this.gameState = 'playing';
    this.distanceTraveled = 0;
    this.nextDinoDist = 250 + Math.random() * 150;
    this.gallopTimer = 0;
    this.activeDinos = [];
    this.invincible = false;
    this.runFrame = 0;
    this.runTimer = 0;
    this.stompState = 'none'; // none, rising, slamming
    this.isFlying = false;
    this.sparkleTimer = 0;
  }

  create() {
    const { width, height } = this.scale;
    this.GROUND_Y = height - 60;

    this.input.once('pointerdown', () => resumeAudio());

    // --- Background ---
    const sky = this.add.graphics();
    sky.fillGradientStyle(
      this.levelData.bgColor1, this.levelData.bgColor1,
      this.levelData.bgColor2, this.levelData.bgColor2, 1
    );
    sky.fillRect(0, 0, width, height);

    // Mountains
    this.mountains = [];
    for (let i = 0; i < 10; i++) {
      const m = this.add.image(i * 110, height - 130, 'mountain');
      m.setScale(1 + Math.random() * 0.6);
      m.setAlpha(0.4);
      this.mountains.push(m);
    }

    // Clouds
    this.clouds = [];
    for (let i = 0; i < 5; i++) {
      const c = this.add.image(i * 200, 30 + Math.random() * 50, 'cloud');
      c.setScale(0.6 + Math.random() * 0.4);
      c.setAlpha(0.6);
      this.clouds.push(c);
    }

    // Ground tiles
    this.groundTiles = [];
    for (let i = 0; i < 4; i++) {
      const g = this.add.image(i * 800, height - 30, 'ground');
      g.setTint(this.levelData.groundColor);
      this.groundTiles.push(g);
    }

    // Physics ground
    this.groundCollider = this.physics.add.staticImage(width / 2, this.GROUND_Y + 30, null);
    this.groundCollider.setDisplaySize(width * 2, 20);
    this.groundCollider.setVisible(false);
    this.groundCollider.refreshBody();

    // --- Level-specific scenery ---
    this.bgObstacles = [];
    this.levelDecor = [];
    this.buildLevelScenery(width, height);

    // --- Level banner ---
    const banner = this.add.text(width / 2, 25, this.levelData.name, {
      fontSize: '24px',
      fontFamily: 'Georgia, serif',
      color: '#FFD700',
      stroke: '#333333',
      strokeThickness: 3
    }).setOrigin(0.5).setDepth(100);
    this.time.delayedCall(2000, () => {
      this.tweens.add({ targets: banner, alpha: 0, duration: 500 });
    });

    // --- Stars display ---
    this.starDisplay = [];
    for (let i = 0; i < this.levelData.starsToEarn; i++) {
      const s = this.add.image(width - 40 - i * 35, 25, 'star_empty')
        .setScale(1.2).setDepth(100);
      this.starDisplay.push(s);
    }

    // --- Player mount (physics) ---
    const startTex = this.mountType === 'horse' ? 'horse_run1' : 'unicorn_run1';
    this.mount = this.physics.add.image(160, this.GROUND_Y - 45, startTex);
    this.mount.setScale(2);
    this.mount.setTint(this.mountColor);
    this.mount.setCollideWorldBounds(true);
    // Physics body covers the torso area
    const isUnicorn = this.mountType === 'unicorn';
    this.mount.body.setSize(55, 35);
    this.mount.body.setOffset(8, isUnicorn ? 50 : 42);
    this.mount.setDepth(30);

    this.mataya = this.add.image(160, this.GROUND_Y - 85, 'mataya_ride');
    this.mataya.setScale(1.8);
    this.mataya.setDepth(31);

    this.physics.add.collider(this.mount, this.groundCollider);

    // --- Message text ---
    this.messageText = this.add.text(width / 2, height / 2 - 50, '', {
      fontSize: '24px',
      fontFamily: 'Arial Black, sans-serif',
      color: '#ffffff',
      stroke: '#333333',
      strokeThickness: 4,
      align: 'center'
    }).setOrigin(0.5).setDepth(200).setVisible(false);

    // --- Dino name ---
    this.dinoNameText = this.add.text(width / 2, 55, '', {
      fontSize: '20px',
      fontFamily: 'Georgia, serif',
      color: '#ffffff',
      stroke: '#FF5722',
      strokeThickness: 3
    }).setOrigin(0.5).setDepth(200).setVisible(false);

    // --- Controls HUD ---
    const controlText = this.mountType === 'unicorn'
      ? '\u2190\u2192 Move    \u2191 Fly    SPACE Stomp!'
      : '\u2190\u2192 Move    \u2191 Jump    SPACE Stomp!';
    this.add.text(width / 2, height - 12, controlText, {
      fontSize: '13px',
      fontFamily: 'Arial, sans-serif',
      color: '#ffffff',
      stroke: '#000000',
      strokeThickness: 2
    }).setOrigin(0.5).setDepth(200);

    // --- Keyboard ---
    this.cursors = this.input.keyboard.createCursorKeys();
    this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

    // Run animation frame keys
    if (this.mountType === 'horse') {
      this.runFrames = ['horse_run1', 'horse_run2', 'horse_run3', 'horse_run2'];
    } else {
      this.runFrames = ['unicorn_run1', 'unicorn_run2', 'unicorn_run3', 'unicorn_run2'];
    }

    this.cameras.main.fadeIn(500);
  }

  update(time, delta) {
    if (this.gameState !== 'playing') return;

    const { width, height } = this.scale;
    const speed = this.scrollSpeed * (delta / 16);
    const onGround = this.mount.body.blocked.down || this.mount.body.touching.down;

    // --- Scroll background ---
    this.mountains.forEach(m => {
      m.x -= speed * 0.3;
      if (m.x < -80) m.x += 1100;
    });
    this.clouds.forEach(c => {
      c.x -= speed * 0.15;
      if (c.x < -60) c.x += 900;
    });
    this.groundTiles.forEach(g => {
      g.x -= speed;
      if (g.x < -400) g.x += 3200;
    });
    this.bgObstacles.forEach(o => {
      o.x -= speed * 0.6;
      if (o.x < -60) o.x += 1300 + Math.random() * 200;
    });
    this.levelDecor.forEach(d => {
      d.x -= speed * (d.scrollSpeed || 0.4);
      if (d.x < -100) d.x += 1000 + Math.random() * 200;
    });
    this.distanceTraveled += speed;

    // --- Player movement ---
    // Left/Right
    if (this.cursors.left.isDown) {
      this.mount.x -= 4;
    } else if (this.cursors.right.isDown) {
      this.mount.x += 3;
    }
    this.mount.x = Phaser.Math.Clamp(this.mount.x, 60, width - 60);

    // --- UNICORN: Up = fly (hold to rise, release to glide down) ---
    if (this.mountType === 'unicorn') {
      if (this.cursors.up.isDown && this.stompState === 'none') {
        resumeAudio();
        this.isFlying = true;
        // Rise gently
        this.mount.body.setVelocityY(-200);
        // Don't go above top of screen
        if (this.mount.y < 60) {
          this.mount.body.setVelocityY(0);
          this.mount.y = 60;
        }
        // Fly texture
        this.mount.setTexture('unicorn_fly');
        this.mount.setTint(this.mountColor);
        // Trail sparkles
        this.sparkleTimer += delta;
        if (this.sparkleTimer > 80) {
          this.sparkleTimer = 0;
          const colors = [0xFF69B4, 0xAA66FF, 0x66CCFF, 0xFFD700, 0xFF0000];
          const s = this.add.circle(
            this.mount.x - 25 + Math.random() * 10,
            this.mount.y + 15 + Math.random() * 10,
            2 + Math.random() * 3,
            colors[Math.floor(Math.random() * colors.length)]
          ).setDepth(25);
          this.tweens.add({
            targets: s,
            alpha: 0,
            scale: 0,
            x: s.x - 20,
            duration: 400,
            onComplete: () => s.destroy()
          });
        }
      } else if (this.stompState === 'none') {
        this.isFlying = false;
        // Normal gravity applies, gentle fall
        if (!onGround) {
          // Glide - reduce gravity effect
          if (this.mount.body.velocity.y > 100) {
            this.mount.body.setVelocityY(100);
          }
        }
      }
    }

    // --- HORSE: Up = jump ---
    if (this.mountType === 'horse') {
      if (Phaser.Input.Keyboard.JustDown(this.cursors.up) && onGround && this.stompState === 'none') {
        resumeAudio();
        this.mount.body.setVelocityY(-450);
        playSound('jump');
      }
    }

    // --- SPACEBAR: Stomp attack (both mounts) ---
    if (Phaser.Input.Keyboard.JustDown(this.spaceKey) && this.stompState === 'none') {
      resumeAudio();
      this.stompState = 'rising';
      this.mount.body.setVelocityY(-500);
      this.mount.body.setAllowGravity(false);
      playSound('jump');

      // Rise for a moment, then slam down
      this.time.delayedCall(350, () => {
        if (this.stompState === 'rising') {
          this.stompState = 'slamming';
          this.mount.body.setAllowGravity(true);
          this.mount.body.setVelocityY(700); // SLAM down fast
          playSound('stomp');
          this.cameras.main.shake(150, 0.008);
        }
      });
    }

    // End stomp when landing
    if (this.stompState === 'slamming' && onGround) {
      this.stompState = 'none';
      this.cameras.main.shake(200, 0.015);

      // Ground impact effect
      for (let i = 0; i < 8; i++) {
        const dust = this.add.circle(
          this.mount.x + (Math.random() - 0.5) * 60,
          this.GROUND_Y - 5,
          3 + Math.random() * 4,
          0x8B7355
        ).setDepth(25).setAlpha(0.7);
        this.tweens.add({
          targets: dust,
          y: dust.y - 15 - Math.random() * 15,
          x: dust.x + (Math.random() - 0.5) * 40,
          alpha: 0,
          duration: 400,
          onComplete: () => dust.destroy()
        });
      }
    }

    // Cancel rising stomp if we hit ground early
    if (this.stompState === 'rising' && onGround && this.mount.body.velocity.y >= 0) {
      this.stompState = 'none';
      this.mount.body.setAllowGravity(true);
    }

    // --- Keep Mataya on mount ---
    this.mataya.x = this.mount.x;
    this.mataya.y = this.mount.y - 45;

    // --- Run animation ---
    if (onGround && this.stompState === 'none') {
      this.runTimer += delta;
      const frameInterval = 120; // fast leg cycle
      if (this.runTimer > frameInterval) {
        this.runTimer = 0;
        this.runFrame = (this.runFrame + 1) % this.runFrames.length;
        this.mount.setTexture(this.runFrames[this.runFrame]);
        this.mount.setTint(this.mountColor);
      }
    } else if (!onGround && this.mountType === 'unicorn' && this.isFlying) {
      // Already set to fly texture above
    } else if (!onGround) {
      // In air - use gathered/tucked frame
      const airTex = this.mountType === 'horse' ? 'horse_run2' : 'unicorn_run2';
      this.mount.setTexture(airTex);
      this.mount.setTint(this.mountColor);
    }

    // Slight forward lean when moving fast or in air
    if (!onGround) {
      this.mount.angle = this.stompState === 'slamming' ? 15 : -5;
      this.mataya.angle = this.mount.angle;
    } else {
      this.mount.angle = 0;
      this.mataya.angle = 0;
    }

    // Gallop sounds (only on ground)
    this.gallopTimer += delta;
    if (this.gallopTimer > 500 && onGround) {
      this.gallopTimer = 0;
      playSound('gallop');
    }

    // --- Spawn dinos ---
    if (this.distanceTraveled >= this.nextDinoDist && this.dinoIndex < this.levelData.dinos.length) {
      this.spawnDino();
    }

    // --- Update dinos ---
    for (let d = this.activeDinos.length - 1; d >= 0; d--) {
      const dino = this.activeDinos[d];
      if (dino.flattened) continue;

      // Move dino left
      dino.sprite.x -= dino.speed * (delta / 16);

      // Walking bob
      dino.bobTimer += delta;
      dino.sprite.y = dino.groundY + Math.sin(dino.bobTimer * 0.01) * 3;

      // --- STOMP check: player above dino coming down ---
      if (!this.invincible && !dino.flattened) {
        const playerBottom = this.mount.y + 25;
        const dinoTop = dino.sprite.y - dino.sprite.displayHeight * 0.3;
        const horizDist = Math.abs(this.mount.x - dino.sprite.x);
        const vertDist = playerBottom - dinoTop;
        const comingDown = this.mount.body.velocity.y > 50;

        if (horizDist < 50 && vertDist > -15 && vertDist < 30 && comingDown) {
          this.flattenDino(dino);
          continue;
        }
      }

      // --- Side collision: dino catches player ---
      if (!this.invincible && !dino.flattened) {
        const horizDist = Math.abs(this.mount.x - dino.sprite.x);
        const vertOverlap = Math.abs(this.mount.y - dino.sprite.y) < 35;

        if (horizDist < 38 && vertOverlap) {
          this.dinoCatchesPlayer(dino);
          continue;
        }
      }

      // Off screen - missed
      if (dino.sprite.x < -80) {
        dino.sprite.destroy();
        dino.flattened = true;
      }
    }

    // --- Level complete ---
    if (this.dinoIndex >= this.levelData.dinos.length) {
      const allDone = this.activeDinos.every(d => d.flattened || d.sprite.x < -80);
      if (allDone && this.distanceTraveled > this.nextDinoDist + 150) {
        this.completeLevel();
      }
    }
  }

  buildLevelScenery(width, height) {
    const theme = this.levelData.theme;

    if (theme === 'mountains') {
      // Snow peaks in background
      for (let i = 0; i < 5; i++) {
        const p = this.add.image(i * 200 + 50, height - 155, 'snow_peak');
        p.setScale(1.2 + Math.random() * 0.6);
        p.setAlpha(0.35);
        p.setDepth(1);
        p.scrollSpeed = 0.2;
        this.levelDecor.push(p);
      }
      // Boulders
      for (let i = 0; i < 6; i++) {
        const b = this.add.image(200 + i * 180 + Math.random() * 80, height - 72, 'boulder');
        b.setScale(0.6 + Math.random() * 0.5);
        b.setAlpha(0.8);
        b.setDepth(5);
        b.scrollSpeed = 0.55;
        this.bgObstacles.push(b);
      }
      // Some rocks and sparse trees
      for (let i = 0; i < 4; i++) {
        const r = this.add.image(100 + i * 250 + Math.random() * 100, height - 75, 'rock');
        r.setScale(1 + Math.random() * 0.5);
        r.setAlpha(0.7);
        r.setDepth(5);
        r.scrollSpeed = 0.6;
        this.bgObstacles.push(r);
      }
    } else if (theme === 'river') {
      // Water strip above ground
      for (let i = 0; i < 4; i++) {
        const w = this.add.image(i * 800, height - 55, 'water');
        w.setDepth(3);
        w.scrollSpeed = 0.9;
        this.levelDecor.push(w);
      }
      // Cattails along the river
      for (let i = 0; i < 10; i++) {
        const c = this.add.image(80 + i * 100 + Math.random() * 50, height - 82, 'cattail');
        c.setScale(0.9 + Math.random() * 0.4);
        c.setAlpha(0.85);
        c.setDepth(6);
        c.scrollSpeed = 0.6;
        this.bgObstacles.push(c);
      }
      // Trees along bank
      for (let i = 0; i < 5; i++) {
        const t = this.add.image(150 + i * 200 + Math.random() * 80, height - 90, 'tree');
        t.setScale(1 + Math.random() * 0.4);
        t.setAlpha(0.7);
        t.setDepth(4);
        t.scrollSpeed = 0.5;
        this.bgObstacles.push(t);
      }
    } else if (theme === 'forest') {
      // Dense pine trees at various depths
      for (let i = 0; i < 8; i++) {
        const p = this.add.image(i * 130 + Math.random() * 60, height - 100, 'pine');
        p.setScale(0.9 + Math.random() * 0.6);
        p.setAlpha(0.3 + Math.random() * 0.2);
        p.setDepth(2);
        p.scrollSpeed = 0.3;
        this.levelDecor.push(p);
      }
      // Foreground pines
      for (let i = 0; i < 6; i++) {
        const p = this.add.image(100 + i * 180 + Math.random() * 80, height - 85, 'pine');
        p.setScale(0.8 + Math.random() * 0.5);
        p.setAlpha(0.8);
        p.setDepth(5);
        p.scrollSpeed = 0.6;
        this.bgObstacles.push(p);
      }
      // Mushrooms on ground
      for (let i = 0; i < 8; i++) {
        const m = this.add.image(60 + i * 130 + Math.random() * 80, height - 62, 'mushroom');
        m.setScale(0.8 + Math.random() * 0.6);
        m.setAlpha(0.9);
        m.setDepth(6);
        m.scrollSpeed = 0.7;
        this.bgObstacles.push(m);
      }
      // Fog overlay at top
      for (let i = 0; i < 6; i++) {
        const fog = this.add.image(i * 180, 60 + Math.random() * 40, 'cloud');
        fog.setScale(2 + Math.random());
        fog.setAlpha(0.15);
        fog.setDepth(90);
        fog.scrollSpeed = 0.08;
        this.levelDecor.push(fog);
      }
    } else if (theme === 'meadow') {
      // Sunset sun
      const sun = this.add.image(650, 55, 'sunburst');
      sun.setScale(1.2);
      sun.setAlpha(0.5);
      sun.setDepth(1);
      this.tweens.add({
        targets: sun,
        angle: 360,
        duration: 30000,
        repeat: -1
      });
      this.tweens.add({
        targets: sun,
        alpha: { from: 0.4, to: 0.6 },
        scale: { from: 1.1, to: 1.3 },
        duration: 3000,
        yoyo: true,
        repeat: -1
      });

      // Flowers everywhere
      const flowerTypes = ['flower', 'flower2', 'flower3', 'flower4'];
      for (let i = 0; i < 14; i++) {
        const ft = flowerTypes[Math.floor(Math.random() * flowerTypes.length)];
        const f = this.add.image(50 + i * 70 + Math.random() * 40, height - 64, ft);
        f.setScale(0.7 + Math.random() * 0.5);
        f.setDepth(6);
        f.scrollSpeed = 0.65;
        this.bgObstacles.push(f);
      }
      // Butterflies floating
      for (let i = 0; i < 5; i++) {
        const b = this.add.image(100 + i * 180, height - 120 - Math.random() * 60, 'butterfly');
        b.setScale(0.8 + Math.random() * 0.4);
        b.setDepth(7);
        b.scrollSpeed = 0.4;
        this.tweens.add({
          targets: b,
          y: b.y + 20 + Math.random() * 15,
          x: b.x + (Math.random() - 0.5) * 30,
          duration: 1500 + Math.random() * 1000,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.easeInOut'
        });
        this.levelDecor.push(b);
      }
      // A few scattered trees
      for (let i = 0; i < 3; i++) {
        const t = this.add.image(200 + i * 300 + Math.random() * 100, height - 85, 'tree');
        t.setScale(0.9 + Math.random() * 0.4);
        t.setAlpha(0.6);
        t.setDepth(4);
        t.scrollSpeed = 0.5;
        this.bgObstacles.push(t);
      }
    }
  }

  spawnDino() {
    const { width } = this.scale;
    const dinoKey = this.levelData.dinos[this.dinoIndex];
    const dinoConfig = DINO_CONFIG[dinoKey];
    this.dinoIndex++;

    const sprite = this.physics.add.image(width + 60, this.GROUND_Y - 25, dinoKey);
    sprite.setScale(2.2);
    sprite.setFlipX(true);
    sprite.setDepth(35);
    sprite.body.setAllowGravity(false);

    // Name popup
    this.dinoNameText.setText(dinoConfig.name + '!');
    this.dinoNameText.setVisible(true);
    this.dinoNameText.setAlpha(1);
    this.tweens.add({
      targets: this.dinoNameText,
      alpha: 0,
      duration: 600,
      delay: 1200
    });

    playSound('dinoRoar');

    this.activeDinos.push({
      sprite,
      key: dinoKey,
      config: dinoConfig,
      speed: 1.5 + this.scrollSpeed * 0.5 + Math.random() * 0.5,
      groundY: this.GROUND_Y - 25,
      bobTimer: 0,
      flattened: false,
    });

    this.nextDinoDist = this.distanceTraveled + 200 + Math.random() * 180;
  }

  flattenDino(dino) {
    if (dino.flattened) return;
    dino.flattened = true;

    // Bounce player up
    this.mount.body.setVelocityY(-300);
    if (this.stompState === 'slamming') {
      this.stompState = 'none';
      this.mount.body.setAllowGravity(true);
    }

    playSound('stomp');
    this.cameras.main.shake(250, 0.015);

    // --- FLATTEN the dino ---
    this.tweens.add({
      targets: dino.sprite,
      scaleY: 0.25,        // pancake flat
      scaleX: 2.8,          // squished wide
      y: dino.groundY + 22,
      duration: 120,
      ease: 'Power4'
    });

    // Stars pop out of squished dino
    for (let i = 0; i < 8; i++) {
      const star = this.add.image(
        dino.sprite.x + (Math.random() - 0.5) * 60,
        dino.sprite.y - 15,
        'sparkle'
      ).setScale(1 + Math.random()).setDepth(200);
      this.tweens.add({
        targets: star,
        y: star.y - 50 - Math.random() * 30,
        x: star.x + (Math.random() - 0.5) * 70,
        alpha: 0,
        scale: 0,
        duration: 600,
        delay: i * 30,
        onComplete: () => star.destroy()
      });
    }

    // Unicorn rainbow burst
    if (this.mountType === 'unicorn') {
      playSound('sparkle');
      const colors = [0xFF0000, 0xFF8800, 0xFFFF00, 0x00FF00, 0x0088FF, 0x8800FF];
      for (let i = 0; i < 14; i++) {
        const s = this.add.circle(
          dino.sprite.x + (Math.random() - 0.5) * 70,
          dino.sprite.y - 10,
          4 + Math.random() * 5,
          colors[i % colors.length]
        ).setDepth(199);
        this.tweens.add({
          targets: s,
          y: s.y - 50 - Math.random() * 30,
          x: s.x + (Math.random() - 0.5) * 90,
          alpha: 0,
          duration: 600,
          delay: i * 20,
          onComplete: () => s.destroy()
        });
      }
    }

    // SQUISH! text
    this.showPopText('SQUISH!', '#FFD700', dino.sprite.x, dino.sprite.y - 50);

    // Award star
    this.time.delayedCall(150, () => playSound('success'));
    this.stars++;
    if (this.stars <= this.starDisplay.length) {
      const starImg = this.starDisplay[this.starDisplay.length - this.stars];
      starImg.setTexture('star');
      this.tweens.add({
        targets: starImg,
        scale: 1.8,
        duration: 200,
        yoyo: true,
        ease: 'Back.easeOut'
      });
      playSound('star');
    }

    // Flat dino slides away
    this.time.delayedCall(700, () => {
      if (dino.sprite && dino.sprite.active) {
        this.tweens.add({
          targets: dino.sprite,
          x: dino.sprite.x - 200,
          alpha: 0,
          duration: 500,
          onComplete: () => { if (dino.sprite) dino.sprite.destroy(); }
        });
      }
    });
  }

  dinoCatchesPlayer(dino) {
    if (dino.flattened || this.invincible) return;
    this.invincible = true;

    playSound('caught');
    this.time.delayedCall(100, () => playSound('giggle'));

    // Knock player back
    this.mount.body.setVelocityY(-200);
    this.mount.body.setVelocityX(-180);

    // Mataya wobbles
    this.tweens.add({
      targets: this.mataya,
      angle: { from: -15, to: 15 },
      duration: 100,
      yoyo: true,
      repeat: 4,
      onComplete: () => { this.mataya.angle = 0; }
    });

    // Flash
    this.tweens.add({
      targets: [this.mount, this.mataya],
      alpha: 0.3,
      duration: 100,
      yoyo: true,
      repeat: 5,
      onComplete: () => {
        this.mount.setAlpha(1);
        this.mataya.setAlpha(1);
      }
    });

    // Dino happy bounce
    this.tweens.add({
      targets: dino.sprite,
      y: dino.sprite.y - 25,
      duration: 200,
      yoyo: true,
      repeat: 2,
      ease: 'Sine.easeOut'
    });

    // Emojis
    const emojis = ['❤️', '😂', '🦕', '💕', '🤣', '⭐'];
    for (let i = 0; i < 4; i++) {
      const emoji = this.add.text(
        this.mataya.x + (Math.random() - 0.5) * 60,
        this.mataya.y - 10,
        emojis[Math.floor(Math.random() * emojis.length)],
        { fontSize: '18px' }
      ).setDepth(250);
      this.tweens.add({
        targets: emoji,
        y: emoji.y - 50 - Math.random() * 20,
        x: emoji.x + (Math.random() - 0.5) * 40,
        alpha: 0,
        duration: 700,
        delay: i * 80,
        onComplete: () => emoji.destroy()
      });
    }

    // Caught message
    this.showPopText(dino.config.catchMessage, '#FFAA33');

    // Invincibility wears off
    this.time.delayedCall(1500, () => { this.invincible = false; });
  }

  showPopText(text, color, x, y) {
    const { width, height } = this.scale;
    const tx = x !== undefined ? x : width / 2;
    const ty = y !== undefined ? y : height / 2 - 50;
    const t = this.add.text(tx, ty, text, {
      fontSize: '24px',
      fontFamily: 'Arial Black, sans-serif',
      color: color,
      stroke: '#333333',
      strokeThickness: 4,
      align: 'center'
    }).setOrigin(0.5).setDepth(250).setScale(0.3);

    this.tweens.add({
      targets: t,
      scale: 1.2,
      y: ty - 30,
      duration: 300,
      ease: 'Back.easeOut',
      onComplete: () => {
        this.tweens.add({
          targets: t,
          alpha: 0,
          duration: 400,
          delay: 600,
          onComplete: () => t.destroy()
        });
      }
    });
  }

  completeLevel() {
    this.gameState = 'complete';
    playSound('levelComplete');
    this.cameras.main.fadeOut(600, 0, 0, 0);
    this.time.delayedCall(600, () => {
      this.scene.start('LevelComplete', {
        level: this.levelIndex + 1,
        stars: this.stars,
        maxStars: this.levelData.starsToEarn,
        mount: this.mountType,
        mountColor: this.mountColor
      });
    });
  }
}
