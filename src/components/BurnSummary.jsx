import { useEffect, useState } from "react";

function BurnSummary({ workout }) {
  const [animatedBurn, setAnimatedBurn] = useState(0);
  const totalBurn = Number(workout.duration) * Number(workout.caloriesPerMinute) || 0;

  useEffect(() => {
    let start = animatedBurn;
    const end = totalBurn;
    if (start === end) return;

    const increment = (end - start) / 15;
    const interval = setInterval(() => {
      start += increment;
      if ((increment > 0 && start >= end) || (increment < 0 && start <= end)) {
        start = end;
        clearInterval(interval);
      }
      setAnimatedBurn(Math.round(start));
    }, 20);

    return () => clearInterval(interval);
  }, [totalBurn]);

  return (
    <div className="mt-8 pt-8 border-t border-slate-800">
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 shadow-inner border border-white/5 relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute -right-4 -top-4 w-24 h-24 bg-emerald-500/10 blur-3xl rounded-full"></div>
        
        <div className="flex flex-col items-center text-center">
          <span className="text-slate-400 text-sm font-medium mb-1">Total Estimated Burn</span>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-black text-white tracking-tight">
              {animatedBurn.toLocaleString()}
            </span>
            <span className="text-emerald-400 font-bold uppercase text-xs tracking-widest">Calories</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mt-6">
          <SummaryStat icon="fa-running" label="Activity" value={workout.exercise || "—"} color="text-emerald-400" />
          <SummaryStat icon="fa-stopwatch" label="Time" value={`${workout.duration || 0}m`} color="text-amber-400" />
          <SummaryStat icon="fa-bolt" label="Intensity" value={workout.caloriesPerMinute || 0} color="text-rose-400" />
        </div>
      </div>
    </div>
  );
}

// Small helper component for the stats row
function SummaryStat({ icon, label, value, color }) {
  return (
    <div className="bg-slate-950/30 rounded-xl p-3 flex flex-col items-center">
      <i className={`fas ${icon} ${color} mb-1 text-xs`}></i>
      <span className="text-[10px] uppercase font-bold text-slate-500 tracking-tighter">{label}</span>
      <span className="text-sm font-semibold text-slate-200 truncate w-full text-center">{value}</span>
    </div>
  );
}

export default BurnSummary;