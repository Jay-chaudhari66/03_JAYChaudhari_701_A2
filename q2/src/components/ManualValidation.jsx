import { useState } from 'react'

function ManualValidation() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const nameError = name === '' ? 'Name is required' : ''
  const emailError = email === '' ? 'Email is required' : ''

  return (
    <div className="card">
      <div className="card-body">
        <h2>Manual Form Validation</h2>

        <div className="mb-3">
          <label>Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          {nameError && (
            <small className="text-danger">{nameError}</small>
          )}
        </div>

        <div className="mb-3">
          <label>Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {emailError && (
            <small className="text-danger">{emailError}</small>
          )}
        </div>

        <button className="btn btn-primary">
          Submit
        </button>
      </div>
    </div>
  )
}

export default ManualValidation