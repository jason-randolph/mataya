import Phaser from 'phaser';

export class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  create() {
    this.generateAssets();
    this.scene.start('Title');
  }

  generateAssets() {
    // =============================================
    // MATAYA - standing (title screen)
    // =============================================
    const mataya = this.make.graphics({ add: false });
    const my = 10; // offset so hair isn't clipped
    // Hair volume (dark curly hair - layered circles for fullness)
    mataya.fillStyle(0x1a0e08);
    mataya.fillCircle(20, my + 8, 14);
    mataya.fillCircle(9, my + 5, 7);
    mataya.fillCircle(31, my + 5, 7);
    mataya.fillCircle(7, my + 13, 6);
    mataya.fillCircle(33, my + 13, 6);
    mataya.fillCircle(12, my + 2, 5);
    mataya.fillCircle(28, my + 2, 5);
    // Hair highlights
    mataya.fillStyle(0x2c1810);
    mataya.fillCircle(14, my + 6, 5);
    mataya.fillCircle(26, my + 6, 5);
    // Face
    mataya.fillStyle(0x8B5E3C);
    mataya.fillCircle(20, my + 15, 9);
    // Cheeks
    mataya.fillStyle(0xA0704E);
    mataya.fillCircle(13, my + 17, 3);
    mataya.fillCircle(27, my + 17, 3);
    // Eyes
    mataya.fillStyle(0xffffff);
    mataya.fillCircle(16, my + 14, 3.5);
    mataya.fillCircle(24, my + 14, 3.5);
    mataya.fillStyle(0x2c1810);
    mataya.fillCircle(17, my + 14, 2);
    mataya.fillCircle(25, my + 14, 2);
    // Eye sparkle
    mataya.fillStyle(0xffffff);
    mataya.fillCircle(16, my + 13, 1);
    mataya.fillCircle(24, my + 13, 1);
    // Eyebrows
    mataya.fillStyle(0x1a0e08);
    mataya.fillRoundedRect(13, my + 10, 7, 2, 1);
    mataya.fillRoundedRect(21, my + 10, 7, 2, 1);
    // Nose
    mataya.fillStyle(0x7A5035);
    mataya.fillCircle(20, my + 17, 1.5);
    // Smile
    mataya.lineStyle(2, 0x5C3A24);
    mataya.beginPath();
    mataya.arc(20, my + 18, 4, 0.3, Math.PI - 0.3, false);
    mataya.strokePath();
    // Body
    mataya.fillStyle(0xFF6B9D);
    mataya.fillRoundedRect(11, my + 26, 18, 14, 3);
    mataya.fillStyle(0x8B4513);
    mataya.fillRoundedRect(10, my + 26, 6, 14, 2);
    mataya.fillRoundedRect(24, my + 26, 6, 14, 2);
    // Belt
    mataya.fillStyle(0x654321);
    mataya.fillRect(11, my + 36, 18, 3);
    mataya.fillStyle(0xFFD700);
    mataya.fillCircle(20, my + 37, 2);
    // Arms
    mataya.fillStyle(0x8B5E3C);
    mataya.fillRoundedRect(5, my + 27, 6, 12, 3);
    mataya.fillRoundedRect(29, my + 27, 6, 12, 3);
    mataya.fillCircle(8, my + 39, 3);
    mataya.fillCircle(32, my + 39, 3);
    // Pants
    mataya.fillStyle(0x4A90D9);
    mataya.fillRoundedRect(13, my + 39, 7, 11, 2);
    mataya.fillRoundedRect(21, my + 39, 7, 11, 2);
    // Boots
    mataya.fillStyle(0x654321);
    mataya.fillRoundedRect(12, my + 48, 9, 5, 2);
    mataya.fillRoundedRect(20, my + 48, 9, 5, 2);
    mataya.fillStyle(0x333333);
    mataya.fillRect(12, my + 52, 9, 2);
    mataya.fillRect(20, my + 52, 9, 2);
    mataya.generateTexture('mataya', 40, 64);

    // =============================================
    // MATAYA - riding pose
    // =============================================
    const ride = this.make.graphics({ add: false });
    const ry = 8; // offset so hair isn't clipped
    // Hair
    ride.fillStyle(0x1a0e08);
    ride.fillCircle(20, ry + 7, 12);
    ride.fillCircle(10, ry + 3, 6);
    ride.fillCircle(30, ry + 3, 6);
    ride.fillCircle(8, ry + 11, 5);
    ride.fillCircle(32, ry + 11, 5);
    ride.fillStyle(0x2c1810);
    ride.fillCircle(14, ry + 5, 4);
    ride.fillCircle(26, ry + 5, 4);
    // Face
    ride.fillStyle(0x8B5E3C);
    ride.fillCircle(20, ry + 12, 8);
    // Cheeks
    ride.fillStyle(0xA0704E);
    ride.fillCircle(14, ry + 14, 2.5);
    ride.fillCircle(26, ry + 14, 2.5);
    // Eyes
    ride.fillStyle(0xffffff);
    ride.fillCircle(17, ry + 11, 3);
    ride.fillCircle(23, ry + 11, 3);
    ride.fillStyle(0x2c1810);
    ride.fillCircle(18, ry + 11, 1.5);
    ride.fillCircle(24, ry + 11, 1.5);
    ride.fillStyle(0xffffff);
    ride.fillCircle(17, ry + 10, 0.8);
    ride.fillCircle(23, ry + 10, 0.8);
    // Determined brows
    ride.fillStyle(0x1a0e08);
    ride.fillRoundedRect(14, ry + 8, 6, 1.5, 1);
    ride.fillRoundedRect(21, ry + 8, 6, 1.5, 1);
    // Smile
    ride.lineStyle(1.5, 0x5C3A24);
    ride.beginPath();
    ride.arc(20, ry + 15, 3, 0.3, Math.PI - 0.3, false);
    ride.strokePath();
    // Body
    ride.fillStyle(0xFF6B9D);
    ride.fillRoundedRect(12, ry + 22, 16, 11, 3);
    ride.fillStyle(0x8B4513);
    ride.fillRoundedRect(11, ry + 22, 5, 11, 2);
    ride.fillRoundedRect(24, ry + 22, 5, 11, 2);
    // Arms forward
    ride.fillStyle(0x8B5E3C);
    ride.fillRoundedRect(3, ry + 23, 9, 5, 3);
    ride.fillRoundedRect(28, ry + 23, 9, 5, 3);
    // Legs riding
    ride.fillStyle(0x4A90D9);
    ride.fillRoundedRect(7, ry + 31, 9, 6, 2);
    ride.fillRoundedRect(24, ry + 31, 9, 6, 2);
    // Boots
    ride.fillStyle(0x654321);
    ride.fillRoundedRect(6, ry + 35, 8, 4, 2);
    ride.fillRoundedRect(26, ry + 35, 8, 4, 2);
    ride.generateTexture('mataya_ride', 40, 48);

    // =============================================
    // HORSE FRAMES (higher detail)
    // =============================================
    this.generateHorseFrame('horse_run1', [
      { x: 48, y: 42, w: 7, h: 18, angle: -25 },
      { x: 56, y: 42, w: 7, h: 18, angle: 18 },
      { x: 14, y: 42, w: 7, h: 18, angle: 18 },
      { x: 24, y: 42, w: 7, h: 18, angle: -25 },
    ]);
    this.generateHorseFrame('horse_run2', [
      { x: 50, y: 42, w: 7, h: 18, angle: 0 },
      { x: 54, y: 42, w: 7, h: 18, angle: 0 },
      { x: 17, y: 42, w: 7, h: 18, angle: 0 },
      { x: 21, y: 42, w: 7, h: 18, angle: 0 },
    ]);
    this.generateHorseFrame('horse_run3', [
      { x: 48, y: 42, w: 7, h: 18, angle: 18 },
      { x: 56, y: 42, w: 7, h: 18, angle: -25 },
      { x: 14, y: 42, w: 7, h: 18, angle: -25 },
      { x: 24, y: 42, w: 7, h: 18, angle: 18 },
    ]);
    this.generateHorseFrame('horse', [
      { x: 15, y: 42, w: 7, h: 18, angle: 0 },
      { x: 27, y: 42, w: 7, h: 18, angle: 0 },
      { x: 44, y: 42, w: 7, h: 18, angle: 0 },
      { x: 54, y: 42, w: 7, h: 18, angle: 0 },
    ]);

    // =============================================
    // UNICORN FRAMES (higher detail)
    // =============================================
    this.generateUnicornFrame('unicorn_run1', [
      { x: 48, y: 52, w: 7, h: 18, angle: -25 },
      { x: 56, y: 52, w: 7, h: 18, angle: 18 },
      { x: 14, y: 52, w: 7, h: 18, angle: 18 },
      { x: 24, y: 52, w: 7, h: 18, angle: -25 },
    ]);
    this.generateUnicornFrame('unicorn_run2', [
      { x: 50, y: 52, w: 7, h: 18, angle: 0 },
      { x: 54, y: 52, w: 7, h: 18, angle: 0 },
      { x: 17, y: 52, w: 7, h: 18, angle: 0 },
      { x: 21, y: 52, w: 7, h: 18, angle: 0 },
    ]);
    this.generateUnicornFrame('unicorn_run3', [
      { x: 48, y: 52, w: 7, h: 18, angle: 18 },
      { x: 56, y: 52, w: 7, h: 18, angle: -25 },
      { x: 14, y: 52, w: 7, h: 18, angle: -25 },
      { x: 24, y: 52, w: 7, h: 18, angle: 18 },
    ]);
    this.generateUnicornFrame('unicorn_fly', [
      { x: 46, y: 52, w: 7, h: 10, angle: 35 },
      { x: 56, y: 52, w: 7, h: 10, angle: 35 },
      { x: 16, y: 52, w: 7, h: 10, angle: -35 },
      { x: 24, y: 52, w: 7, h: 10, angle: -35 },
    ]);
    this.generateUnicornFrame('unicorn', [
      { x: 15, y: 52, w: 7, h: 18, angle: 0 },
      { x: 27, y: 52, w: 7, h: 18, angle: 0 },
      { x: 44, y: 52, w: 7, h: 18, angle: 0 },
      { x: 54, y: 52, w: 7, h: 18, angle: 0 },
    ]);

    // =============================================
    // DINOSAURS (higher detail)
    // =============================================
    this.generateDino('dino_trex', 0x4CAF50, 65, 58, 'trex');
    this.generateDino('dino_stego', 0xFF9800, 68, 48, 'stego');
    this.generateDino('dino_trice', 0x9C27B0, 65, 52, 'trice');
    this.generateDino('dino_ptero', 0x2196F3, 75, 40, 'ptero');
    this.generateDino('dino_bronto', 0xF44336, 85, 65, 'bronto');

    // =============================================
    // UI
    // =============================================
    const star = this.make.graphics({ add: false });
    star.fillStyle(0xFFD700);
    this.drawStar(star, 15, 15, 5, 15, 7);
    star.fillStyle(0xFFEE66);
    this.drawStar(star, 15, 14, 5, 8, 4);
    star.generateTexture('star', 30, 30);

    const emptyStar = this.make.graphics({ add: false });
    emptyStar.lineStyle(2, 0xFFD700);
    this.drawStar(emptyStar, 15, 15, 5, 15, 7, true);
    emptyStar.generateTexture('star_empty', 30, 30);

    this.generateButton('btn_hide', '🫣', 0x4CAF50);
    this.generateButton('btn_stomp', '💥', 0xFF5722);
    this.generateButton('btn_dodge', '⬆️', 0x2196F3);

    // =============================================
    // ENVIRONMENT - Ground
    // =============================================
    const ground = this.make.graphics({ add: false });
    ground.fillStyle(0x5D8A3C);
    ground.fillRect(0, 0, 800, 60);
    ground.fillStyle(0x6B9B4A);
    ground.fillRect(0, 0, 800, 6);
    // Grass blades
    ground.fillStyle(0x7AAE5A);
    for (let i = 0; i < 80; i++) {
      const gx = i * 10 + Math.random() * 6;
      ground.fillTriangle(gx, 6, gx + 2, -4 - Math.random() * 6, gx + 4, 6);
    }
    ground.generateTexture('ground', 800, 60);

    // =============================================
    // ENVIRONMENT - Rocks (improved)
    // =============================================
    const rock = this.make.graphics({ add: false });
    rock.fillStyle(0x6B6B6B);
    rock.fillRoundedRect(2, 12, 46, 32, 10);
    rock.fillStyle(0x808080);
    rock.fillRoundedRect(6, 8, 38, 28, 8);
    rock.fillStyle(0x999999);
    rock.fillRoundedRect(10, 14, 18, 12, 6);
    rock.fillStyle(0x555555);
    rock.fillRoundedRect(28, 20, 12, 10, 4);
    // Highlight
    rock.fillStyle(0xAAAAAA);
    rock.fillCircle(18, 16, 4);
    rock.generateTexture('rock', 50, 45);

    // =============================================
    // ENVIRONMENT - Trees (improved with detail)
    // =============================================
    const tree = this.make.graphics({ add: false });
    // Trunk with bark texture
    tree.fillStyle(0x6B3A1F);
    tree.fillRoundedRect(17, 28, 12, 34, 3);
    tree.fillStyle(0x8B4513);
    tree.fillRoundedRect(19, 30, 8, 30, 2);
    // Foliage layers
    tree.fillStyle(0x1B5E20);
    tree.fillCircle(23, 22, 24);
    tree.fillStyle(0x2E7D32);
    tree.fillCircle(14, 26, 16);
    tree.fillCircle(32, 26, 16);
    tree.fillStyle(0x388E3C);
    tree.fillCircle(23, 16, 18);
    tree.fillStyle(0x43A047);
    tree.fillCircle(18, 14, 10);
    tree.fillCircle(30, 18, 10);
    // Leaf highlights
    tree.fillStyle(0x66BB6A);
    tree.fillCircle(15, 12, 5);
    tree.fillCircle(28, 10, 4);
    tree.fillCircle(33, 22, 4);
    tree.generateTexture('tree', 48, 62);

    // =============================================
    // ENVIRONMENT - Mountains (detailed with snow)
    // =============================================
    const mountain = this.make.graphics({ add: false });
    // Back mountain (darker)
    mountain.fillStyle(0x5A6B50);
    mountain.fillTriangle(-10, 130, 50, 5, 110, 130);
    // Main mountain
    mountain.fillStyle(0x6B7B60);
    mountain.fillTriangle(0, 130, 60, 8, 120, 130);
    // Rock face detail
    mountain.fillStyle(0x7B8B6F);
    mountain.fillTriangle(30, 80, 60, 8, 90, 80);
    // Snow cap
    mountain.fillStyle(0xF0F0F0);
    mountain.fillTriangle(48, 30, 60, 8, 72, 30);
    mountain.fillStyle(0xFFFFFF);
    mountain.fillTriangle(52, 25, 60, 8, 68, 25);
    // Snow drip
    mountain.fillCircle(50, 32, 4);
    mountain.fillCircle(70, 32, 3);
    mountain.generateTexture('mountain', 120, 130);

    // =============================================
    // ENVIRONMENT - Clouds (fluffier)
    // =============================================
    const cloud = this.make.graphics({ add: false });
    cloud.fillStyle(0xffffff);
    cloud.fillCircle(25, 22, 16);
    cloud.fillCircle(45, 20, 22);
    cloud.fillCircle(68, 22, 16);
    cloud.fillCircle(35, 13, 14);
    cloud.fillCircle(55, 12, 15);
    // Highlight
    cloud.fillStyle(0xF8F8FF);
    cloud.fillCircle(40, 10, 10);
    cloud.fillCircle(55, 8, 8);
    // Shadow
    cloud.fillStyle(0xDDDDEE);
    cloud.fillCircle(35, 28, 10);
    cloud.fillCircle(55, 28, 10);
    cloud.generateTexture('cloud', 85, 40);

    // Sparkle
    const sparkle = this.make.graphics({ add: false });
    sparkle.fillStyle(0xFFFFDD);
    sparkle.fillCircle(5, 5, 5);
    sparkle.fillStyle(0xFFFFAA);
    sparkle.fillCircle(5, 5, 3);
    sparkle.fillStyle(0xFFFFFF);
    sparkle.fillCircle(4, 4, 1.5);
    sparkle.generateTexture('sparkle', 10, 10);

    // =============================================
    // LEVEL-SPECIFIC ASSETS
    // =============================================

    // --- Level 1: Rocky Mountains - big boulders, snow peaks ---
    const boulder = this.make.graphics({ add: false });
    boulder.fillStyle(0x5A5A5A);
    boulder.fillCircle(25, 28, 22);
    boulder.fillStyle(0x6E6E6E);
    boulder.fillCircle(22, 25, 18);
    boulder.fillStyle(0x888888);
    boulder.fillCircle(18, 20, 8);
    boulder.fillStyle(0x4A4A4A);
    boulder.fillCircle(32, 32, 8);
    boulder.generateTexture('boulder', 50, 50);

    const snowPeak = this.make.graphics({ add: false });
    snowPeak.fillStyle(0x8899AA);
    snowPeak.fillTriangle(0, 100, 50, 0, 100, 100);
    snowPeak.fillStyle(0xCCDDEE);
    snowPeak.fillTriangle(20, 60, 50, 0, 80, 60);
    snowPeak.fillStyle(0xFFFFFF);
    snowPeak.fillTriangle(35, 30, 50, 0, 65, 30);
    snowPeak.fillCircle(36, 32, 5);
    snowPeak.fillCircle(64, 32, 4);
    snowPeak.generateTexture('snow_peak', 100, 100);

    // --- Level 2: River Valley - water, cattails, bridge ---
    const water = this.make.graphics({ add: false });
    water.fillStyle(0x2196F3);
    water.fillRect(0, 0, 800, 20);
    water.fillStyle(0x42A5F5);
    water.fillRect(0, 0, 800, 8);
    // Ripples
    water.lineStyle(1, 0x90CAF9, 0.6);
    for (let i = 0; i < 20; i++) {
      water.beginPath();
      water.arc(i * 42 + 10, 12, 8, 0.2, Math.PI - 0.2, false);
      water.strokePath();
    }
    water.generateTexture('water', 800, 20);

    const cattail = this.make.graphics({ add: false });
    cattail.fillStyle(0x4E7A27);
    cattail.fillRect(5, 15, 3, 40);
    cattail.fillStyle(0x5D4037);
    cattail.fillRoundedRect(3, 5, 7, 14, 3);
    cattail.fillStyle(0x4E342E);
    cattail.fillRoundedRect(4, 8, 5, 10, 2);
    // Second leaf
    cattail.fillStyle(0x66BB6A);
    cattail.fillTriangle(8, 30, 18, 20, 8, 25);
    cattail.generateTexture('cattail', 20, 55);

    // --- Level 3: Pine Forest - pine trees, mushrooms, fog ---
    const pine = this.make.graphics({ add: false });
    pine.fillStyle(0x4E342E);
    pine.fillRect(20, 55, 10, 25);
    // Layered triangles
    pine.fillStyle(0x1B5E20);
    pine.fillTriangle(25, 5, 0, 55, 50, 55);
    pine.fillStyle(0x2E7D32);
    pine.fillTriangle(25, 0, 5, 40, 45, 40);
    pine.fillStyle(0x388E3C);
    pine.fillTriangle(25, -5, 10, 28, 40, 28);
    // Snow tips
    pine.fillStyle(0xDDEEDD);
    pine.fillTriangle(25, -5, 18, 10, 32, 10);
    pine.generateTexture('pine', 50, 80);

    const mushroom = this.make.graphics({ add: false });
    mushroom.fillStyle(0xEEDDCC);
    mushroom.fillRect(8, 14, 6, 10);
    mushroom.fillStyle(0xFF4444);
    mushroom.fillCircle(11, 10, 11);
    mushroom.fillStyle(0xFFFFFF);
    mushroom.fillCircle(7, 7, 3);
    mushroom.fillCircle(14, 5, 2);
    mushroom.fillCircle(11, 12, 2.5);
    mushroom.generateTexture('mushroom', 22, 24);

    // --- Level 4: Golden Meadow - flowers, butterflies, sun ---
    const flower = this.make.graphics({ add: false });
    flower.fillStyle(0x4CAF50);
    flower.fillRect(8, 12, 3, 16);
    // Leaf
    flower.fillStyle(0x66BB6A);
    flower.fillCircle(13, 20, 4);
    // Petals
    const petalColors = [0xFF4081, 0xFFD740, 0xE040FB, 0xFF6E40, 0x448AFF];
    const pc = petalColors[Math.floor(Math.random() * petalColors.length)];
    flower.fillStyle(pc);
    for (let a = 0; a < 5; a++) {
      const angle = (a / 5) * Math.PI * 2;
      flower.fillCircle(10 + Math.cos(angle) * 6, 8 + Math.sin(angle) * 6, 4);
    }
    flower.fillStyle(0xFFEB3B);
    flower.fillCircle(10, 8, 3);
    flower.generateTexture('flower', 20, 28);

    // More flower colors
    for (let fc = 0; fc < 3; fc++) {
      const f = this.make.graphics({ add: false });
      f.fillStyle(0x4CAF50);
      f.fillRect(8, 12, 3, 14);
      const colors = [0xFF4081, 0xAA66FF, 0x40C4FF];
      f.fillStyle(colors[fc]);
      for (let a = 0; a < 5; a++) {
        const angle = (a / 5) * Math.PI * 2;
        f.fillCircle(10 + Math.cos(angle) * 5, 7 + Math.sin(angle) * 5, 3.5);
      }
      f.fillStyle(0xFFEB3B);
      f.fillCircle(10, 7, 2.5);
      f.generateTexture('flower' + (fc + 2), 20, 26);
    }

    const butterfly = this.make.graphics({ add: false });
    butterfly.fillStyle(0xFF4081);
    butterfly.fillCircle(5, 8, 6);
    butterfly.fillCircle(15, 8, 6);
    butterfly.fillStyle(0xFF80AB);
    butterfly.fillCircle(5, 8, 3);
    butterfly.fillCircle(15, 8, 3);
    butterfly.fillStyle(0x333333);
    butterfly.fillRect(9, 4, 2, 12);
    // Antennae
    butterfly.lineStyle(1, 0x333333);
    butterfly.beginPath();
    butterfly.moveTo(10, 4);
    butterfly.lineTo(6, 0);
    butterfly.strokePath();
    butterfly.beginPath();
    butterfly.moveTo(10, 4);
    butterfly.lineTo(14, 0);
    butterfly.strokePath();
    butterfly.generateTexture('butterfly', 20, 18);

    const sunburst = this.make.graphics({ add: false });
    sunburst.fillStyle(0xFFEB3B);
    sunburst.fillCircle(30, 30, 25);
    sunburst.fillStyle(0xFFF176);
    sunburst.fillCircle(30, 30, 20);
    sunburst.fillStyle(0xFFF9C4);
    sunburst.fillCircle(28, 28, 12);
    // Rays
    sunburst.fillStyle(0xFFEB3B);
    for (let r = 0; r < 12; r++) {
      const a = (r / 12) * Math.PI * 2;
      sunburst.fillTriangle(
        30 + Math.cos(a) * 22, 30 + Math.sin(a) * 22,
        30 + Math.cos(a - 0.15) * 35, 30 + Math.sin(a - 0.15) * 35,
        30 + Math.cos(a + 0.15) * 35, 30 + Math.sin(a + 0.15) * 35
      );
    }
    sunburst.generateTexture('sunburst', 65, 65);
  }

  // =============================================
  // DINO GENERATOR (improved)
  // =============================================
  generateDino(key, color, w, h, type) {
    const g = this.make.graphics({ add: false });
    const dark = Phaser.Display.Color.IntegerToColor(color).darken(20).color;
    const light = Phaser.Display.Color.IntegerToColor(color).lighten(15).color;

    g.fillStyle(color);

    if (type === 'trex') {
      g.fillRoundedRect(5, 15, 38, 27, 8);
      g.fillStyle(light);
      g.fillRoundedRect(8, 18, 30, 12, 5);
      g.fillStyle(color);
      // Neck/head
      g.fillRoundedRect(35, 3, 10, 20, 4);
      g.fillRoundedRect(32, 3, 26, 18, 6);
      g.fillStyle(dark);
      g.fillRoundedRect(36, 18, 20, 9, 4);
      // Eye
      g.fillStyle(0xffffff);
      g.fillCircle(46, 10, 5);
      g.fillStyle(0x000000);
      g.fillCircle(47, 10, 2.5);
      g.fillStyle(0xffffff);
      g.fillCircle(46, 9, 1);
      // Teeth
      g.fillStyle(0xffffff);
      g.fillTriangle(40, 18, 42, 23, 44, 18);
      g.fillTriangle(46, 18, 48, 23, 50, 18);
      // Tiny arms
      g.fillStyle(color);
      g.fillRoundedRect(32, 22, 7, 5, 2);
      g.fillCircle(33, 28, 2);
      // Legs
      g.fillStyle(color);
      g.fillRoundedRect(10, 40, 9, 15, 3);
      g.fillRoundedRect(26, 40, 9, 15, 3);
      g.fillStyle(dark);
      g.fillRoundedRect(8, 53, 12, 4, 2);
      g.fillRoundedRect(24, 53, 12, 4, 2);
      // Tail
      g.fillStyle(color);
      g.fillTriangle(5, 18, -2, 14, 5, 32);
      // Belly
      g.fillStyle(light);
      g.fillRoundedRect(12, 30, 20, 10, 4);
    } else if (type === 'stego') {
      g.fillRoundedRect(8, 20, 44, 22, 8);
      g.fillStyle(light);
      g.fillRoundedRect(12, 26, 36, 10, 4);
      g.fillStyle(color);
      g.fillRoundedRect(46, 18, 18, 15, 6);
      g.fillStyle(0xffffff);
      g.fillCircle(56, 23, 4);
      g.fillStyle(0x000000);
      g.fillCircle(57, 23, 2);
      // Sleepy half-lid
      g.fillStyle(color);
      g.fillRect(52, 20, 8, 3);
      // Plates
      g.fillStyle(0xFF6600);
      for (let i = 0; i < 6; i++) {
        const px = 13 + i * 7;
        g.fillTriangle(px, 20, px + 3, 9, px + 6, 20);
        g.fillStyle(0xFFAA33);
        g.fillTriangle(px + 1, 20, px + 3, 12, px + 5, 20);
        g.fillStyle(0xFF6600);
      }
      g.fillStyle(color);
      g.fillRoundedRect(12, 40, 8, 8, 2);
      g.fillRoundedRect(38, 40, 8, 8, 2);
      // Tail spikes
      g.fillStyle(0xFF6600);
      g.fillTriangle(0, 24, -4, 20, 5, 28);
      g.fillTriangle(3, 22, -2, 16, 8, 24);
    } else if (type === 'trice') {
      g.fillRoundedRect(5, 18, 38, 24, 8);
      g.fillStyle(light);
      g.fillRoundedRect(10, 24, 28, 12, 4);
      // Shield
      g.fillStyle(dark);
      g.fillCircle(48, 18, 16);
      g.fillStyle(color);
      g.fillCircle(48, 18, 12);
      // Dots on shield
      g.fillStyle(light);
      g.fillCircle(42, 12, 3);
      g.fillCircle(54, 12, 3);
      g.fillCircle(48, 8, 3);
      // Face
      g.fillStyle(color);
      g.fillRoundedRect(42, 16, 20, 16, 6);
      // Horns
      g.fillStyle(0xFFE082);
      g.fillTriangle(50, 14, 52, -2, 54, 14);
      g.fillTriangle(42, 20, 36, 10, 46, 20);
      g.fillTriangle(56, 20, 60, 10, 52, 20);
      // Eye
      g.fillStyle(0xffffff);
      g.fillCircle(52, 24, 4);
      g.fillStyle(0x000000);
      g.fillCircle(53, 24, 2);
      g.fillStyle(0xffffff);
      g.fillCircle(51, 23, 1);
      // Beak
      g.fillStyle(0xCCAA00);
      g.fillTriangle(56, 26, 64, 28, 56, 30);
      g.fillStyle(color);
      g.fillRoundedRect(10, 40, 8, 10, 2);
      g.fillRoundedRect(30, 40, 8, 10, 2);
    } else if (type === 'ptero') {
      g.fillRoundedRect(25, 14, 22, 16, 6);
      g.fillStyle(light);
      g.fillRoundedRect(28, 18, 16, 8, 3);
      g.fillStyle(color);
      g.fillRoundedRect(42, 10, 20, 14, 5);
      g.fillStyle(0xFF4444);
      g.fillTriangle(50, 10, 56, -2, 60, 10);
      g.fillStyle(0xFFAA00);
      g.fillTriangle(60, 14, 72, 17, 60, 22);
      g.fillStyle(0xffffff);
      g.fillCircle(52, 16, 4);
      g.fillStyle(0x000000);
      g.fillCircle(53, 16, 2);
      g.fillStyle(0xffffff);
      g.fillCircle(51, 15, 1);
      // Wings with membrane detail
      g.fillStyle(color);
      g.fillTriangle(25, 16, -2, 0, 38, 16);
      g.fillTriangle(25, 22, -2, 36, 38, 22);
      g.fillStyle(light);
      g.fillTriangle(28, 17, 5, 4, 36, 17);
      g.fillTriangle(28, 21, 5, 33, 36, 21);
    } else if (type === 'bronto') {
      g.fillStyle(color);
      // Neck
      g.fillRoundedRect(48, 0, 14, 35, 6);
      g.fillStyle(light);
      g.fillRoundedRect(50, 2, 10, 30, 4);
      g.fillStyle(color);
      // Body
      g.fillRoundedRect(5, 27, 54, 24, 10);
      g.fillStyle(light);
      g.fillRoundedRect(10, 34, 44, 12, 6);
      g.fillStyle(color);
      // Head
      g.fillRoundedRect(44, -6, 22, 14, 6);
      g.fillStyle(0xffffff);
      g.fillCircle(58, -1, 4);
      g.fillStyle(0x000000);
      g.fillCircle(59, -1, 2);
      g.fillStyle(0xffffff);
      g.fillCircle(57, -2, 1);
      // Smile
      g.lineStyle(2, dark);
      g.beginPath();
      g.arc(56, 3, 4, 0.3, Math.PI - 0.3, false);
      g.strokePath();
      // Legs
      g.fillStyle(color);
      g.fillRoundedRect(10, 48, 10, 15, 3);
      g.fillRoundedRect(23, 48, 10, 15, 3);
      g.fillRoundedRect(37, 48, 10, 15, 3);
      g.fillRoundedRect(48, 48, 10, 15, 3);
      g.fillStyle(dark);
      g.fillRoundedRect(9, 61, 12, 4, 2);
      g.fillRoundedRect(22, 61, 12, 4, 2);
      g.fillRoundedRect(36, 61, 12, 4, 2);
      g.fillRoundedRect(47, 61, 12, 4, 2);
      // Tail
      g.fillStyle(color);
      g.fillTriangle(5, 30, -3, 26, 5, 42);
      g.fillTriangle(-3, 26, -8, 22, 2, 30);
    }

    g.generateTexture(key, w, h);
  }

  generateButton(key, emoji, color) {
    const g = this.make.graphics({ add: false });
    g.fillStyle(color);
    g.fillRoundedRect(0, 0, 80, 80, 16);
    g.fillStyle(color + 0x222222);
    g.fillRoundedRect(3, 3, 74, 74, 14);
    g.generateTexture(key, 80, 80);
  }

  drawStar(graphics, cx, cy, spikes, outerRadius, innerRadius, strokeOnly = false) {
    let rot = Math.PI / 2 * 3;
    const step = Math.PI / spikes;
    graphics.beginPath();
    graphics.moveTo(cx, cy - outerRadius);
    for (let i = 0; i < spikes; i++) {
      graphics.lineTo(cx + Math.cos(rot) * outerRadius, cy + Math.sin(rot) * outerRadius);
      rot += step;
      graphics.lineTo(cx + Math.cos(rot) * innerRadius, cy + Math.sin(rot) * innerRadius);
      rot += step;
    }
    graphics.lineTo(cx, cy - outerRadius);
    graphics.closePath();
    strokeOnly ? graphics.strokePath() : graphics.fillPath();
  }

  // =============================================
  // HORSE FRAME GENERATOR
  // =============================================
  generateHorseFrame(key, legs) {
    const g = this.make.graphics({ add: false });
    const oy = 22; // offset so ears aren't clipped

    // --- Muscular body ---
    g.fillStyle(0xffffff);
    // Barrel chest (overlapping ellipses for shape)
    g.fillCircle(35, oy + 28, 18);      // main torso
    g.fillCircle(22, oy + 28, 16);      // hindquarters
    g.fillCircle(48, oy + 26, 14);      // chest/shoulder
    g.fillRoundedRect(10, oy + 16, 50, 26, 12);
    // Belly shading
    g.fillStyle(0xF0F0F0);
    g.fillCircle(32, oy + 34, 12);
    g.fillCircle(22, oy + 33, 10);

    // --- Neck (muscular, angled) ---
    g.fillStyle(0xffffff);
    // Thick neck built from circles
    g.fillCircle(56, oy + 16, 10);
    g.fillCircle(60, oy + 10, 9);
    g.fillCircle(63, oy + 4, 8);
    g.fillCircle(65, oy - 1, 7);
    // Neck shading
    g.fillStyle(0xF0F0F0);
    g.fillCircle(54, oy + 14, 6);

    // --- Head (long equine muzzle) ---
    g.fillStyle(0xffffff);
    // Skull/forehead
    g.fillCircle(68, oy - 5, 8);
    // Cheek/jaw
    g.fillCircle(72, oy - 2, 7);
    // Long muzzle (the key horse feature!)
    g.fillRoundedRect(70, oy - 4, 18, 11, 5);
    // Muzzle tip (rounded)
    g.fillCircle(86, oy + 1, 5);
    // Chin/jaw underside
    g.fillCircle(78, oy + 5, 4);
    // Muzzle shading
    g.fillStyle(0xEAEAEA);
    g.fillCircle(84, oy + 2, 4);

    // --- Nostrils ---
    g.fillStyle(0xBBBBBB);
    g.fillCircle(87, oy - 1, 2.5);
    g.fillStyle(0x999999);
    g.fillCircle(87, oy - 1, 1.5);

    // --- Mouth line ---
    g.lineStyle(1.5, 0xCCCCCC);
    g.beginPath();
    g.moveTo(82, oy + 4);
    g.lineTo(87, oy + 3);
    g.strokePath();

    // --- Eye (large, expressive) ---
    g.fillStyle(0x1a0e08);
    g.fillCircle(70, oy - 5, 3.5);
    g.fillStyle(0x3a2818);
    g.fillCircle(70, oy - 5, 2.5);
    g.fillStyle(0xffffff);
    g.fillCircle(69, oy - 6, 1.2);

    // --- Ears (pointed, alert) ---
    g.fillStyle(0xffffff);
    g.fillTriangle(64, oy - 10, 66, oy - 20, 70, oy - 10);
    // Inner ear
    g.fillStyle(0xEEDDDD);
    g.fillTriangle(65, oy - 11, 67, oy - 18, 69, oy - 11);

    // --- Mane (flowing along neck crest) ---
    g.fillStyle(0x2a2a2a);
    // Forelock between ears
    g.fillCircle(65, oy - 12, 4);
    g.fillCircle(63, oy - 8, 3);
    // Along neck
    g.fillRoundedRect(58, oy - 8, 5, 10, 2);
    g.fillRoundedRect(55, oy, 5, 10, 2);
    g.fillRoundedRect(52, oy + 8, 5, 8, 2);
    g.fillStyle(0x3a3a3a);
    g.fillRoundedRect(56, oy - 4, 4, 8, 2);
    g.fillRoundedRect(53, oy + 4, 4, 8, 2);

    // --- Legs ---
    legs.forEach(leg => {
      const rad = (leg.angle || 0) * Math.PI / 180;
      const cx = leg.x + leg.w / 2;
      const cy = leg.y + oy;
      const endX = cx + Math.sin(rad) * leg.h;
      const endY = cy + Math.cos(rad) * leg.h;
      const hw = leg.w / 2;
      const px = Math.cos(rad) * hw;
      const py = -Math.sin(rad) * hw;
      // Upper leg (thicker)
      g.fillStyle(0xffffff);
      const midX = cx + Math.sin(rad) * leg.h * 0.5;
      const midY = cy + Math.cos(rad) * leg.h * 0.5;
      g.fillCircle(cx, cy, hw + 2);
      g.fillTriangle(cx - px * 1.3, cy - py * 1.3, cx + px * 1.3, cy + py * 1.3, midX, midY);
      // Lower leg (thinner)
      g.fillTriangle(midX - px * 0.8, midY - py * 0.8, midX + px * 0.8, midY + py * 0.8, endX, endY);
      g.fillCircle(midX, midY, hw * 0.7); // knee
      // Hoof
      g.fillStyle(0x2a2a2a);
      g.fillCircle(endX, endY, 4.5);
      g.fillRoundedRect(endX - 5, endY - 1, 10, 5, 2);
    });

    // --- Tail (flowing, wispy) ---
    g.fillStyle(0x2a2a2a);
    g.fillCircle(6, oy + 18, 4);
    g.fillTriangle(6, oy + 16, 0, oy + 12, 6, oy + 22);
    g.fillTriangle(2, oy + 14, -4, oy + 22, 6, oy + 20);
    g.fillStyle(0x3a3a3a);
    g.fillTriangle(4, oy + 20, -2, oy + 30, 8, oy + 26);
    g.fillTriangle(2, oy + 24, -4, oy + 34, 6, oy + 30);
    g.fillStyle(0x2a2a2a);
    g.fillTriangle(0, oy + 28, -6, oy + 36, 4, oy + 34);

    g.generateTexture(key, 92, 90);
  }

  // =============================================
  // UNICORN FRAME GENERATOR
  // =============================================
  generateUnicornFrame(key, legs) {
    const g = this.make.graphics({ add: false });
    const oy = 28; // offset for horn clearance

    // --- Graceful body (slightly sleeker than horse) ---
    g.fillStyle(0xffffff);
    g.fillCircle(35, oy + 28, 17);
    g.fillCircle(22, oy + 28, 15);
    g.fillCircle(48, oy + 26, 13);
    g.fillRoundedRect(10, oy + 16, 50, 26, 12);
    // Shimmer/highlight
    g.fillStyle(0xF4F0FF);
    g.fillCircle(32, oy + 24, 10);
    g.fillCircle(45, oy + 22, 8);

    // --- Neck ---
    g.fillStyle(0xffffff);
    g.fillCircle(56, oy + 16, 10);
    g.fillCircle(60, oy + 10, 9);
    g.fillCircle(63, oy + 4, 8);
    g.fillCircle(65, oy - 1, 7);
    g.fillStyle(0xF4F0FF);
    g.fillCircle(54, oy + 14, 6);

    // --- Head (elegant muzzle, finer than horse) ---
    g.fillStyle(0xffffff);
    g.fillCircle(68, oy - 5, 8);
    g.fillCircle(72, oy - 2, 6.5);
    g.fillRoundedRect(70, oy - 4, 17, 10, 5);
    g.fillCircle(85, oy + 1, 4.5);
    g.fillCircle(78, oy + 4, 3.5);
    g.fillStyle(0xF4F0FF);
    g.fillCircle(83, oy + 1, 3);

    // Nostrils
    g.fillStyle(0xCCBBCC);
    g.fillCircle(86, oy - 1, 2);
    g.fillStyle(0xAA99AA);
    g.fillCircle(86, oy - 1, 1.2);

    // Mouth
    g.lineStyle(1.2, 0xCCBBCC);
    g.beginPath();
    g.moveTo(81, oy + 3);
    g.lineTo(86, oy + 2);
    g.strokePath();

    // Eye (larger, more magical)
    g.fillStyle(0x6633AA);
    g.fillCircle(70, oy - 5, 3.5);
    g.fillStyle(0x8844CC);
    g.fillCircle(70, oy - 5, 2.5);
    g.fillStyle(0xffffff);
    g.fillCircle(69, oy - 6, 1.5);
    g.fillCircle(71, oy - 4, 0.8);

    // Ears (slightly more elegant)
    g.fillStyle(0xffffff);
    g.fillTriangle(64, oy - 10, 66, oy - 20, 70, oy - 10);
    g.fillStyle(0xEEDDEE);
    g.fillTriangle(65, oy - 11, 67, oy - 18, 69, oy - 11);

    // --- HORN (spiraling golden) ---
    g.fillStyle(0xFFD700);
    g.fillTriangle(64, oy - 14, 67, oy - 30, 70, oy - 14);
    // Spiral lines
    g.fillStyle(0xFFE44D);
    g.fillTriangle(65, oy - 16, 67, oy - 28, 69, oy - 16);
    g.fillStyle(0xFFF0AA);
    g.fillTriangle(66, oy - 18, 67, oy - 26, 68, oy - 18);
    // Horn sparkles
    g.fillStyle(0xFFFFFF);
    g.fillCircle(67, oy - 26, 2.5);
    g.fillCircle(67, oy - 22, 1.5);
    g.fillCircle(67, oy - 18, 1);

    // --- Mane (rainbow, flowing) ---
    const maneColors = [0xFF69B4, 0xAA44FF, 0x4488FF, 0x44DDAA, 0xFFDD44];
    // Forelock
    g.fillStyle(0xFF69B4);
    g.fillCircle(63, oy - 12, 4);
    g.fillCircle(61, oy - 8, 3.5);
    // Along neck - cascading rainbow
    maneColors.forEach((col, i) => {
      g.fillStyle(col);
      const mx = 58 - i * 2;
      const my = oy - 6 + i * 6;
      g.fillRoundedRect(mx, my, 6, 8, 3);
      // Wispy strands
      g.fillCircle(mx - 1, my + 8, 3);
    });

    // --- Legs ---
    legs.forEach(leg => {
      const rad = (leg.angle || 0) * Math.PI / 180;
      const cx = leg.x + leg.w / 2;
      const cy = leg.y + oy;
      const endX = cx + Math.sin(rad) * leg.h;
      const endY = cy + Math.cos(rad) * leg.h;
      const hw = leg.w / 2;
      const px = Math.cos(rad) * hw;
      const py = -Math.sin(rad) * hw;
      g.fillStyle(0xffffff);
      const midX = cx + Math.sin(rad) * leg.h * 0.5;
      const midY = cy + Math.cos(rad) * leg.h * 0.5;
      g.fillCircle(cx, cy, hw + 2);
      g.fillTriangle(cx - px * 1.3, cy - py * 1.3, cx + px * 1.3, cy + py * 1.3, midX, midY);
      g.fillTriangle(midX - px * 0.8, midY - py * 0.8, midX + px * 0.8, midY + py * 0.8, endX, endY);
      g.fillCircle(midX, midY, hw * 0.7);
      // Golden hooves
      g.fillStyle(0xFFD700);
      g.fillCircle(endX, endY, 4.5);
      g.fillRoundedRect(endX - 5, endY - 1, 10, 5, 2);
      // Hoof sparkle
      g.fillStyle(0xFFF8CC);
      g.fillCircle(endX - 1, endY - 2, 1.5);
    });

    // --- Tail (rainbow, flowing long) ---
    const tailColors = [0xFF69B4, 0xAA44FF, 0x4488FF, 0x44DDAA, 0xFFDD44];
    tailColors.forEach((col, i) => {
      g.fillStyle(col);
      const tx = 4 - i * 1.5;
      const ty = oy + 18 + i * 5;
      g.fillTriangle(tx + 4, ty - 4, tx - 2, ty + 4, tx + 6, ty + 2);
      g.fillCircle(tx, ty + 2, 3);
    });

    g.generateTexture(key, 92, 100);
  }
}
