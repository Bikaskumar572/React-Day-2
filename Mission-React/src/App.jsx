import { useState } from 'react'
import './App.css'

function Button({ label, color }) {
  return (
    <button className="button-prop" style={{ backgroundColor: color }}>
      {label}
    </button>
  )
}

function Toggle() {
  const [isOn, setIsOn] = useState(false)

  return (
    <div className="exercise-card">
      <h3>Toggle State</h3>
      <p className="status-text">Current State: {isOn ? 'ON' : 'OFF'}</p>
      <button className="action-btn" onClick={() => setIsOn((prev) => !prev)}>
        Switch
      </button>
    </div>
  )
}

function TextMirror() {
  const [text, setText] = useState('')

  return (
    <div className="exercise-card">
      <h3>Input Mirror</h3>
      <input
        className="text-input"
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Type here"
      />
      <p className="mirror-output">{text || 'Your text will appear here.'}</p>
    </div>
  )
}

function HoverBox() {
  const [isHovering, setIsHovering] = useState(false)

  return (
    <div className="exercise-card">
      <h3>Mouse Event Handling</h3>
      <div
        className="hover-box"
        style={{ backgroundColor: isHovering ? '#dc2626' : '#2563eb' }}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        {isHovering ? 'Red (Hover)' : 'Blue (Default)'}
      </div>
    </div>
  )
}

function TrafficLight({ color }) {
  let message = ''

  switch (color) {
    case 'red':
      message = 'Stop'
      break
    case 'yellow':
      message = 'Slow Down'
      break
    case 'green':
      message = 'Go'
      break
    default:
      message = 'Invalid signal color'
  }

  return (
    <div className="traffic-item">
      <span className="traffic-dot" style={{ backgroundColor: color }} />
      <p>
        <strong>{color.toUpperCase()}:</strong> {message}
      </p>
    </div>
  )
}

function TodoKeyDemo() {
  const initialTodos = [
    { id: 1, task: 'Read React docs' },
    { id: 2, task: 'Build a small component' },
    { id: 3, task: 'Practice state updates' },
  ]

  const [todos, setTodos] = useState(initialTodos)

  const addToStart = () => {
    const newTodo = {
      id: Date.now(),
      task: `New Task ${todos.length + 1}`,
    }

    setTodos((prev) => [newTodo, ...prev])
  }

  return (
    <div className="exercise-card">
      <h3>Lists and Keys</h3>
      <button className="action-btn" onClick={addToStart}>
        Add Item To Start
      </button>

      <div className="todo-grid">
        <div>
          <h4>Using id as key (Recommended)</h4>
          <ul>
            {todos.map((todo) => (
              <li key={todo.id}>{todo.task}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Using index as key (Try this)</h4>
          <ul>
            {todos.map((todo, index) => (
              <li key={index}>{todo.task}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

function App() {
  return (
    <main className="app-container">
      <header>
        <h1>React Day 2 Assessment</h1>
        <p className="subtitle">Props, State, Events, Conditional Rendering, and Lists</p>
      </header>

      <section className="section-card">
        <h2>1. Props</h2>
        <p>Button component with label and color props:</p>
        <div className="button-row">
          <Button label="Primary" color="#0f766e" />
          <Button label="Warning" color="#b45309" />
          <Button label="Danger" color="#b91c1c" />
        </div>
      </section>

      <section className="section-card two-col">
        <div>
          <h2>2. Managing State with useState</h2>
          <Toggle />
        </div>
        <div>
          <h2>&nbsp;</h2>
          <TextMirror />
        </div>
      </section>

      <section className="section-card">
        <h2>3. Event Handling</h2>
        <HoverBox />
      </section>

      <section className="section-card">
        <h2>4. Conditional Rendering</h2>
        <div className="traffic-grid">
          <TrafficLight color="red" />
          <TrafficLight color="yellow" />
          <TrafficLight color="green" />
        </div>
      </section>

      <section className="section-card">
        <h2>5. Lists & Keys</h2>
        <TodoKeyDemo />
      </section>
    </main>
  )
}

export default App
