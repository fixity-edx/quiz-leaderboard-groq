import React, { useEffect, useMemo, useState } from "react";
import { api } from "../lib/api";
import { clearToken, getUser } from "../lib/auth";
import Button from "../components/Button";
import Input from "../components/Input";
import Toast from "../components/Toast";
import { LogOut, Sparkles, Play, Trophy, Shield } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home(){
  const user = getUser();
  const isAdmin = user?.role === "admin";

  const [quizzes, setQuizzes] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [topic, setTopic] = useState("");
  const [toast, setToast] = useState(null);
  const notify = (title, message="") => { setToast({ title, message }); setTimeout(()=>setToast(null), 3200); };

  const fetchAll = async () => {
    try{
      const [qz, lb] = await Promise.all([
        api.get("/quizzes"),
        api.get("/leaderboard")
      ]);
      setQuizzes(qz.data);
      setLeaderboard(lb.data);
    }catch(err){
      notify("Error", err?.response?.data?.message || err.message);
    }
  };
  useEffect(()=>{ fetchAll(); }, []);

  const logout = async () => {
    try{ await api.post("/auth/logout", {}); }catch{}
    clearToken();
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="rounded-panel glass p-6 md:p-8">
          <div className="flex items-start justify-between gap-4 flex-col md:flex-row">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-sm text-slate-200">
                <Sparkles size={16} />
                Online Quiz System
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold mt-3 tracking-tight">
                Quiz Arena + Leaderboard
              </h1>
              <p className="text-slate-300 mt-2">
                Logged in as <span className="font-semibold">{user?.name}</span> ({user?.role})
              </p>
            </div>

            <div className="flex gap-2 flex-wrap">
              {isAdmin ? (
                <Link to="/admin">
                  <Button><Shield size={18}/> Admin Panel</Button>
                </Link>
              ) : null}
              <Button variant="secondary" onClick={logout}><LogOut size={18}/> Logout</Button>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 rounded-panel glass p-6">
            <div className="flex items-end justify-between gap-3 flex-wrap">
              <h2 className="text-xl font-extrabold">Available Quizzes</h2>
              <div className="text-sm text-slate-400">AI quizzes created by Admin</div>
            </div>

            <div className="mt-4 grid sm:grid-cols-2 gap-4">
              {quizzes.length===0 ? <div className="text-slate-400">No quizzes yet.</div> : null}
              {quizzes.map(q => (
                <div key={q._id} className="rounded-2xl border border-white/10 bg-slate-950/40 p-5">
                  <div className="text-xs text-slate-400">{q.topic}</div>
                  <div className="text-lg font-extrabold mt-1">{q.title}</div>
                  <div className="text-xs text-slate-400 mt-1">{q.questionsCount} questions • {q.durationSec}s</div>
                  <Link to={`/quiz/${q._id}`} className="mt-4 inline-flex w-full">
                    <button className="w-full inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2.5 font-semibold bg-cyan-500/90 hover:bg-cyan-500 text-white shadow-glow">
                      <Play size={18}/> Start Quiz
                    </button>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-panel glass p-6">
            <div className="inline-flex items-center gap-2 text-lg font-extrabold"><Trophy size={18}/> Leaderboard</div>
            <div className="text-xs text-slate-400 mt-1">Top scores (all topics)</div>

            <div className="mt-4 grid gap-2">
              {leaderboard.length===0 ? <div className="text-slate-400">No scores yet.</div> : null}
              {leaderboard.map((s, idx) => (
                <div key={s._id} className="rounded-2xl border border-white/10 bg-slate-950/40 p-4 flex items-center justify-between">
                  <div>
                    <div className="font-bold">#{idx+1} {s.user?.name}</div>
                    <div className="text-xs text-slate-400">{s.quiz?.topic} • {s.quiz?.title}</div>
                  </div>
                  <div className="text-xl font-extrabold text-cyan-200">{s.score}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
