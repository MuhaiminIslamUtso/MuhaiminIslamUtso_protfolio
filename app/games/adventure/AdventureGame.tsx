"use client";

import { useEffect, useRef, useState } from "react";
import { GameStorage } from "@/app/lib/storage";
import { Play, Pause, RotateCcw, ArrowLeft, ArrowRight, Heart, Trophy } from "lucide-react";

export default function AdventureGame() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<Phaser.Game | null>(null);

  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [level, setLevel] = useState(1);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isVictory, setIsVictory] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const virtualControlsRef = useRef({
    left: false,
    right: false,
    jump: false,
  });

  useEffect(() => {
    let isMounted = true;

    const initPhaser = async () => {
      if (typeof window === "undefined" || !containerRef.current) return;

      const Phaser = (await import("phaser")).default;

      if (gameRef.current) {
        gameRef.current.destroy(true);
        gameRef.current = null;
      }

      const WIDTH = 640;
      const HEIGHT = 360;

      class MainScene extends Phaser.Scene {
        private player!: Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
        private platforms!: Phaser.Physics.Arcade.StaticGroup;
        private collectibles!: Phaser.Physics.Arcade.Group;
        private obstacles!: Phaser.Physics.Arcade.StaticGroup;
        private goal!: Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
        private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
        private currentLvl: number = 1;

        constructor() {
          super("MainScene");
        }

        init(data: { level?: number }) {
          this.currentLvl = data.level || 1;
        }

        preload() {
          const g = this.add.graphics();

          // Player (#F0EED9 body with #091722 visor)
          g.fillStyle(0xf0eed9, 1);
          g.fillRoundedRect(0, 0, 24, 30, 4);
          g.fillStyle(0x091722, 1);
          g.fillCircle(12, 10, 6);
          g.fillStyle(0xaab7a6, 1);
          g.fillRect(8, 8, 8, 3);
          g.generateTexture("player", 24, 30);
          g.clear();

          // Platform (#142A38 base + #F0EED9 top rim)
          g.fillStyle(0x142a38, 1);
          g.fillRect(0, 0, 32, 16);
          g.fillStyle(0xf0eed9, 1);
          g.fillRect(0, 0, 32, 3);
          g.generateTexture("platform", 32, 16);
          g.clear();

          // Collectible (Warm cream crystal)
          g.fillStyle(0xf0eed9, 1);
          g.fillCircle(8, 8, 6);
          g.fillStyle(0xaab7a6, 1);
          g.fillCircle(6, 6, 2);
          g.generateTexture("crystal", 16, 16);
          g.clear();

          // Obstacle (Spike hazard)
          g.fillStyle(0xef4444, 1);
          g.fillTriangle(0, 16, 8, 0, 16, 16);
          g.generateTexture("spike", 16, 16);
          g.clear();

          // Goal (Terminal portal in #F0EED9 / #AAB7A6)
          g.fillStyle(0xaab7a6, 0.35);
          g.fillCircle(16, 20, 16);
          g.fillStyle(0xf0eed9, 1);
          g.fillRoundedRect(6, 4, 20, 32, 4);
          g.fillStyle(0x091722, 1);
          g.fillRect(10, 10, 12, 10);
          g.generateTexture("portal", 32, 40);
          g.destroy();
        }

        create() {
          const levelBgs: Record<number, number> = {
            1: 0x091722,
            2: 0x0d1d2a,
            3: 0x102330,
          };

          this.cameras.main.setBackgroundColor(levelBgs[this.currentLvl] || 0x091722);

          this.physics.world.setBounds(0, 0, 1200, HEIGHT);
          this.cameras.main.setBounds(0, 0, 1200, HEIGHT);

          this.platforms = this.physics.add.staticGroup();

          for (let x = 0; x < 1200; x += 32) {
            if (this.currentLvl === 2 && x > 400 && x < 500) continue;
            if (this.currentLvl === 3 && ((x > 320 && x < 420) || (x > 700 && x < 800))) continue;

            this.platforms.create(x + 16, HEIGHT - 8, "platform");
          }

          if (this.currentLvl === 1) {
            [
              [200, 270],
              [350, 220],
              [500, 260],
              [680, 200],
              [850, 240],
              [980, 190],
            ].forEach(([px, py]) => {
              this.platforms.create(px, py, "platform").setScale(2, 1).refreshBody();
            });
          } else if (this.currentLvl === 2) {
            [
              [160, 270],
              [280, 210],
              [440, 170],
              [460, 280],
              [620, 230],
              [780, 180],
              [920, 220],
              [1050, 160],
            ].forEach(([px, py]) => {
              this.platforms.create(px, py, "platform").setScale(2, 1).refreshBody();
            });
          } else {
            [
              [180, 280],
              [300, 220],
              [370, 160],
              [520, 210],
              [650, 270],
              [750, 200],
              [880, 160],
              [1020, 210],
            ].forEach(([px, py]) => {
              this.platforms.create(px, py, "platform").setScale(1.8, 1).refreshBody();
            });
          }

          this.obstacles = this.physics.add.staticGroup();
          if (this.currentLvl >= 2) {
            this.obstacles.create(300, HEIGHT - 16, "spike");
            this.obstacles.create(600, HEIGHT - 16, "spike");
          }
          if (this.currentLvl === 3) {
            this.obstacles.create(550, HEIGHT - 16, "spike");
            this.obstacles.create(850, HEIGHT - 16, "spike");
          }

          this.collectibles = this.physics.add.group();
          const itemXs = [150, 250, 350, 480, 600, 720, 850, 950, 1050];
          itemXs.forEach((ix) => {
            const item = this.collectibles.create(ix, 100, "crystal");
            item.setBounceY(Phaser.Math.FloatBetween(0.2, 0.4));
            item.setCollideWorldBounds(true);
          });

          this.player = this.physics.add.sprite(50, HEIGHT - 60, "player");
          this.player.setCollideWorldBounds(true);
          this.player.setBounce(0.05);

          this.goal = this.physics.add.sprite(1140, HEIGHT - 60, "portal");
          this.goal.body.setAllowGravity(false);

          this.physics.add.collider(this.player, this.platforms);
          this.physics.add.collider(this.collectibles, this.platforms);
          this.physics.add.collider(this.goal, this.platforms);

          this.physics.add.overlap(
            this.player,
            this.collectibles,
            (_p, c) => {
              const item = c as Phaser.Physics.Arcade.Sprite;
              item.disableBody(true, true);
              if (isMounted) {
                setScore((s) => s + 25);
              }
            },
            undefined,
            this
          );

          this.physics.add.overlap(
            this.player,
            this.obstacles,
            () => {
              this.handlePlayerDeath();
            },
            undefined,
            this
          );

          this.physics.add.overlap(
            this.player,
            this.goal,
            () => {
              this.handleLevelComplete();
            },
            undefined,
            this
          );

          this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
          this.cursors = this.input.keyboard!.createCursorKeys();
        }

        update() {
          if (!this.player || !this.player.body) return;

          if (this.player.y > HEIGHT - 15) {
            this.handlePlayerDeath();
            return;
          }

          const onGround = this.player.body.touching.down;
          const moveLeft = this.cursors.left.isDown || virtualControlsRef.current.left;
          const moveRight = this.cursors.right.isDown || virtualControlsRef.current.right;
          const doJump =
            this.cursors.up.isDown ||
            this.cursors.space.isDown ||
            virtualControlsRef.current.jump;

          if (moveLeft) {
            this.player.setVelocityX(-160);
          } else if (moveRight) {
            this.player.setVelocityX(160);
          } else {
            this.player.setVelocityX(0);
          }

          if (doJump && onGround) {
            this.player.setVelocityY(-330);
          }
        }

        handlePlayerDeath() {
          if (!isMounted) return;

          setLives((l) => {
            const nextLives = l - 1;
            if (nextLives <= 0) {
              setIsGameOver(true);
              this.scene.pause();
            } else {
              this.player.setPosition(50, HEIGHT - 60);
              this.player.setVelocity(0, 0);
            }
            return nextLives;
          });
        }

        handleLevelComplete() {
          if (!isMounted) return;

          if (this.currentLvl < 3) {
            const nextLvl = this.currentLvl + 1;
            setLevel(nextLvl);
            GameStorage.setPlatformerProgress(nextLvl);
            this.scene.restart({ level: nextLvl });
          } else {
            setIsVictory(true);
            this.scene.pause();
          }
        }
      }

      const config: Phaser.Types.Core.GameConfig = {
        type: Phaser.AUTO,
        parent: containerRef.current,
        width: WIDTH,
        height: HEIGHT,
        backgroundColor: "#091722",
        physics: {
          default: "arcade",
          arcade: {
            gravity: { y: 650, x: 0 },
            debug: false,
          },
        },
        scene: MainScene,
        scale: {
          mode: Phaser.Scale.FIT,
          autoCenter: Phaser.Scale.CENTER_BOTH,
        },
      };

      gameRef.current = new Phaser.Game(config);
    };

    initPhaser();

    return () => {
      isMounted = false;
      if (gameRef.current) {
        gameRef.current.destroy(true);
        gameRef.current = null;
      }
    };
  }, []);

  const handleRestart = () => {
    setScore(0);
    setLives(3);
    setLevel(1);
    setIsGameOver(false);
    setIsVictory(false);
    setIsPaused(false);

    if (gameRef.current) {
      const scene = gameRef.current.scene.getScene("MainScene");
      if (scene) {
        scene.scene.restart({ level: 1 });
        scene.scene.resume();
      }
    }
  };

  const togglePause = () => {
    if (!gameRef.current) return;
    const scene = gameRef.current.scene.getScene("MainScene");
    if (!scene) return;

    if (isPaused) {
      scene.scene.resume();
      setIsPaused(false);
    } else {
      scene.scene.pause();
      setIsPaused(true);
    }
  };

  return (
    <div className="flex flex-col items-center max-w-3xl mx-auto w-full bg-[#142A38] border border-[#AAB7A6]/20 rounded-2xl p-4 sm:p-6">
      <div className="w-full flex flex-wrap items-center justify-between gap-4 mb-4">
        <div>
          <h3 className="text-xl font-bold text-[#F0EED9]">Platform Adventure</h3>
          <p className="text-xs text-[#AAB7A6] font-mono">
            Level {level}:{" "}
            {level === 1
              ? "Beginner Village"
              : level === 2
              ? "Skill Forest"
              : "Project City"}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 bg-[#102330] border border-[#AAB7A6]/20 px-3 py-1.5 rounded-lg">
            <Heart size={16} className="text-red-400 fill-red-400" />
            <span className="text-sm font-bold text-[#F0EED9] font-mono">{lives}</span>
          </div>
          <div className="bg-[#102330] border border-[#AAB7A6]/20 px-3 py-1.5 rounded-lg flex items-center gap-2">
            <Trophy size={16} className="text-[#AAB7A6]" />
            <span className="text-sm font-bold text-[#F0EED9] font-mono">{score}</span>
          </div>
        </div>
      </div>

      <div className="relative w-full min-h-[220px] sm:min-h-0 aspect-[16/9] max-w-[640px] bg-[#091722] border border-[#AAB7A6]/25 rounded-xl overflow-hidden shadow-inner flex items-center justify-center">
        <div ref={containerRef} className="w-full h-full phaser-container" />

        {isGameOver && (
          <div className="absolute inset-0 bg-[#091722]/90 flex flex-col items-center justify-center p-4 sm:p-6 text-center backdrop-blur-xs">
            <h4 className="text-xl sm:text-2xl font-bold text-red-400 mb-1.5">Game Over!</h4>
            <p className="text-xs sm:text-sm text-[#F0EED9] mb-1">Score: {score}</p>
            <p className="text-xs text-[#AAB7A6] mb-4 sm:mb-6">
              You lost all your lives. Try again to reach Project City!
            </p>
            <button
              onClick={handleRestart}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#F0EED9] text-[#091722] rounded-xl hover:bg-[#AAB7A6] active:bg-[#AAB7A6] transition-colors font-semibold text-xs sm:text-sm"
            >
              <RotateCcw size={16} />
              Try Again
            </button>
          </div>
        )}

        {isVictory && (
          <div className="absolute inset-0 bg-[#091722]/90 flex flex-col items-center justify-center p-4 sm:p-6 text-center backdrop-blur-xs">
            <h4 className="text-xl sm:text-3xl font-bold text-[#F0EED9] mb-1.5">Victory! 🏆</h4>
            <p className="text-xs sm:text-base text-[#F0EED9] mb-1">
              You completed all 3 levels with {score} points!
            </p>
            <p className="text-xs text-[#AAB7A6] mb-4 sm:mb-6">
              Welcome to Project City — portfolio unlocked!
            </p>
            <button
              onClick={handleRestart}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 bg-[#F0EED9] text-[#091722] rounded-xl hover:bg-[#AAB7A6] active:bg-[#AAB7A6] transition-colors font-semibold text-xs sm:text-sm"
            >
              <RotateCcw size={16} />
              Play Again
            </button>
          </div>
        )}

        {isPaused && !isGameOver && !isVictory && (
          <div className="absolute inset-0 bg-[#091722]/85 flex flex-col items-center justify-center p-4 sm:p-6 text-center backdrop-blur-xs">
            <h4 className="text-lg sm:text-xl font-bold text-[#F0EED9] mb-4">Game Paused</h4>
            <button
              onClick={togglePause}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#F0EED9] text-[#091722] rounded-xl hover:bg-[#AAB7A6] active:bg-[#AAB7A6] transition-colors font-semibold text-xs sm:text-sm"
            >
              <Play size={16} />
              Resume
            </button>
          </div>
        )}
      </div>

      <div className="w-full mt-4 space-y-4">
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={togglePause}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 bg-[#102330] border border-[#AAB7A6]/20 text-[#AAB7A6] hover:text-[#F0EED9] active:text-[#F0EED9] rounded-xl text-xs font-mono transition-colors"
          >
            {isPaused ? <Play size={12} /> : <Pause size={12} />}
            {isPaused ? "Resume" : "Pause"}
          </button>
          <button
            onClick={handleRestart}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 bg-[#102330] border border-[#AAB7A6]/20 text-[#AAB7A6] hover:text-[#F0EED9] active:text-[#F0EED9] rounded-xl text-xs font-mono transition-colors"
          >
            <RotateCcw size={12} />
            Restart
          </button>
        </div>

        <p className="hidden lg:block text-center text-xs font-mono text-[#AAB7A6]">
          Controls: <span className="text-[#F0EED9]">Left / Right Arrows</span> to move,{" "}
          <span className="text-[#F0EED9]">Space or Up</span> to jump.
        </p>

        <div className="block lg:hidden pt-2">
          <div className="flex items-center justify-between max-w-xs mx-auto">
            <div className="flex gap-2">
              <button
                onPointerDown={(e) => {
                  e.preventDefault();
                  virtualControlsRef.current.left = true;
                }}
                onPointerUp={() => (virtualControlsRef.current.left = false)}
                onPointerCancel={() => (virtualControlsRef.current.left = false)}
                onPointerLeave={() => (virtualControlsRef.current.left = false)}
                aria-label="Move Left"
                className="w-12 h-12 bg-[#102330] active:bg-[#F0EED9] active:text-[#091722] border border-[#AAB7A6]/20 rounded-xl flex items-center justify-center text-[#F0EED9] touch-none select-none"
              >
                <ArrowLeft size={20} />
              </button>
              <button
                onPointerDown={(e) => {
                  e.preventDefault();
                  virtualControlsRef.current.right = true;
                }}
                onPointerUp={() => (virtualControlsRef.current.right = false)}
                onPointerCancel={() => (virtualControlsRef.current.right = false)}
                onPointerLeave={() => (virtualControlsRef.current.right = false)}
                aria-label="Move Right"
                className="w-12 h-12 bg-[#102330] active:bg-[#F0EED9] active:text-[#091722] border border-[#AAB7A6]/20 rounded-xl flex items-center justify-center text-[#F0EED9] touch-none select-none"
              >
                <ArrowRight size={20} />
              </button>
            </div>

            <button
              onPointerDown={(e) => {
                e.preventDefault();
                virtualControlsRef.current.jump = true;
              }}
              onPointerUp={() => (virtualControlsRef.current.jump = false)}
              onPointerCancel={() => (virtualControlsRef.current.jump = false)}
              onPointerLeave={() => (virtualControlsRef.current.jump = false)}
              aria-label="Jump"
              className="w-16 h-12 bg-[#102330] active:bg-[#F0EED9] active:text-[#091722] border border-[#AAB7A6]/35 rounded-xl flex items-center justify-center text-[#F0EED9] font-bold text-xs font-mono touch-none select-none"
            >
              JUMP
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
