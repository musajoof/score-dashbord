import './App.css'
import { useState, useEffect } from 'react'
import Man from '../images/man.jpg'
import Team from '../images/team.jpg'

function App() {
  // ⏱️ Match Time (in seconds)
  const [time, setTime] = useState(0)

  // ⚽ Scores
  const [homeScore, setHomeScore] = useState(0)
  const [awayScore, setAwayScore] = useState(0)

  // ▶️ Play / Pause
  const [isRunning, setIsRunning] = useState(false)

  // ⏱️ Timer Logic (0 → 90 mins)
  useEffect(() => {
    let interval

    if (isRunning && time < 5400) { // 90 minutes = 5400 seconds
      interval = setInterval(() => {
        setTime(prev => prev + 1)
      }, 1000)
    }

    return () => clearInterval(interval)
  }, [isRunning, time])

  // ⏱️ Format Time
  const minutes = Math.floor(time / 60)
  const seconds = time % 60

  const formatTime = (num) => (num < 10 ? `0${num}` : num)

  // 🔄 Reset Match
  const resetMatch = () => {
    setTime(0)
    setHomeScore(0)
    setAwayScore(0)
    setIsRunning(false)
  }

  return (
    <header className="bg-slate-100 w-full min-h-screen flex flex-col items-center py-10">

      {/* CONTROLS */}
      <div className="flex gap-3 mb-8">
        <button
          onClick={() => setIsRunning(true)}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Start
        </button>

        <button
          onClick={() => setIsRunning(false)}
          className="bg-yellow-500 text-white px-4 py-2 rounded"
        >
          Pause
        </button>

        <button
          onClick={resetMatch}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Reset
        </button>
      </div>
      
      {/* TIMER */}
      <div className="mb-6 text-2xl font-bold bg-white px-6 py-2 rounded shadow">
        ⏱️ {formatTime(minutes)} : {formatTime(seconds)}
      </div>


      {/* SCORE BOARD */}
      <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-xl px-4 gap-6">

        {/* HOME TEAM */}
        <div className="flex flex-col items-center gap-2">
          <img className="w-20 h-20 rounded-full" src={Team} alt="" />
          <h2 className="font-bold">REAL</h2>

          <button
            onClick={() => setHomeScore(homeScore + 1)}
            className="bg-blue-500 text-white px-3 py-1 rounded"
          >
            + Goal
          </button>
          <button
            onClick={() => setHomeScore(homeScore - 1)}
            className="bg-blue-500 text-white px-3 py-1 rounded"
          >
            - Goal
          </button>
        </div>

        {/* SCORE */}
        <div className="flex items-center gap-4 text-3xl font-bold">
          <span>{homeScore}</span>
          <span>:</span>
          <span>{awayScore}</span>
        </div>

        {/* AWAY TEAM */}
        <div className="flex flex-col items-center gap-2">
          <img className="w-20 h-20 rounded-full" src={Man} alt="" />
          <h2 className="font-bold">MAN</h2>

          <button
            onClick={() => setAwayScore(awayScore + 1)}
            className="bg-blue-500 text-white px-3 py-1 rounded"
          >
            + Goal
          </button>
          <button
            onClick={() => setAwayScore(awayScore - 1)}
            className="bg-blue-500 text-white px-3 py-1 rounded"
          >
            - Goal
          </button>
        </div>

      </div>
    </header>
  )
}

export default App