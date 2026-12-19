
import { useState } from 'react';

function StudentForm({ onStudentAdded }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState('');
  const [age, setAge] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const student = {
      name,
      email,
      course,
      age: Number(age),
    };

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/api/students/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(student),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to add student');
      }

      const newStudent = await response.json();

      onStudentAdded(newStudent);

      setName('');
      setEmail('');
      setCourse('');
      setAge('');

      alert('Student added successfully!');
    } catch (error) {
      console.error(error);
      alert('Unable to add student. Please check the backend.');
    }
  };

  return (
    <div className="student-form">
      <h3>Add New Student</h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter student email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Enter course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Enter age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />

        <button type="submit">Add Student</button>
      </form>
    </div>
  );
}

export default StudentForm;
