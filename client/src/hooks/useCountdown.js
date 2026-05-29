import { useState, useEffect, useRef } from 'react';

export default function useCountdown(minutes) {
  const [timeLeft, setTimeLeft] = useState(minutes * 60);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (timeLeft <= 0) return;
    intervalRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(intervalRef.current);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const mm = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const ss = String(timeLeft % 60).padStart(2, '0');

  return { mm, ss, expired: timeLeft === 0 };
}
