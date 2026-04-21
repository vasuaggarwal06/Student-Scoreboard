import { useState } from 'react'
import './AddStudentForm.css'

function AddStudentForm({ onAddStudent }) {
  const [name, setName] = useState('')
  const [score, setScore] = useState('')
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const newErrors = {}
    if (!name.trim()) {
      newErrors.name = 'Student name is required.'
    } else if (name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters.'
    }

    const parsedScore = parseInt(score, 10)
    if (score === '') {
      newErrors.score = 'Score is required.'
    } else if (isNaN(parsedScore) || parsedScore < 0 || parsedScore > 100) {
      newErrors.score = 'Score must be between 0 and 100.'
    }

    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    onAddStudent({ name: name.trim(), score: parseInt(score, 10) })

    // Clear form
    setName('')
    setScore('')
    setErrors({})

    // Flash success
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 1800)
  }

  return (
    <div className="form-wrapper">
      <div className="form-header">
        <span className="form-label">Add New Student</span>
        {submitted && (
          <span className="form-success-toast">✓ Student added!</span>
        )}
      </div>

      <form className="add-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className={`field-group ${errors.name ? 'has-error' : ''}`}>
            <label htmlFor="student-name" className="field-label">
              Full Name
            </label>
            <input
              id="student-name"
              type="text"
              className="field-input"
              placeholder="e.g. Priya Sharma"
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                if (errors.name) setErrors((prev) => ({ ...prev, name: '' }))
              }}
              autoComplete="off"
            />
            {errors.name && (
              <span className="field-error">{errors.name}</span>
            )}
          </div>

          <div className={`field-group ${errors.score ? 'has-error' : ''}`}>
            <label htmlFor="student-score" className="field-label">
              Score <span className="field-hint">(0–100)</span>
            </label>
            <input
              id="student-score"
              type="number"
              className="field-input"
              placeholder="e.g. 78"
              min="0"
              max="100"
              value={score}
              onChange={(e) => {
                setScore(e.target.value)
                if (errors.score) setErrors((prev) => ({ ...prev, score: '' }))
              }}
            />
            {errors.score && (
              <span className="field-error">{errors.score}</span>
            )}
          </div>

          <div className="form-submit">
            <button type="submit" className="btn-submit">
              + Add Student
            </button>
          </div>
        </div>

        {/* Live preview */}
        {name.trim() && score !== '' && !isNaN(parseInt(score)) && (
          <div className="form-preview">
            <span className="preview-label">Preview:</span>
            <span className="preview-name">{name.trim()}</span>
            <span className="preview-score">{score}/100</span>
            <span
              className={`preview-status ${
                parseInt(score) >= 40 ? 'preview-pass' : 'preview-fail'
              }`}
            >
              {parseInt(score) >= 40 ? 'Pass' : 'Fail'}
            </span>
          </div>
        )}
      </form>
    </div>
  )
}

export default AddStudentForm
