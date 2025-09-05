import { useEffect, useState } from "react";

export default function CountdownTimer({ hours = 12, minutes = 0, seconds = 0 }) {
  const [time, setTime] = useState(
    hours * 3600 + minutes * 60 + seconds
  );

  useEffect(() => {
    if (time <= 0) return;

    const timer = setInterval(() => {
      setTime((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [time]);

  const formatTime = (t) => {
    const h = Math.floor(t / 3600);
    const m = Math.floor((t % 3600) / 60);
    const s = t % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(
      2,
      "0"
    )}:${String(s).padStart(2, "0")}`;
  };

  return (
    <span className="font-bold text-red-700 bg-red-100 px-3 py-1 rounded">
      ⏰ Ends in {formatTime(time)}
    </span>
  );
}
