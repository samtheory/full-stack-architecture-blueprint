import { healthResponseSchema } from '@marketplace/contracts'
import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

function App() {
  const [count, setCount] = useState(0)
  const [health, setHealth] = useState<string>('not checked')

  async function checkHealth() {
    try {
      const res = await fetch(`${API_URL}/health`)
      const data = healthResponseSchema.parse(await res.json())
      setHealth(`${data.service}: ok`)
    } catch (err) {
      setHealth(err instanceof Error ? err.message : 'health check failed')
    }
  }

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Marketplace</h1>
          <p>
            Shared contracts via <code>@marketplace/contracts</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
        <button type="button" className="counter" onClick={checkHealth}>
          Check API health
        </button>
        <p>
          Health: <code>{health}</code>
        </p>
      </section>
    </>
  )
}

export default App
