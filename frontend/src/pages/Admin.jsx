import React, { useEffect, useState } from "react";
import { api } from "../lib/api";
import Button from "../components/Button";
import Input from "../components/Input";
import Select from "../components/Select";
import Toast from "../components/Toast";
import { Sparkles, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function Admin(){
  const [toast, setToast] = useState(null);
  const notify = (title, message="") => { setToast({ title, message }); setTimeout(()=>setToast(null), 3200); };

  const [topic, setTopic] = useState("C Programming");
  const [title, setTitle] = useState("C Basics - Mixed Quiz");
  const [count, setCount] = useState(10);
  const [durationSec, setDurationSec] = useState(120);
  const [difficulty, setDifficulty] = useState("Easy");
  const [creating, setCreating] = useState(false);

  const [quizzes, setQuizzes] = useState([]);

  const load = async () => {
    const res = await api.get("/quizzes");
    setQuizzes(res.data);
  };

  useEffect(()=>{ load(); }, []);

  const createQuiz = async (e) => {
    e.preventDefault();
    try{
      setCreating(true);
      const res = await api.post("/quizzes", { topic, title, count, durationSec, difficulty });
      notify("Created", "Quiz created via Groq AI");
      load();
    }catch(err){
      notify("Error", err?.response?.data?.message || err.message);
    }finally{
      setCreating(false);
    }
  };

  const del = async (id) => {
    if(!confirm("Delete this quiz?")) return;
    try{
      await api.delete(`/quizzes/${id}`);
      notify("Deleted","Quiz removed");
      load();
    }catch(err){
      notify("Error", err?.response?.data?.message || err.message);
    }
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="rounded-panel glass p-6 md:p-8">
          <div className="flex items-start justify-between gap-3 flex-col md:flex-row">
            <div>
              <div className="text-xs text-slate-400">Admin Panel</div>
              <h1 className="text-3xl font-extrabold mt-1">Create Quizzes (AI)</h1>
              <p className="text-sm text-slate-300 mt-2">Groq generates questions with 4 options + correct answer.</p>
            </div>
            <Link to="/"><Button variant="secondary">Back</Button></Link>
          </div>

          <form onSubmit={createQuiz} className="mt-6 grid md:grid-cols-2 gap-4">
            <Input label="Quiz Topic" value={topic} onChange={(e)=>setTopic(e.target.value)} />
            <Input label="Quiz Title" value={title} onChange={(e)=>setTitle(e.target.value)} />
            <Input label="No. of Questions" type="number" value={count} onChange={(e)=>setCount(Number(e.target.value))} />
            <Input label="Duration (sec)" type="number" value={durationSec} onChange={(e)=>setDurationSec(Number(e.target.value))} />
            <Select label="Difficulty" value={difficulty} onChange={(e)=>setDifficulty(e.target.value)}>
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </Select>
            <div className="flex items-end justify-end">
              <Button disabled={creating} type="submit"><Sparkles size={18}/> {creating ? "Generating..." : "Create Quiz"}</Button>
            </div>
          </form>
        </div>

        <div className="mt-6 rounded-panel glass p-6">
          <h2 className="text-xl font-extrabold">All Quizzes</h2>
          <div className="mt-4 grid md:grid-cols-2 gap-4">
            {quizzes.map(q => (
              <div key={q._id} className="rounded-2xl border border-white/10 bg-slate-950/40 p-5 flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs text-slate-400">{q.topic}</div>
                  <div className="text-lg font-bold mt-1">{q.title}</div>
                  <div className="text-xs text-slate-400 mt-1">{q.questionsCount} Q • {q.durationSec}s</div>
                </div>
                <button onClick={()=>del(q._id)} className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10"><Trash2 size={18}/></button>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Toast toast={toast} onClose={()=>setToast(null)} />
    </div>
  );
}
