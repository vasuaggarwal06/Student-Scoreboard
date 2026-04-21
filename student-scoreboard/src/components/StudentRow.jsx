import { useState } from 'react'
import './StudentRow.css'

function StudentRow({ student, onUpdateScore }) {
  const [editValue, setEditValue] = useState('')
  const [isEditing, setIsEditing] = useState(false)

  const isPassing = student.score >= 40

  const handleEdit = () => {
    setEditValue(student.score)
    setIsEditing(true)
  }

  const handleSave = () => {
    const parsed = parseInt(editValue, 10)
    if (isNaN(parsed) || parsed < 0 || parsed > 100) return
    onUpdateScore(student.id, parsed)
    setIsEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSave()
    if (e.key === 'Escape') setIsEditing(false)
  }

  const scorePercent = Math.min(student.score, 100)

  return (
    <tr className={`student-row ${isPassing ? 'row-pass' : 'row-fail'}`}>
      {/* Rank / ID */}
      <td className="cell-id">
        <span className="student-id">{String(student.id).padStart(2, '0')}</span>
      </td>

      {/* Name */}
      <td className="cell-name">
        <div className="student-name">{student.name}</div>
      </td>

      {/* Score + Progress */}
      <td className="cell-score">
        <div className="score-group">
          <span className="score-number">{student.score}</span>
          <div className="score-bar-track">
            <div
              className={`score-bar-fill ${isPassing ? 'fill-pass' : 'fill-fail'}`}
              style={{ width: `${scorePercent}%` }}
            />
          </div>
        </div>
      </td>

      {/* Status */}
      <td className="cell-status">
        <span className={`status-pill ${isPassing ? 'pill-pass' : 'pill-fail'}`}>
          {isPassing ? '✓ Pass' : '✗ Fail'}
        </span>
      </td>

      {/* Edit */}
      <td className="cell-action">
        {isEditing ? (
          <div className="edit-group">
            <input
              className="score-input"
              type="number"
              min="0"
              max="100"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
            />
            <button className="btn btn-save" onClick={handleSave}>Save</button>
            <button className="btn btn-cancel" onClick={() => setIsEditing(false)}>✕</button>
          </div>
        ) : (
          <button className="btn btn-edit" onClick={handleEdit}>Edit</button>
        )}
      </td>
    </tr>
  )
}

export default StudentRow
