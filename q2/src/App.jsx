import { Link, Routes, Route } from 'react-router-dom'

import FunctionComponent from './components/FunctionComponent'
import Conditional from './components/Conditional'
import List from './components/List'
import NestedComponent from './components/NestedComponent'
import Counter from './components/Counter'
import StateRef from './components/StateRef'
import DigitalClock from './components/DigitalClock'
import ManualValidation from './components/ManualValidation'
import LibraryValidation from './components/LibraryValidation'
import Employees from './components/Employees'
import Students from './components/Students'

function App() {
  return (
    <div>
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand" to="/">
            React Assignment
          </Link>
        </div>
      </nav>

      <div className="container mt-3">

        <div className="d-flex flex-wrap gap-2 mb-4">
          <Link className="btn btn-outline-primary" to="/">
            Function
          </Link>

          <Link className="btn btn-outline-primary" to="/conditional">
            Conditional
          </Link>

          <Link className="btn btn-outline-primary" to="/list">
            List
          </Link>

          <Link className="btn btn-outline-primary" to="/nested">
            Nested
          </Link>

          <Link className="btn btn-outline-primary" to="/counter">
            Counter
          </Link>

          <Link className="btn btn-outline-primary" to="/state-ref">
            useState & useRef
          </Link>

          <Link className="btn btn-outline-primary" to="/clock">
            Clock
          </Link>

          <Link className="btn btn-outline-primary" to="/manual-validation">
            Manual Validation
          </Link>

          <Link className="btn btn-outline-primary" to="/library-validation">
            Library Validation
          </Link>

          <Link className="btn btn-outline-primary" to="/employees">
            Employees
          </Link>

          <Link className="btn btn-outline-primary" to="/students">
            Students
          </Link>
        </div>

        <Routes>
          <Route path="/" element={<FunctionComponent />} />
          <Route path="/conditional" element={<Conditional />} />
          <Route path="/list" element={<List />} />
          <Route path="/nested" element={<NestedComponent />} />
          <Route path="/counter" element={<Counter />} />
          <Route path="/state-ref" element={<StateRef />} />
          <Route path="/clock" element={<DigitalClock />} />
          <Route path="/manual-validation" element={<ManualValidation />} />
          <Route path="/library-validation" element={<LibraryValidation />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/students" element={<Students />} />
        </Routes>

      </div>
    </div>
  )
}

export default App