'use client';
import React, { useState, useRef } from 'react';

export default function Stopwatch() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const intervalRef = useRef(null);

  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centis = Math.floor((ms % 1000) / 10);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(centis).padStart(2, '0')}`;
  };

  const start = () => {
    if (!isRunning) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
      setIsRunning(true);
    }
  };

  const pause = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
  };

  const reset = () => {
    clearInterval(intervalRef.current);
    setTime(0);
    setIsRunning(false);
    setLaps([]);
  };

  const lap = () => {
    setLaps([...laps, time]);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white px-4">
      <h1 className="text-4xl font-bold mb-6">⏱️ Stopwatch</h1>
      <div className="text-5xl font-mono mb-6 bg-white/10 p-4 rounded-xl shadow-xl tracking-widest">
        {formatTime(time)}
      </div>

      <div className="flex gap-4 mb-6">
        {!isRunning ? (
          <button onClick={start} className="px-6 py-2 rounded-full bg-green-500 hover:bg-green-600 transition shadow-lg">
            Start
          </button>
        ) : (
          <button onClick={pause} className="px-6 py-2 rounded-full bg-yellow-500 hover:bg-yellow-600 transition shadow-lg">
            Pause
          </button>
        )}
        <button onClick={reset} className="px-6 py-2 rounded-full bg-red-500 hover:bg-red-600 transition shadow-lg">
          Reset
        </button>
        <button onClick={lap} disabled={!isRunning} className="px-6 py-2 rounded-full bg-blue-500 hover:bg-blue-600 transition shadow-lg disabled:opacity-30">
          Lap
        </button>
      </div>

      <div className="w-full max-w-md">
        <h2 className="text-xl font-semibold mb-2">Lap Times</h2>
        <ul className="space-y-1">
          {laps.map((lapTime, i) => (
            <li key={i} className="bg-white/5 px-4 py-2 rounded-md shadow">
              Lap {i + 1}: {formatTime(lapTime)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
