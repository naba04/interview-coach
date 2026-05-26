from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from openai import OpenAI
from dotenv import load_dotenv
import json, os

load_dotenv()  # reads your .env file
client = OpenAI()
app = FastAPI()

# Allow your React app to talk to this server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class AnswerRequest(BaseModel):
    question: str
    answer: str

@app.post("/score")
async def score_answer(req: AnswerRequest):
    prompt = f"""
You are an expert interview coach. Score this answer out of 10 on each dimension.
Return ONLY valid JSON, no explanation outside it.

Question: {req.question}
Answer: {req.answer}

Return this exact shape:
{{
  "star_score": 7,
  "confidence_score": 6,
  "relevance_score": 8,
  "conciseness_score": 5,
  "overall": 6,
  "feedback": "Your main feedback here in 2-3 sentences.",
  "tip": "One specific thing to improve."
}}
"""
    response = client.chat.completions.create(
        model="gpt-4o-mini",  # cheap and fast
        messages=[{"role": "user", "content": prompt}],
        response_format={"type": "json_object"}
    )
    return json.loads(response.choices[0].message.content)