import { useEffect, useState } from 'react'

function Students() {
  const [students, setStudents] = useState([])
  const [search, setSearch] = useState('')
  const [semester, setSemester] = useState('')
  const [division, setDivision] = useState('')
  const [gender, setGender] = useState('')

  useEffect(() => {
    fetch('/students.json')
      .then((response) => response.json())
      .then((data) => {
        setStudents(data)
      })
  }, [])

  const filteredStudents = students.filter((student) => {
    return (
      student.firstname.toLowerCase().includes(search.toLowerCase()) &&
      (semester === '' || student.semester === semester) &&
      (division === '' || student.div === division) &&
      (gender === '' || student.gender === gender)
    )
  })

  return (
    <div>
      <h2>Student List</h2>

      <div className="row mb-3">

        <div className="col-md-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search firstname"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <select
            className="form-select"
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
          >
            <option value="">All Semester</option>
            <option value="1">Semester 1</option>
            <option value="2">Semester 2</option>
            <option value="3">Semester 3</option>
          </select>
        </div>

        <div className="col-md-3">
          <select
            className="form-select"
            value={division}
            onChange={(e) => setDivision(e.target.value)}
          >
            <option value="">All Division</option>
            <option value="A">Division A</option>
            <option value="B">Division B</option>
            <option value="C">Division C</option>
          </select>
        </div>

        <div className="col-md-3">
          <select
            className="form-select"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="">All Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>

      </div>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Semester</th>
            <th>Division</th>
            <th>Gender</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.firstname}</td>
              <td>{student.lastname}</td>
              <td>{student.semester}</td>
              <td>{student.div}</td>
              <td>{student.gender}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Students