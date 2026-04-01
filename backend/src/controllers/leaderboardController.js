import Score from "../models/Score.js";

export async function topScores(req, res, next){
  try{
    const items = await Score.find()
      .sort({ score: -1, updatedAt: 1 })
      .limit(10)
      .populate("user","name email")
      .populate("quiz","topic title");

    res.json(items);
  }catch(err){ next(err); }
}
