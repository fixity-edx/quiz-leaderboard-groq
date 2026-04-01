import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../lib/api";
import Button from "../components/Button";
import Timer from "../components/Timer";
import Toast from "../components/Toast";
import { ChevronRight, CheckCircle2 } from "lucide-react";

export default function Quiz(){
  const { id } = useParams();
  const nav = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({}); // qIndex -> optionIndex
  const [secs, setSecs] = useState(0);
  const [toast, setToast] = useState(null);
  const notify = (title, message="") => { setToast({ title, message }); setTimeout(()=>setToast(null), 3200); };

  useEffect(() => {
    (async () => {
      try{
        const res = await api.get(`/quizzes/${id}`);
        setQuiz(res.data);
        setSecs(res.data.durationSec);
      }catch(err){
        notify("Error", err?.response?.data?.message || err.message);
      }
    })();
  }, [id]);

  useEffect(() => {
    if(secs<=0) return;
    const t = setInterval(()=>setSecs(s=>s-1), 1000);
    return ()=>clearInterval(t);
  }, [secs]);

  useEffect(()=>{
    if(secs===0 && quiz){
      submit();
    }
  }, [secs]);

  const current = quiz?.questions?.[idx];

  const selectOption = (optIdx) => {
    setAnswers(a => ({ ...a, [idx]: optIdx }));
  };

  const submit = async () => {
    try{
      const payload = { answers: Object.entries(answers).map(([qIndex, optionIndex]) => ({ qIndex:Number(qIndex), optionIndex })) };
      const res = await api.post(`/quizzes/${id}/submit`, payload);
      notify("Submitted", `Score: ${res.data.score}`);
      setTimeout(()=>nav("/", { replace:true }), 1200);
    }catch(err){
      notify("Error", err?.response?.data?.message || err.message);
    }
  };

  if(!quiz) return <div className="min-h-screen p-10 text-slate-200">Loading...</div>;

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto py-10">
        <div className="rounded-panel glass p-6 md:p-8">
          <div className="flex items-start justify-between gap-4 flex-col md:flex-row">
            <div>
              <div className="text-xs text-slate-400">{quiz.topic}</div>
              <h1 className="text-2xl md:text-3xl font-extrabold mt-1">{quiz.title}</h1>
              <div className="text-sm text-slate-300 mt-2">Question {idx+1} / {quiz.questions.length}</div>
            </div>
            <Timer secs={secs} />
          </div>

          <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/40 p-5">
            <div className="text-lg font-bold">{current.q}</div>
            <div className="mt-4 grid gap-3">
              {current.options.map((op, opIdx) => (
                <button key={opIdx} onClick={()=>selectOption(opIdx)}
                  className={"text-left px-4 py-3 rounded-2xl border transition "+
                    ((answers[idx]===opIdx) ? "bg-cyan-500/20 border-cyan-500/40" : "bg-white/5 border-white/10 hover:bg-white/10")
                  }>
                  <div className="font-semibold">{op}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between gap-3 flex-wrap">
            <div className="text-sm text-slate-400">Auto submit when timer ends.</div>
            <div className="flex gap-2">
              {idx < quiz.questions.length-1 ? (
                <Button onClick={()=>setIdx(i=>i+1)}><ChevronRight size={18}/> Next</Button>
              ) : (
                <Button onClick={submit}><CheckCircle2 size={18}/> Submit Quiz</Button>
              )}
            </div>
          </div>
        </div>
      </div>
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
