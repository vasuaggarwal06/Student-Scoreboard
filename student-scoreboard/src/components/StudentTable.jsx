import StudentRow from './StudentRow'
import './StudentTable.css'

function StudentTable({ students, onUpdateScore }) {
  if (students.length === 0) {
    return (
      <div className="table-empty">
        <div className="empty-icon">📋</div>
        <p className="empty-title">No students yet</p>
        <p className="empty-sub">Add a student using the form below to get started.</p>
      </div>
    )
  }

  return (
    <div className="table-wrapper">
      <div className="table-header-bar">
        <span className="table-header-label">Student Records</span>
        <span className="table-count">{students.length} enrolled</span>
      </div>
      <div className="table-scroll">
        <table className="scoreboard-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Student Name</th>
              <th>Score / 100</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <StudentRow
                key={student.id}
                student={student}
                onUpdateScore={onUpdateScore}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default StudentTable
