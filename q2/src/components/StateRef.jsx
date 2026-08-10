import { useRef, useState } from 'react'

function StateRef() {
  const [name, setName] = useState('')
  const inputRef = useRef()

  const focusInput = () => {
    inputRef.current.focus()
  }

  return (
    <div className="card">
      <div className="card-body">
        <h2>useState and useRef</h2>

        <input
          ref={inputRef}
          type="text"
          className="form-control mb-3"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <p>Your name is: {name}</p>

        <button className="btn btn-primary" onClick={focusInput}>
          Focus Input
        </button>
      </div>
    </div>
  )
}

export default StateRef