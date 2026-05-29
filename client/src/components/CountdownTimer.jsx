import useCountdown from '../hooks/useCountdown';

export default function CountdownTimer({ minutes, label = 'Offer expires in' }) {
  const { mm, ss, expired } = useCountdown(minutes);

  if (expired) {
    return (
      <div className="bg-red-900/40 border border-red-700 rounded-xl px-6 py-3 text-center">
        <p className="text-red-400 font-bold text-lg animate-pulse">⚠️ Offer Has Expired</p>
      </div>
    );
  }

  return (
    <div className="bg-red-950/60 border border-red-700 rounded-xl px-6 py-4 text-center">
      <p className="text-red-300 text-sm font-semibold uppercase tracking-widest mb-2">{label}</p>
      <div className="flex items-center justify-center gap-3">
        <TimeBlock value={mm} label="Minutes" />
        <span className="text-red-400 text-4xl font-black animate-pulse">:</span>
        <TimeBlock value={ss} label="Seconds" />
      </div>
    </div>
  );
}

function TimeBlock({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <span className="bg-red-700 text-white text-4xl font-black w-20 text-center py-2 rounded-lg tabular-nums">
        {value}
      </span>
      <span className="text-red-400 text-xs mt-1 uppercase tracking-wider">{label}</span>
    </div>
  );
}
