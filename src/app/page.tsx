"use client";

import { useState, useRef } from "react";

export default function Home() {
  const [time, setTime] = useState(1500); // 25 min
  const [running, setRunning] = useState(false);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = () => {
    if (running) return;

    setRunning(true);

    intervalRef.current = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current!);
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const pauseTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
      setRunning(false);
    }
  };

  const resetTimer = () => {
    pauseTimer();
    setTime(1500);
  };

  const formatTime = (t: number) => {
    const min = Math.floor(t / 60);
    const sec = t % 60;
    return `${min}:${sec < 10 ? "0" : ""}${sec}`;
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>⏳ Pomodoro Timer</h1>

      <h2 style={{ fontSize: "40px" }}>{formatTime(time)}</h2>

      <div style={{ marginTop: "20px" }}>
        <button onClick={startTimer} style={{ marginRight: "10px", padding: "10px" }}>
          ▶ Start
        </button>

        <button onClick={pauseTimer} style={{ marginRight: "10px", padding: "10px" }}>
          ⏸ Pause
        </button>

        <button onClick={resetTimer} style={{ padding: "10px" }}>
          🔄 Reset
        </button>
      </div>
    </div>
  );
}