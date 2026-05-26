import { useState } from "react"

// Sample questions — hardcoded for Phase 1
const QUESTIONS = [
  "Tell me about a time you solved a difficult problem.",
  "Describe a situation where you had to work under pressure.",
  "Give an example of when you showed leadership.",
  "Tell me about a time you failed and what you learned.",
]

export default function App() {
  // useState stores data that changes — when it changes, React re-renders
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answer, setAnswer] = useState("")
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const question = QUESTIONS[questionIndex]

  async function handleSubmit() {
    if (!answer.trim()) return
    setLoading(true)
    setResult(null)

    // Call your backend server
    const res = await fetch("http://localhost:8000/score", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, answer }),
    })
    const data = await res.json()
    setResult(data)
    setLoading(false)
  }

  return (
    <div style={{ maxWidth: 680, margin: "0 auto", padding: "2rem 1rem" }}>
      <h1 style={{ fontSize: 22, fontWeight: 500, marginBottom: 8 }}>
        Interview Coach
      </h1>

      <p style={{ color: "#666", marginBottom: 24 }}>
        Practice your answers and get instant AI feedback.
      </p>

      <div style={{ marginBottom: 12 }}>
        <label style={{ fontSize: 12, color: "#888" }}>Question {questionIndex + 1} of {QUESTIONS.length}</label>
        <p style={{ fontSize: 16, fontWeight: 500, margin: "6px 0" }}>{question}</p>
      </div>

      <textarea
        rows={6}
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Type your answer here..."
        style={{ width: "100%", padding: 12, fontSize: 14, borderRadius: 8,
          border: "0.5px solid #ccc", resize: "vertical", marginBottom: 12 }}
      />

      <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
        <button onClick={handleSubmit} disabled={loading}>
          {loading ? "Scoring..." : "Get feedback"}
        </button>
        <button onClick={() => {
          setQuestionIndex((i) => (i + 1) % QUESTIONS.length)
          setAnswer("")
          setResult(null)
        }}>
          Next question
        </button>
      </div>

      {result && (
        <div style={{ border: "0.5px solid #ddd", borderRadius: 12, padding: "1.25rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px,1fr))", gap: 10, marginBottom: 16 }}>
            {[
              ["STAR structure", result.star_score],
              ["Confidence", result.confidence_score],
              ["Relevance", result.relevance_score],
              ["Conciseness", result.conciseness_score],
              ["Overall", result.overall],
            ].map(([label, score]) => (
              <div key={label} style={{ background: "#f5f5f3", borderRadius: 8, padding: "10px 14px" }}>
                <div style={{ fontSize: 11, color: "#888" }}>{label}</div>
                <div style={{ fontSize: 22, fontWeight: 500 }}>{score}<span style={{ fontSize: 13, color: "#aaa" }}>/10</span></div>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.7, marginBottom: 10 }}>{result.feedback}</p>
          <p style={{ fontSize: 13, color: "#666", borderLeft: "2px solid #ccc", paddingLeft: 12 }}>
            Tip: {result.tip}
          </p>
        </div>
      )}
    </div>
  )
}