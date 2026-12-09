
import { useEffect, useState } from 'react'
import './App.css'

type Student = {
  id: number
  name: string
  email: string
  course: string
  year: string
}

function App() {
const [students, setStudents] = useState<Student[]>(() => {
  const savedStudents = localStorage.getItem('students')
  return savedStudents ? JSON.parse(savedStudents) as Student[] : []
})
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [course, setCourse] = useState('')
  const [year, setYear] = useState('')
  const [search, setSearch] = useState('')
  const [editingId, setEditingId] = useState<number | null>(null)
useEffect(() => {
  localStorage.setItem('students', JSON.stringify(students))
}, [students])
  const saveStudent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!name.trim() || !email.trim() || !course || !year) {
      alert('Please fill in all fields')
      return
    }

    if (editingId !== null) {
      setStudents(students.map(student =>
        student.id === editingId
          ? { ...student, name, email, course, year }
          : student
      ))
      setEditingId(null)
    } else {
      setStudents([...students, {
        id: Date.now(),
        name,
        email,
        course,
        year
      }])
    }

    setName('')
    setEmail('')
    setCourse('')
    setYear('')
  }

  const editStudent = (student: Student) => {
    setName(student.name)
    setEmail(student.email)
    setCourse(student.course)
    setYear(student.year)
    setEditingId(student.id)
  }

  const deleteStudent = (id: number) => {
    setStudents(students.filter(student => student.id !== id))
  }

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="app">
      <header className="header">
        <h1>Student Management System</h1>
        <p>Manage student registrations easily</p>
      </header>

      <section className="stats">
        <div className="stat-card">
          <h3>Total Students</h3>
          <h2>{students.length}</h2>
        </div>
        <div className="stat-card">
          <h3>Registered Courses</h3>
          <h2>{new Set(students.map(s => s.course)).size}</h2>
        </div>
      </section>

      <section className="form-card">
        <h2>{editingId !== null ? 'Edit Student' : 'Register New Student'}</h2>

        <form onSubmit={saveStudent}>
          <input
            placeholder="Student Name"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <select value={course} onChange={e => setCourse(e.target.value)} required>
            <option value="">Select Course</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Information Technology">Information Technology</option>
            <option value="Cybersecurity">Cybersecurity</option>
            <option value="Artificial Intelligence">Artificial Intelligence</option>
          </select>

          <select value={year} onChange={e => setYear(e.target.value)} required>
            <option value="">Select Year</option>
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
            <option value="4th Year">4th Year</option>
          </select>

          <button type="submit">
            {editingId !== null ? 'Update Student' : 'Register Student'}
          </button>
        </form>
      </section>

      <section className="table-card">
        <h2>Student Records</h2>

        <input
          className="search"
          placeholder="Search by name or email..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Year</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map(student => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.course}</td>
                  <td>{student.year}</td>
                  <td>
                    <button className="edit-btn" onClick={() => editStudent(student)}>
                      Edit
                    </button>
                    <button className="delete-btn" onClick={() => deleteStudent(student.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan={5}>No students registered yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export default App
