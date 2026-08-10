import { useState } from 'react'

function Todo() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState([])

  const addTask = () => {
    if (task.trim() === '') {
      return
    }

    setTasks([...tasks, task])
    setTask('')
  }

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index)
    setTasks(newTasks)
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-7">

          <div className="card shadow">
            <div className="card-body">

              <h2 className="text-center mb-4">
                To Do App
              </h2>

              <div className="input-group mb-4">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter a task"
                  value={task}
                  onChange={(e) => setTask(e.target.value)}
                />

                <button
                  className="btn btn-primary"
                  onClick={addTask}
                >
                  Add
                </button>
              </div>

              {tasks.length === 0 ? (
                <p className="text-center text-secondary">
                  No tasks added yet.
                </p>
              ) : (
                <ul className="list-group">

                  {tasks.map((item, index) => (
                    <li
                      key={index}
                      className="list-group-item d-flex justify-content-between align-items-center"
                    >
                      {item}

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteTask(index)}
                      >
                        Delete
                      </button>
                    </li>
                  ))}

                </ul>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Todo