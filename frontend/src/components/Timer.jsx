import React from "react";
export default function Timer({ secs }){
  const mm = String(Math.floor(secs/60)).padStart(2,'0');
  const ss = String(secs%60).padStart(2,'0');
  return <div className="px-3 py-1 rounded-full bg-white/10 border border-white/10 text-sm font-semibold">{mm}:{ss}</div>;
}
