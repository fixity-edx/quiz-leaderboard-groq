import Quiz from "../models/Quiz.js";
import Score from "../models/Score.js";
import { generateQuizQuestions } from "../services/groqService.js";

export async function listQuizzes(req, res, next){
  try{
    const items = await Quiz.find().sort({ createdAt: -1 }).select("topic title difficulty durationSec questions createdBy");
    res.json(items.map(q => ({
      _id: q._id,
      topic: q.topic,
      title: q.title,
      difficulty: q.difficulty,
      durationSec: q.durationSec,
      questionsCount: q.questions.length
    })));
  }catch(err){ next(err); }
}

export async function getQuiz(req, res, next){
  try{
    const q = await Quiz.findById(req.params.id);
    if(!q){ res.status(404); throw new Error("Quiz not found"); }

    // send WITHOUT correctIndex
    res.json({
      _id: q._id,
      topic: q.topic,
      title: q.title,
      durationSec: q.durationSec,
      questions: q.questions.map(qq => ({ q: qq.q, options: qq.options }))
    });
  }catch(err){ next(err); }
}

export async function createQuiz(req, res, next){
  try{
    const { topic, title, count, durationSec, difficulty } = req.body;

    const questions = await generateQuizQuestions({ topic, count, difficulty });

    const quiz = await Quiz.create({
      topic, title, difficulty, durationSec,
      questions,
      createdBy: req.user._id
    });

    res.status(201).json({ message: "Quiz created", id: quiz._id });
  }catch(err){ next(err); }
}

export async function deleteQuiz(req, res, next){
  try{
    const quiz = await Quiz.findById(req.params.id);
    if(!quiz){ res.status(404); throw new Error("Quiz not found"); }
    await quiz.deleteOne();
    await Score.deleteMany({ quiz: quiz._id });
    res.json({ message: "Deleted" });
  }catch(err){ next(err); }
}

export async function submitQuiz(req, res, next){
  try{
    const quiz = await Quiz.findById(req.params.id);
    if(!quiz){ res.status(404); throw new Error("Quiz not found"); }

    const answers = req.body.answers || []; // [{qIndex, optionIndex}]
    let score = 0;
    for(const a of answers){
      const q = quiz.questions[a.qIndex];
      if(!q) continue;
      if(Number(a.optionIndex) === q.correctIndex) score++;
    }

    const total = quiz.questions.length;

    const doc = await Score.findOneAndUpdate(
      { user: req.user._id, quiz: quiz._id },
      { user: req.user._id, quiz: quiz._id, score, total, topic: quiz.topic },
      { upsert: true, new: true }
    ).populate("user","name").populate("quiz","topic title");

    res.json({ score, total });
  }catch(err){ next(err); }
}
