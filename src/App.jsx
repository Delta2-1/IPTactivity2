import { useState } from "react";
import WorkoutForm from "./components/WorkoutForm";
import './tailwind.css'
import './App.css'

function App() {
  return (
    // Added a radial gradient for a more "premium" feel
    <div className="min-h-screen bg-[#0f172a] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black text-slate-200 flex items-center justify-center p-6">
      <div className="w-full max-w-xl">
        <WorkoutForm />
      </div>
    </div>
  );
}

export default App;