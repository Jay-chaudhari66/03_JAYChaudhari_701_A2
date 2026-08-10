function List() {
  const students = ['Jay', 'Rahul', 'Amit', 'Priya', 'Neha']

  return (
    <div className="card">
      <div className="card-body">
        <h2>Student List</h2>

        <ul>
          {students.map((student, index) => (
            <li key={index}>{student}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default List