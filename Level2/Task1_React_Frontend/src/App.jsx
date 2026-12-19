
import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import StudentCard from './components/StudentCard';

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/students/')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Unable to load students');
        }
        return response.json();
      })
      .then((data) => {
        setStudents(data);
      })
      .catch((error) => {
        console.error(error);
        setError('Unable to connect to Django API.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <Navbar />

      <main className="container">
        <StudentCard
          title="Total Students"
          value={students.length}
        />

        {error && <p className="error-message">{error}</p>}

        <StudentForm
          onStudentAdded={(newStudent) =>
            setStudents((previousStudents) => [
              ...previousStudents,
              newStudent,
            ])
          }
        />

       <StudentList
  students={students}
  loading={loading}
  onStudentDeleted={(id) =>
    setStudents((previousStudents) =>
      previousStudents.filter((student) => student.id !== id)
    )
  }
/>
      </main>
    </div>
  );
}

export default App;
