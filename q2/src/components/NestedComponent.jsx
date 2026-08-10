function Box(props) {
  return (
    <div className="card mb-3">
      <div className="card-body">
        {props.children}
      </div>
    </div>
  )
}

function StudentDetails() {
  return (
    <div>
      <h2>Children Example</h2>

      <Box>
        <h4>Student Information</h4>
        <p>Name: Jay</p>
        <p>Course: MSc IT</p>
      </Box>

      <Box>
        <p>This content is passed using children.</p>
      </Box>
    </div>
  )
}

export default StudentDetails