import axios from 'axios';
import { useEffect, useState } from 'react';
import './index.css';

const API_URL = 'http://localhost:5000/students';

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL);
      setStudents(res.data);
    } catch (err) {
      console.error("Error fetching students:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !age) return;

    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, { name, email, age });
        setEditingId(null);
      } else {
        await axios.post(API_URL, { name, email, age });
      }
      setName('');
      setEmail('');
      setAge('');
      fetchStudents();
    } catch (err) {
      console.error("Error saving student:", err);
    }
  };

  const handleEdit = (student) => {
    setEditingId(student.id);
    setName(student.name);
    setEmail(student.email);
    setAge(student.age);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchStudents();
      } catch (err) {
        console.error("Error deleting student:", err);
      }
    }
  };

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <form onSubmit={handleSubmit} className="form-group">
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />
        <button type="submit" className="btn-primary">
          {editingId ? 'Update Student' : 'Add Student'}
        </button>
        {editingId && (
          <button
            type="button"
            className="btn-edit"
            onClick={() => {
              setEditingId(null);
              setName('');
              setEmail('');
              setAge('');
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <div className="student-list">
        {loading ? (
          <div className="loading">Loading students...</div>
        ) : students.length === 0 ? (
          <div className="loading">No students found. Add one above!</div>
        ) : (
          students.map((student, index) => (
            <div key={student.id} className="student-card" style={{ animationDelay: `${index * 0.05}s` }}>
              <div className="student-info">
                <h3>{student.name}</h3>
                <p>{student.email} • {student.age} years old</p>
              </div>
              <div className="actions">
                <button className="btn-edit" onClick={() => handleEdit(student)}>Edit</button>
                <button className="btn-delete" onClick={() => handleDelete(student.id)}>Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
