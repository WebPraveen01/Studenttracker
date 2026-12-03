import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [name, setName] = useState('')
const [age, setAge] = useState('')
const [grade, setGrade] = useState('')
const [students, setStudents] = useState([])


const handleRemove =(id)=>{
  setStudents(students.filter((student)=>student.id !==id))

}

const handleSubmit =(e)=>{
  e.preventDefault();
  const newStudent ={
    id:Date.now(),
    name:name,
    age:age,
    grade:grade
  }
  setStudents([...students,newStudent])
  setName('')
  setAge('')
  setGrade('')

}
const handleClear =()=>{
  setName('')
  setAge('')
  setGrade('')
}

  return (
    <>
      <div className="container">
        <h1>Student Entry Form</h1>

        <p>Add students and review the list below.</p>
        <form onSubmit={handleSubmit}>
          <div>
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="e.g. MS Dhoni"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label>Age</label>
            <input
              type="number"
              name="age"
              placeholder="e.g. 14"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </div>
          <div>
            <label>Grade</label>
            <select
              name="grade"
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
            >
              <option value="">Select grade</option>
              <option value="Grade 1">Grade 1</option>
              <option value="Grade 2">Grade 2</option>
              <option value="Grade 3">Grade 3</option>
              <option value="Grade 4">Grade 4</option>
              <option value="Grade 5">Grade 5</option>
              <option value="Grade 6">Grade 6</option>
              <option value="Grade 7">Grade 7</option>
              <option value="Grade 8">Grade 8</option>
              <option value="Grade 9">Grade 9</option>
              <option value="Grade 10">Grade 10</option>
            </select>
          </div>

          <button type="submit">Add Student</button>
          <button type="reset" onClick={handleClear}>
            Clear
          </button>
        </form>
        <div className="student-list">
          <h2>Student List</h2>
          {students.length === 0 ? (
            <p>No students added yet.</p>
          ) : (
            students.map((student) => (
              <div key={student.id} className="student-item">
                <h3>{student.name}</h3>
                <p>Age:{student.age}</p>
                <p>Grade:{student.grade}</p>
                <button onClick={() => handleRemove(student.id)}>Remove</button>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}

export default App
