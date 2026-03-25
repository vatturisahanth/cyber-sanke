import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'motion/react';

const GRID_SIZE = 20;
const CELL_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Check if food is on snake
      if (!snake.some(segment => segment.x === newFood!.x && segment.y === newFood!.y)) {
        break;
      }
    }
    setFood(newFood);
  }, [snake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    generateFood();
  };

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    const newSnake = [...snake];
    const head = { ...newSnake[0] };
    head.x += direction.x;
    head.y += direction.y;

    // Check wall collision
    if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
      setIsGameOver(true);
      return;
    }

    // Check self collision
    if (newSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
      setIsGameOver(true);
      return;
    }

    newSnake.unshift(head);

    // Check food collision
    if (head.x === food.x && head.y === food.y) {
      setScore(s => s + 10);
      generateFood();
    } else {
      newSnake.pop();
    }

    setSnake(newSnake);
  }, [snake, direction, food, isGameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const interval = setInterval(moveSnake, 150);
    return () => clearInterval(interval);
  }, [moveSnake]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines (subtle)
    ctx.strokeStyle = 'rgba(0, 255, 255, 0.05)';
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * CELL_SIZE, 0);
      ctx.lineTo(i * CELL_SIZE, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * CELL_SIZE);
      ctx.lineTo(canvas.width, i * CELL_SIZE);
      ctx.stroke();
    }

    // Draw snake
    ctx.fillStyle = '#00ffff';
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#00ffff';
    snake.forEach((segment, index) => {
      ctx.fillRect(segment.x * CELL_SIZE + 1, segment.y * CELL_SIZE + 1, CELL_SIZE - 2, CELL_SIZE - 2);
      if (index === 0) {
        // Draw eyes
        ctx.fillStyle = '#000';
        ctx.fillRect(segment.x * CELL_SIZE + 4, segment.y * CELL_SIZE + 4, 3, 3);
        ctx.fillRect(segment.x * CELL_SIZE + 13, segment.y * CELL_SIZE + 4, 3, 3);
        ctx.fillStyle = '#00ffff';
      }
    });

    // Draw food
    ctx.fillStyle = '#ff00ff';
    ctx.shadowColor = '#ff00ff';
    ctx.fillRect(food.x * CELL_SIZE + 2, food.y * CELL_SIZE + 2, CELL_SIZE - 4, CELL_SIZE - 4);

    // Reset shadow
    ctx.shadowBlur = 0;
  }, [snake, food]);

  return (
    <div className="flex flex-col items-center gap-6 p-8 jarring-border bg-black/90 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="scanline" />
      </div>
      
      <div className="flex justify-between items-end w-full mb-6 border-b-4 border-neon-cyan pb-4">
        <motion.div 
          className="text-neon-cyan text-6xl font-black tracking-[0.1em] leading-none glitch-text"
          data-text={score.toString().padStart(4, '0')}
        >
          {score.toString().padStart(4, '0')}
          <div className="text-[10px] tracking-[0.2em] opacity-50 mt-2 font-mono">DATA_HARVESTED</div>
        </motion.div>
        <div className="text-neon-magenta font-black flex flex-col items-end">
          <span className="text-[10px] tracking-widest opacity-50 mb-1">PROCESS_STATE</span>
          <span className="glitch-text text-sm" data-text={isPaused ? 'HALTED' : 'EXECUTING'}>
            {isPaused ? 'HALTED' : 'EXECUTING'}
          </span>
        </div>
      </div>

      <div className="relative border-4 border-neon-cyan p-1 bg-black shadow-[0_0_20px_rgba(0,255,255,0.3)]">
        <canvas
          ref={canvasRef}
          width={GRID_SIZE * CELL_SIZE}
          height={GRID_SIZE * CELL_SIZE}
          className="block"
        />
        
        {isGameOver && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-neon-magenta/90 mix-blend-difference"
          >
            <h2 className="text-black text-5xl font-black glitch-text mb-8" data-text="FATAL_ERROR">FATAL_ERROR</h2>
            <button
              onClick={resetGame}
              className="px-10 py-4 bg-black text-neon-magenta border-4 border-black hover:bg-neon-magenta hover:text-black transition-all font-black tracking-widest text-xl"
            >
              REBOOT_SYSTEM
            </button>
          </motion.div>
        )}

        {isPaused && !isGameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-md">
            <button
              onClick={() => setIsPaused(false)}
              className="px-12 py-5 jarring-border bg-black text-neon-cyan hover:bg-neon-cyan hover:text-black transition-all font-black tracking-widest text-2xl glitch-text"
              data-text="INIT_PROCESS"
            >
              INIT_PROCESS
            </button>
            <p className="mt-6 text-[10px] opacity-70 font-mono tracking-widest">VECTOR_INPUT_REQUIRED</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4 mt-6">
        <div />
        <button onClick={() => direction.y === 0 && setDirection({ x: 0, y: -1 })} className="w-16 h-16 jarring-border bg-black text-xs hover:bg-neon-cyan hover:text-black font-black">^</button>
        <div />
        <button onClick={() => direction.x === 0 && setDirection({ x: -1, y: 0 })} className="w-16 h-16 jarring-border bg-black text-xs hover:bg-neon-cyan hover:text-black font-black">{"<"}</button>
        <button onClick={() => direction.y === 0 && setDirection({ x: 0, y: 1 })} className="w-16 h-16 jarring-border bg-black text-xs hover:bg-neon-cyan hover:text-black font-black">v</button>
        <button onClick={() => direction.x === 0 && setDirection({ x: 1, y: 0 })} className="w-16 h-16 jarring-border bg-black text-xs hover:bg-neon-cyan hover:text-black font-black">{">"}</button>
      </div>
    </div>
  );
};
