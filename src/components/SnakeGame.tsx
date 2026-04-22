/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RotateCcw, Play } from 'lucide-react';
import { GRID_SIZE, INITIAL_SNAKE, INITIAL_DIRECTION } from '../constants';

type Point = { x: number; y: number };

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [nextDirection, setNextDirection] = useState<Point>(INITIAL_DIRECTION);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameState, setGameState] = useState<'IDLE' | 'PLAYING' | 'OVER'>('IDLE');
  const [speed, setSpeed] = useState(150);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setNextDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameState('PLAYING');
    setFood(generateFood(INITIAL_SNAKE));
    setSpeed(150);
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction.y === 0) setNextDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': if (direction.y === 0) setNextDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': if (direction.x === 0) setNextDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': if (direction.x === 0) setNextDirection({ x: 1, y: 0 }); break;
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction]);

  useEffect(() => {
    if (gameState !== 'PLAYING') return;

    const gameLoop = setInterval(() => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: (head.x + nextDirection.x + GRID_SIZE) % GRID_SIZE,
          y: (head.y + nextDirection.y + GRID_SIZE) % GRID_SIZE,
        };

        // Collision with self
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameState('OVER');
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];
        setDirection(nextDirection);

        // Found food
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
          setSpeed(prev => Math.max(80, prev - 2));
          return newSnake;
        }

        newSnake.pop();
        return newSnake;
      });
    }, speed);

    return () => clearInterval(gameLoop);
  }, [gameState, food, nextDirection, generateFood, speed]);

  useEffect(() => {
    if (score > highScore) setHighScore(score);
  }, [score, highScore]);

  // Canvas Drawing
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width / GRID_SIZE;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines
    ctx.strokeStyle = 'rgba(0, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(i * size, 0);
        ctx.lineTo(i * size, canvas.height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * size);
        ctx.lineTo(canvas.width, i * size);
        ctx.stroke();
    }

    // Draw food
    ctx.fillStyle = '#ff00ff';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff00ff';
    ctx.beginPath();
    ctx.roundRect(food.x * size + 2, food.y * size + 2, size - 4, size - 4, 4);
    ctx.fill();

    // Draw snake
    snake.forEach((segment, i) => {
      ctx.fillStyle = i === 0 ? '#00ffff' : '#bc13fe';
      ctx.shadowBlur = i === 0 ? 20 : 10;
      ctx.shadowColor = i === 0 ? '#00ffff' : '#bc13fe';
      
      const padding = i === 0 ? 1 : 2;
      ctx.beginPath();
      ctx.roundRect(
        segment.x * size + padding, 
        segment.y * size + padding, 
        size - padding * 2, 
        size - padding * 2, 
        i === 0 ? 6 : 4
      );
      ctx.fill();
    });

  }, [snake, food]);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex w-full justify-between items-end px-2">
        <div className="flex flex-col">
          <span className="text-[10px] text-neon-cyan/60 uppercase font-mono tracking-tighter">Current Score</span>
          <span className="text-4xl font-display font-bold neon-text-cyan">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] text-neon-pink/60 uppercase font-mono tracking-tighter">High Score</span>
          <div className="flex items-center gap-2">
            <Trophy size={16} className="text-neon-pink" />
            <span className="text-2xl font-display font-bold neon-text-pink">{highScore.toString().padStart(4, '0')}</span>
          </div>
        </div>
      </div>

      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink rounded-lg blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="relative bg-black/40 backdrop-blur-sm rounded-lg border border-white/20 touch-none shadow-2xl"
          style={{ imageRendering: 'pixelated' }}
        />

        <AnimatePresence>
          {gameState !== 'PLAYING' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-md rounded-lg z-10"
            >
              <motion.div
                initial={{ scale: 0.8, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                className="text-center p-8"
              >
                <h2 className="text-4xl font-display font-bold mb-2 text-white neon-text-cyan">
                  {gameState === 'IDLE' ? 'NEON SNAKE' : 'GAME OVER'}
                </h2>
                <p className="text-gray-400 font-mono text-sm mb-8 uppercase tracking-widest">
                   Synchronizing Neural Link...
                </p>
                
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 20px #00ffff" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={resetGame}
                  className="px-8 py-3 bg-transparent border-2 border-neon-cyan text-neon-cyan font-display font-bold rounded-full flex items-center gap-3 transition-all"
                >
                  {gameState === 'IDLE' ? <Play size={20} fill="currentColor" /> : <RotateCcw size={20} />}
                  {gameState === 'IDLE' ? 'INITIALIZE' : 'REBOOT'}
                </motion.button>
              </motion.div>
              
              <div className="absolute bottom-6 flex gap-4 text-gray-500 font-mono text-[10px]">
                <span>WASD / ARROWS TO MOVE</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-3 gap-8 w-full px-4 text-center border-t border-white/5 pt-6">
        <div>
           <p className="text-[10px] text-gray-600 uppercase font-mono">Difficulty</p>
           <p className="text-sm font-display text-gray-400">HARDWARE</p>
        </div>
        <div>
           <p className="text-[10px] text-gray-600 uppercase font-mono">Frame Rate</p>
           <p className="text-sm font-display text-gray-400">60 FPS</p>
        </div>
        <div>
           <p className="text-[10px] text-gray-600 uppercase font-mono">Sync Mode</p>
           <p className="text-sm font-display text-gray-400">ACTIVE</p>
        </div>
      </div>
    </div>
  );
}
