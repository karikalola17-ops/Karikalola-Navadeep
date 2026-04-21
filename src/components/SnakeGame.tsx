/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RotateCcw, Play, Pause } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);
  const directionRef = useRef(INITIAL_DIRECTION);

  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = snake.some(segment => segment.x === newFood!.x && segment.y === newFood!.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, [snake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setFood(generateFood());
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setIsGameOver(false);
    setScore(0);
    setIsPaused(true);
  };

  const moveSnake = useCallback(() => {
    if (isPaused || isGameOver) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + directionRef.current.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + directionRef.current.y + GRID_SIZE) % GRID_SIZE,
      };

      // Check collision with self
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check collision with food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood());
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [isPaused, isGameOver, food, generateFood, score, highScore]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (directionRef.current.y === 0) directionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
          if (directionRef.current.y === 0) directionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
          if (directionRef.current.x === 0) directionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
          if (directionRef.current.x === 0) directionRef.current = { x: 1, y: 0 };
          break;
        case ' ':
          setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    gameLoopRef.current = setInterval(moveSnake, 150);
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake]);

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-md">
      <div className="flex justify-between w-full px-4 font-mono">
        <div className="flex flex-col items-start">
          <span className="text-[10px] uppercase tracking-wider text-cyan-500/60 font-bold">Current Score</span>
          <span className="text-2xl text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] font-black">
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-wider text-magenta-500/60 font-bold">Record</span>
          <span className="text-2xl text-magenta-400 drop-shadow-[0_0_8px_rgba(217,70,239,0.8)] font-black">
            {highScore.toString().padStart(4, '0')}
          </span>
        </div>
      </div>

      <div className="relative p-1 bg-gradient-to-br from-cyan-500 via-magenta-500 to-lime-500 rounded-lg shadow-[0_0_30px_rgba(0,255,255,0.2)]">
        <div className="bg-slate-950 rounded-md overflow-hidden" 
             style={{ 
               width: '320px', 
               height: '320px', 
               display: 'grid', 
               gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
               gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
             }}>
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isSnake = snake.some(s => s.x === x && s.y === y);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isFood = food.x === x && food.y === y;

            return (
              <div 
                key={i}
                className={`w-full h-full border-[0.5px] border-white/5 transition-all duration-150 ${
                  isHead ? 'bg-cyan-400 shadow-[0_0_10px_#22d3ee] z-10 scale-110' : 
                  isSnake ? 'bg-cyan-600/80' : 
                  isFood ? 'bg-magenta-500 shadow-[0_0_15px_#d946ef] rounded-full animate-pulse scale-90' : 
                  ''
                }`}
              />
            );
          })}
        </div>

        <AnimatePresence>
          {(isGameOver || isPaused) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-sm rounded-md"
            >
              {isGameOver ? (
                <div className="text-center p-6 space-y-4">
                  <h2 className="text-4xl font-black text-rose-500 drop-shadow-[0_0_12px_rgba(244,63,94,0.8)] uppercase italic tracking-tighter">
                    System Crash
                  </h2>
                  <p className="text-slate-400 font-mono text-sm uppercase tracking-widest">Connection lost. Re-initialize?</p>
                  <button 
                    onClick={resetGame}
                    className="flex items-center gap-2 px-6 py-2 bg-rose-500 text-white font-bold rounded-full hover:bg-rose-400 transition-colors shadow-[0_0_15px_rgba(244,63,94,0.5)] group"
                  >
                    <RotateCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
                    REBOOT
                  </button>
                </div>
              ) : (
                <div className="text-center p-6 space-y-4">
                  <h2 className="text-4xl font-black text-lime-400 drop-shadow-[0_0_12px_rgba(163,230,53,0.8)] uppercase italic tracking-tighter">
                    Paused
                  </h2>
                  <p className="text-slate-400 font-mono text-sm uppercase tracking-widest">Awaiting Command...</p>
                  <button 
                    onClick={() => setIsPaused(false)}
                    className="flex items-center gap-2 px-8 py-3 bg-lime-400 text-slate-950 font-black rounded-full hover:bg-lime-300 transition-colors shadow-[0_0_20px_rgba(163,230,53,0.5)] uppercase tracking-tighter"
                  >
                    <Play className="w-6 h-6 fill-current" />
                    RESUME
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex gap-4 font-mono text-[10px] text-slate-500 uppercase tracking-widest">
        <span>[Arrow Keys] to Move</span>
        <span>[Space] to Pause</span>
      </div>
    </div>
  );
}
