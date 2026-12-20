import React, { useState, useEffect, useRef } from 'react';
import { Undo, Redo, Lightbulb, RotateCcw } from 'lucide-react';

const WaterSortGame = () => {
  const [level, setLevel] = useState(1);
  const [tubes, setTubes] = useState([]);
  const [selectedTube, setSelectedTube] = useState(null);
  const [moveHistory, setMoveHistory] = useState([]);
  const [redoStack, setRedoStack] = useState([]);
  const [isPouring, setIsPouring] = useState(false);
  const [completedTubes, setCompletedTubes] = useState(new Set());
  const [showHint, setShowHint] = useState(false);
  const [shakingTubes, setShakingTubes] = useState(new Set());
  const audioContextRef = useRef(null);

  const colors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A',
    '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2',
    '#F8B400', '#52B788', '#E76F51', '#2A9D8F'
  ];

  // Initialize audio context
  useEffect(() => {
    audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
  }, []);

  // Sound effects using Web Audio API
  const playSound = (type) => {
    const ctx = audioContextRef.current;
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    switch(type) {
      case 'pour':
        osc.frequency.setValueAtTime(400, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.3);
        break;
      case 'clink':
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.1);
        break;
      case 'complete':
        [523, 659, 784, 1047].forEach((freq, i) => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.connect(g);
          g.connect(ctx.destination);
          o.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.15);
          g.gain.setValueAtTime(0.2, ctx.currentTime + i * 0.15);
          g.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + i * 0.15 + 0.3);
          o.start(ctx.currentTime + i * 0.15);
          o.stop(ctx.currentTime + i * 0.15 + 0.3);
        });
        break;
      case 'error':
        osc.frequency.setValueAtTime(200, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.2);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.2);
        break;
    }
  };

  const initializeLevel = (lvl) => {
    const numColors = lvl + 1;
    const numTubes = numColors + 2;
    const tubeCapacity = 4;
    
    const newTubes = Array(numTubes).fill(null).map(() => []);
    const allLiquids = [];
    
    for (let i = 0; i < numColors; i++) {
      for (let j = 0; j < tubeCapacity; j++) {
        allLiquids.push(colors[i]);
      }
    }
    
    for (let i = allLiquids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [allLiquids[i], allLiquids[j]] = [allLiquids[j], allLiquids[i]];
    }
    
    let idx = 0;
    for (let i = 0; i < numTubes - 2; i++) {
      for (let j = 0; j < tubeCapacity; j++) {
        newTubes[i].push(allLiquids[idx++]);
      }
    }
    
    setTubes(newTubes);
    setMoveHistory([]);
    setRedoStack([]);
    setCompletedTubes(new Set());
    setSelectedTube(null);
  };

  useEffect(() => {
    initializeLevel(level);
  }, [level]);

  const shake = (tubeIndex) => {
    setShakingTubes(prev => new Set([...prev, tubeIndex]));
    setTimeout(() => {
      setShakingTubes(prev => {
        const newSet = new Set(prev);
        newSet.delete(tubeIndex);
        return newSet;
      });
    }, 500);
  };

  const checkTubeComplete = (tube) => {
    if (tube.length === 0) return false;
    if (tube.length !== 4) return false;
    return tube.every(color => color === tube[0]);
  };

  const canPour = (fromTube, toTube) => {
    if (fromTube.length === 0) return false;
    if (toTube.length === 4) return false;
    if (toTube.length === 0) return true;
    
    const fromColor = fromTube[fromTube.length - 1];
    const toColor = toTube[toTube.length - 1];
    return fromColor === toColor;
  };

  const handleTubeClick = (index) => {
    if (isPouring) return;

    if (selectedTube === null) {
      if (tubes[index].length > 0) {
        setSelectedTube(index);
        playSound('clink');
      }
    } else {
      if (selectedTube === index) {
        setSelectedTube(null);
        return;
      }

      if (canPour(tubes[selectedTube], tubes[index])) {
        setIsPouring(true);
        playSound('pour');
        
        setTimeout(() => {
          const newTubes = tubes.map(tube => [...tube]);
          const fromColor = newTubes[selectedTube][newTubes[selectedTube].length - 1];
          
          let poured = 0;
          while (newTubes[selectedTube].length > 0 && 
                 newTubes[index].length < 4 &&
                 newTubes[selectedTube][newTubes[selectedTube].length - 1] === fromColor) {
            const liquid = newTubes[selectedTube].pop();
            newTubes[index].push(liquid);
            poured++;
          }
          
          setMoveHistory([...moveHistory, { from: selectedTube, to: index, count: poured }]);
          setRedoStack([]);
          setTubes(newTubes);
          
          shake(index);
          
          const newCompleted = new Set(completedTubes);
          if (checkTubeComplete(newTubes[index])) {
            newCompleted.add(index);
            playSound('complete');
          }
          setCompletedTubes(newCompleted);
          
          setSelectedTube(null);
          setIsPouring(false);
          
          // Check win condition
          const allComplete = newTubes.every(tube => 
            tube.length === 0 || checkTubeComplete(tube)
          );
          if (allComplete) {
            setTimeout(() => {
              setLevel(level + 1);
            }, 1000);
          }
        }, 400);
      } else {
        playSound('error');
        shake(index);
        setSelectedTube(null);
      }
    }
  };

  const handleUndo = () => {
    if (moveHistory.length === 0) return;
    
    const lastMove = moveHistory[moveHistory.length - 1];
    const newTubes = tubes.map(tube => [...tube]);
    
    for (let i = 0; i < lastMove.count; i++) {
      const liquid = newTubes[lastMove.to].pop();
      newTubes[lastMove.from].push(liquid);
    }
    
    setTubes(newTubes);
    setRedoStack([...redoStack, lastMove]);
    setMoveHistory(moveHistory.slice(0, -1));
    
    const newCompleted = new Set();
    newTubes.forEach((tube, idx) => {
      if (checkTubeComplete(tube)) newCompleted.add(idx);
    });
    setCompletedTubes(newCompleted);
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    
    const move = redoStack[redoStack.length - 1];
    const newTubes = tubes.map(tube => [...tube]);
    
    for (let i = 0; i < move.count; i++) {
      const liquid = newTubes[move.from].pop();
      newTubes[move.to].push(liquid);
    }
    
    setTubes(newTubes);
    setMoveHistory([...moveHistory, move]);
    setRedoStack(redoStack.slice(0, -1));
    
    const newCompleted = new Set();
    newTubes.forEach((tube, idx) => {
      if (checkTubeComplete(tube)) newCompleted.add(idx);
    });
    setCompletedTubes(newCompleted);
  };

  const handleHint = () => {
    setShowHint(true);
    setTimeout(() => setShowHint(false), 3000);
  };

  const handleReset = () => {
    initializeLevel(level);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2">Water Sort Puzzle</h1>
          <p className="text-2xl text-blue-200">Level {level}</p>
        </div>

        {/* Controls */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={handleUndo}
            disabled={moveHistory.length === 0}
            className="flex items-center gap-2 px-6 py-3 bg-white bg-opacity-20 hover:bg-opacity-30 disabled:bg-opacity-10 disabled:cursor-not-allowed text-white rounded-lg transition-all"
          >
            <Undo size={20} />
            Undo
          </button>
          <button
            onClick={handleRedo}
            disabled={redoStack.length === 0}
            className="flex items-center gap-2 px-6 py-3 bg-white bg-opacity-20 hover:bg-opacity-30 disabled:bg-opacity-10 disabled:cursor-not-allowed text-white rounded-lg transition-all"
          >
            <Redo size={20} />
            Redo
          </button>
          <button
            onClick={handleHint}
            className="flex items-center gap-2 px-6 py-3 bg-yellow-500 bg-opacity-30 hover:bg-opacity-40 text-white rounded-lg transition-all"
          >
            <Lightbulb size={20} />
            Hint
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-6 py-3 bg-red-500 bg-opacity-30 hover:bg-opacity-40 text-white rounded-lg transition-all"
          >
            <RotateCcw size={20} />
            Reset
          </button>
        </div>

        {/* Hint Message */}
        {showHint && (
          <div className="text-center mb-4 p-4 bg-yellow-400 bg-opacity-20 rounded-lg">
            <p className="text-yellow-200">💡 Try to group same colors together. Use empty tubes as temporary storage!</p>
          </div>
        )}

        {/* Game Board */}
        <div className="flex flex-wrap justify-center gap-6">
          {tubes.map((tube, idx) => (
            <div
              key={idx}
              onClick={() => handleTubeClick(idx)}
              className={`relative cursor-pointer transition-all duration-300 ${
                selectedTube === idx ? 'scale-110' : 'hover:scale-105'
              } ${shakingTubes.has(idx) ? 'animate-shake' : ''}`}
            >
              {/* Tube Container */}
              <div className="relative w-20 h-56">
                {/* Glow effect for completed tubes */}
                {completedTubes.has(idx) && (
                  <div className="absolute inset-0 bg-yellow-400 blur-xl opacity-50 animate-pulse"></div>
                )}
                
                {/* Tube body */}
                <div className="absolute bottom-0 w-full h-48 bg-white bg-opacity-10 rounded-b-3xl border-4 border-white border-opacity-30 overflow-hidden">
                  {/* Liquid layers */}
                  {tube.map((color, liquidIdx) => (
                    <div
                      key={liquidIdx}
                      className="absolute bottom-0 w-full transition-all duration-500"
                      style={{
                        height: '25%',
                        backgroundColor: color,
                        transform: `translateY(-${liquidIdx * 100}%)`,
                        boxShadow: 'inset 0 2px 8px rgba(255,255,255,0.3)',
                      }}
                    >
                      {/* Liquid shine effect */}
                      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white to-transparent opacity-30"></div>
                    </div>
                  ))}
                </div>
                
                {/* Tube top opening */}
                <div className="absolute top-0 w-full h-8 bg-white bg-opacity-10 border-4 border-b-0 border-white border-opacity-30 rounded-t-lg"></div>
                
                {/* Selection indicator */}
                {selectedTube === idx && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="w-4 h-4 bg-yellow-400 rounded-full animate-bounce"></div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Instructions */}
        <div className="mt-12 text-center text-white text-opacity-70">
          <p>Tap a tube to select it, then tap another tube to pour.</p>
          <p>Sort all liquids by color to complete the level!</p>
        </div>
      </div>

      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px) rotate(-2deg); }
          75% { transform: translateX(5px) rotate(2deg); }
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default WaterSortGame;