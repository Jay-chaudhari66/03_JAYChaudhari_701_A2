import { useState } from 'react'

function Conditional() {
  const [login, setLogin] = useState(false)

  return (
    <div className="card">
      <div className="card-body">
        <h2>Conditional Rendering</h2>

        {login ? (
          <div>
            <h4>Welcome User</h4>
            <button
              className="btn btn-danger"
              onClick={() => setLogin(false)}
            >
              Logout
            </button>
          </div>
        ) : (
          <div>
            <h4>Please Login</h4>
            <button
              className="btn btn-primary"
              onClick={() => setLogin(true)}
            >
              Login
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Conditional