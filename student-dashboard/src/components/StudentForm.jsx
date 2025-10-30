// src/components/StudentForm.jsx

import React, { useState } from 'react';

function StudentForm({ students, onAdd }) { 

  const [name, setName] = useState('');
  const [grade, setGrade] = useState('');
  const [error, setError] = useState(''); 

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(''); 

    if (name.trim() === '') {
      setError('Name cannot be empty.');
      return;
    }

    const numericGrade = Number(grade);
    if (isNaN(numericGrade) || numericGrade < 0 || numericGrade > 100) {
      setError('Grade must be a number between 0 and 100.');
      return;
    }
    
   
    const nameExists = students.some(
      (s) => s.name.toLowerCase() === name.trim().toLowerCase()
    );
    
    if (nameExists) {
      setError(`A student named "${name.trim()}" already exists.`);
      return; 
    }
    
  
    const newStudent = { 
      id: Date.now(), 
      name: name.trim(), 
      grade: numericGrade, 
    };

    onAdd(newStudent); 

    setName('');
    setGrade('');
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      
      <input 
        type="text" 
        placeholder="Name" 
        className="input" 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
      />
     
      <input 
        type="number" 
        placeholder="Grade (0-100)" 
        className="input input-grade" 
        value={grade} 
        onChange={(e) => setGrade(e.target.value)} 
        min="0"
        max="100"
      />
      <button type="submit" className="btn">Add Student</button>
      
     
      {error && <span className="form-error">{error}</span>} 
    </form>
  );
}

export default StudentForm;