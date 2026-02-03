import { useState } from "react";
import BurnSummary from "./BurnSummary";

function WorkoutForm() {
  const [workout, setWorkout] = useState({
    exercise: "",
    duration: "",
    caloriesPerMinute: "",
  });

  const clearLog = () => {
    setWorkout({ exercise: "", duration: "", caloriesPerMinute: "" });
  };

  const inputStyle = "w-full bg-slate-800/50 border border-slate-700 p-3 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all duration-200";

  return (
    <div>    <h1 className="text-3xl font-extrabold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent tracking-tight">WORKOUT TRACKER</h1>
    <div className="bg-slate-900/40 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl">
    
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-extrabold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent tracking-tight">
          Track Workout
        </h2>
        <button 
          onClick={clearLog}
          className="text-slate-500 hover:text-rose-400 transition-colors text-sm font-medium flex items-center gap-1"
        >
          <i className="fas fa-undo-alt text-xs"></i> Reset
        </button>
      </div>

      <div className="space-y-5">
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 ml-1">Exercise Name</label>
          <div className="relative">
            <i className="fas fa-dumbbell absolute left-4 top-1/2 -translate-y-1/2 text-emerald-500/60"></i>
            <input
              type="text"
              placeholder="e.g. High Intensity Interval"
              value={workout.exercise}
              onChange={(e) => setWorkout({ ...workout, exercise: e.target.value })}
              className={`${inputStyle} pl-11`}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 ml-1">Duration (Min)</label>
            <div className="relative">
              <i className="fas fa-clock absolute left-4 top-1/2 -translate-y-1/2 text-amber-500/60"></i>
              <input
                type="number"
                placeholder="0"
                value={workout.duration}
                onChange={(e) => setWorkout({ ...workout, duration: e.target.value })}
                className={`${inputStyle} pl-11`}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 ml-1">Cal / Min</label>
            <div className="relative">
              <i className="fas fa-fire absolute left-4 top-1/2 -translate-y-1/2 text-rose-500/60"></i>
              <input
                type="number"
                placeholder="0"
                value={workout.caloriesPerMinute}
                onChange={(e) => setWorkout({ ...workout, caloriesPerMinute: e.target.value })}
                className={`${inputStyle} pl-11`}
              />
            </div>
          </div>
        </div>
      </div>

      <BurnSummary workout={workout} />
    </div>
    </div>
  );
}

export default WorkoutForm;