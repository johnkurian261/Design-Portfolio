'use client';

import { useEffect, useRef, useState } from 'react';
import { Gamepad2, Play, RotateCcw, Trophy, X } from 'lucide-react';

export function DinoGameWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const gameStateRef = useRef({
    dinoY: 150,
    dinoVelocityY: 0,
    isJumping: false,
    gravity: 0.6,
    jumpStrength: -11,
    groundY: 150,
    obstacles: [] as { x: number; width: number; height: number }[],
    obstacleSpeed: 4.5,
    frameCount: 0,
    score: 0,
    highScore: 0,
    isRunning: false,
  });

  // Load high score from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('jk_dino_highscore');
    if (saved) {
      const parsed = parseInt(saved, 10);
      setHighScore(parsed);
      gameStateRef.current.highScore = parsed;
    }
  }, []);

  const startGame = () => {
    const state = gameStateRef.current;
    state.dinoY = state.groundY;
    state.dinoVelocityY = 0;
    state.isJumping = false;
    state.obstacles = [];
    state.obstacleSpeed = 4.5;
    state.frameCount = 0;
    state.score = 0;
    state.isRunning = true;

    setScore(0);
    setGameOver(false);
    setIsPlaying(true);
  };

  const jump = () => {
    const state = gameStateRef.current;
    if (!state.isRunning) {
      startGame();
      return;
    }
    if (!state.isJumping && state.dinoY >= state.groundY) {
      state.dinoVelocityY = state.jumpStrength;
      state.isJumping = true;
    }
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        if (isOpen) {
          e.preventDefault();
          jump();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Canvas Game Loop
  useEffect(() => {
    if (!isOpen) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const render = () => {
      const state = gameStateRef.current;
      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);

      // Background fill
      ctx.fillStyle = '#151518';
      ctx.fillRect(0, 0, width, height);

      // Ground Line
      ctx.strokeStyle = 'rgba(255,255,255,0.15)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, height - 30);
      ctx.lineTo(width, height - 30);
      ctx.stroke();

      // Ground ticks
      if (state.isRunning) {
        ctx.fillStyle = '#9E9EA8';
        for (let i = 0; i < width; i += 30) {
          const dotX = (i - (state.frameCount * state.obstacleSpeed) % 30 + width) % width;
          ctx.fillRect(dotX, height - 25, 4, 2);
        }
      }

      if (state.isRunning) {
        state.frameCount++;

        // Dino Physics
        state.dinoY += state.dinoVelocityY;
        state.dinoVelocityY += state.gravity;

        if (state.dinoY >= state.groundY) {
          state.dinoY = state.groundY;
          state.dinoVelocityY = 0;
          state.isJumping = false;
        }

        // Spawn Obstacles
        if (state.frameCount % 90 === 0) {
          const minH = 20;
          const maxH = 35;
          const obstacleHeight = Math.floor(Math.random() * (maxH - minH + 1)) + minH;
          state.obstacles.push({
            x: width + 20,
            width: 14,
            height: obstacleHeight,
          });
        }

        if (state.frameCount % 300 === 0) {
          state.obstacleSpeed += 0.4;
        }

        state.score += 1;
        setScore(Math.floor(state.score / 5));

        // Collision Check
        const dinoX = 40;
        const dinoW = 20;
        const dinoH = 25;
        const dinoActualY = state.dinoY - dinoH;

        for (let i = state.obstacles.length - 1; i >= 0; i--) {
          const obs = state.obstacles[i];
          obs.x -= state.obstacleSpeed;

          const obsY = height - 30 - obs.height;

          if (
            dinoX < obs.x + obs.width &&
            dinoX + dinoW > obs.x &&
            dinoActualY < obsY + obs.height &&
            dinoActualY + dinoH > obsY
          ) {
            state.isRunning = false;
            setIsPlaying(false);
            setGameOver(true);

            const finalScore = Math.floor(state.score / 5);
            if (finalScore > state.highScore) {
              state.highScore = finalScore;
              setHighScore(finalScore);
              localStorage.setItem('jk_dino_highscore', finalScore.toString());
            }
          }

          if (obs.x + obs.width < 0) {
            state.obstacles.splice(i, 1);
          }
        }
      }

      // Draw Dino (Antique Gold)
      const dinoX = 40;
      const dinoH = 25;
      const dinoYPos = state.dinoY - dinoH;

      ctx.fillStyle = '#D4AF37';
      ctx.fillRect(dinoX + 6, dinoYPos, 14, 10);
      ctx.fillRect(dinoX, dinoYPos + 8, 16, 12);
      ctx.fillStyle = '#0E0E10';
      ctx.fillRect(dinoX + 14, dinoYPos + 2, 3, 3);

      ctx.fillStyle = '#D4AF37';
      if (state.isJumping) {
        ctx.fillRect(dinoX + 3, dinoYPos + 20, 4, 6);
        ctx.fillRect(dinoX + 11, dinoYPos + 20, 4, 6);
      } else {
        const legOffset = Math.floor(state.frameCount / 6) % 2 === 0 ? 0 : 4;
        ctx.fillRect(dinoX + 3, dinoYPos + 20, 4, 6 - legOffset);
        ctx.fillRect(dinoX + 11, dinoYPos + 20, 4, 6 - (4 - legOffset));
      }

      // Draw Obstacles (Vermilion Red)
      ctx.fillStyle = '#E54B3C';
      for (const obs of state.obstacles) {
        const obsY = height - 30 - obs.height;
        ctx.fillRect(obs.x, obsY, obs.width, obs.height);
        ctx.fillRect(obs.x - 3, obsY + 6, 3, 4);
        ctx.fillRect(obs.x + obs.width, obsY + 12, 3, 4);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationFrameId);
  }, [isOpen]);

  return (
    <div className="fixed bottom-6 left-6 z-40 font-mono-editorial">
      {/* Mini Game Floating Launcher Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 px-4 py-3 rounded-md editorial-card text-[var(--text-noir)] text-xs font-bold shadow-md hover:scale-105 transition-transform"
        title="Play Editorial Arcade Mini-Game"
      >
        <Gamepad2 className="w-4 h-4 text-[var(--accent-primary)]" />
        <span>Monograph Dino Arcade</span>
      </button>

      {/* Arcade Game Window */}
      {isOpen && (
        <div className="absolute bottom-16 left-0 w-80 sm:w-96 editorial-card p-5 bg-[var(--card-editorial)] border border-[var(--border-editorial)] shadow-2xl space-y-4 animate-fadeIn">
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-[var(--border-editorial)]">
            <div className="flex items-center gap-2 text-xs text-[var(--accent-primary)] font-bold">
              <Gamepad2 className="w-4 h-4" />
              <span>EDITORIAL DINO RUNNER</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-xs text-[var(--text-faint-editorial)] hover:text-[var(--text-noir)]"
            >
              [ ✕ ]
            </button>
          </div>

          {/* Score & Controls Bar */}
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-3">
              <span className="text-[var(--text-noir)] font-bold">
                SCORE: <span className="text-[var(--accent-primary)]">{score}</span>
              </span>
              <span className="text-[var(--text-faint-editorial)] text-[10px] flex items-center gap-1">
                <Trophy className="w-3 h-3 text-[#D4AF37]" /> {highScore}
              </span>
            </div>
            <span className="text-[10px] text-[var(--text-faint-editorial)]">PRESS SPACE TO JUMP</span>
          </div>

          {/* Canvas */}
          <div
            onClick={jump}
            className="relative rounded-lg overflow-hidden border border-[var(--border-editorial)] cursor-pointer select-none"
          >
            <canvas
              ref={canvasRef}
              width={340}
              height={190}
              className="w-full h-auto block"
            />

            {!isPlaying && !gameOver && (
              <div className="absolute inset-0 bg-black/75 backdrop-blur-[2px] flex flex-col items-center justify-center p-4 text-center space-y-2">
                <span className="font-serif-editorial font-bold text-lg text-white">
                  EDITORIAL DINO RUNNER
                </span>
                <p className="text-xs font-mono-editorial text-gray-300">
                  Click or press <span className="text-[#D4AF37] font-bold">SPACE</span> to jump!
                </p>
                <button
                  onClick={startGame}
                  className="mt-2 flex items-center gap-2 px-5 py-2 rounded-md bg-[#D4AF37] text-black font-mono-editorial font-bold text-xs hover:opacity-90 transition-all"
                >
                  <Play className="w-3.5 h-3.5 fill-black" />
                  <span>Start Game</span>
                </button>
              </div>
            )}

            {gameOver && (
              <div className="absolute inset-0 bg-black/80 backdrop-blur-[2px] flex flex-col items-center justify-center p-4 text-center space-y-2">
                <span className="font-serif-editorial font-bold text-xl text-[#E54B3C]">
                  GAME OVER
                </span>
                <span className="text-xs font-mono-editorial text-gray-300">
                  Final Score: <span className="text-[#D4AF37] font-bold">{score}</span>
                </span>
                <button
                  onClick={startGame}
                  className="mt-2 flex items-center gap-2 px-5 py-2 rounded-md bg-[#D4AF37] text-black font-mono-editorial font-bold text-xs hover:opacity-90 transition-all shadow-lg"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Play Again</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
