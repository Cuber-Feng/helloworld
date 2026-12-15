import { useState, useEffect } from 'react';
import '../styles/analogClock.css';

export default function AnalogClock() {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    let rafId;
    const tick = () => {
      setNow(Date.now());
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const current = new Date(now);
  const ms = current.getMilliseconds();
  const sec = current.getSeconds() + ms / 1000;
  const min = current.getMinutes() + sec / 60;
  const hr = (current.getHours() % 12) + min / 60;

  const seconds = sec * 6;
  const minutes = min * 6;
  const hours = hr * 30;

  return (
    <svg className="analogclock" viewBox="0 0 200 200">
      <circle cx="100" cy="100" r="95" fill="var(--face-bg)" stroke="transparent" strokeWidth="10" />

      {[...Array(12)].map((_, i) => (
        <line
          key={i}
          x1="100" y1="4" x2="100" y2="20"
          stroke="var(--text-color)" strokeWidth="6" strokeLinecap="round"
          transform={`rotate(${i * 30} 100 100)`}
        />
      ))}

      <line
        className="clock-hand"
        x1="100" y1="100" x2="100" y2="55"
        stroke="var(--text-color)" strokeWidth="8" strokeLinecap="round"
        transform={`rotate(${hours} 100 100)`}
      />
      <line
        className="clock-hand"
        x1="100" y1="100" x2="100" y2="35"
        stroke="var(--text-color)" strokeWidth="6" strokeLinecap="round"
        transform={`rotate(${minutes} 100 100)`}
      />
      <line
        className="clock-hand"
        x1="100" y1="115" x2="100" y2="25"
        stroke="var(--second-hand)" strokeWidth="3" strokeLinecap="round"
        transform={`rotate(${seconds} 100 100)`}
      />

      <circle cx="100" cy="100" r="8" fill="var(--text-color)" />
    </svg>
  );
}