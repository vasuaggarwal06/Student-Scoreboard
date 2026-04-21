import { useState } from "react";
import Header from "./components/Header";
import StudentTable from "./components/StudentTable";
import AddStudentForm from "./components/AddStudentForm";
import "./App.css";

// Initial seed data
const initialStudents = [
  { id: 1, name: "Krishna Kumar", score: 82 },
  { id: 2, name: "Yash Verma", score: 35 },
  { id: 3, name: "Rahul Arora", score: 58 },
  { id: 4, name: "Nisha Negi", score: 91 },
  { id: 5, name: "Prachi ", score: 24 },
  { id: 6, name: "Ananya Venkat", score: 67 },
];

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [nextId, setNextId] = useState(initialStudents.length + 1);

  // Add a new student
  const handleAddStudent = ({ name, score }) => {
    const newStudent = { id: nextId, name, score };
    setStudents((prev) => [...prev, newStudent]);
    setNextId((prev) => prev + 1);
  };

  // Update score of existing student
  const handleUpdateScore = (id, newScore) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === id ? { ...student, score: newScore } : student,
      ),
    );
  };

  const passingCount = students.filter((s) => s.score >= 40).length;

  return (
    <div className="app">
      <Header studentCount={students.length} passingCount={passingCount} />
      <main className="app-main">
        <StudentTable students={students} onUpdateScore={handleUpdateScore} />
        <AddStudentForm onAddStudent={handleAddStudent} />
      </main>
    </div>
  );
}

export default App;
