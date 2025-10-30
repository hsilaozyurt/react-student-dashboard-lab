
import React from 'react';

function StudentItem({ student, onDelete }) {
  
  const passed = student.grade >= 60; 

  
  const itemClassName = `student-item ${passed ? 'student-pass' : 'student-fail'}`; 

  const handleDelete = () => {
    onDelete(student.id); 
  };

  return (
    <li className={itemClassName}> 
      <div style={{ display: 'flex', alignItems: 'center' }}>
      
        <span className="student-name">{student.name}</span>
        <span className="student-grade">({student.grade})</span>
        
      
        <span className="student-status">
          {passed ? 'Pass' : 'Fail'} 
        </span>
      </div>
      
     
      <button 
        className="delete-btn" 
        onClick={handleDelete} 
      >
        Delete 
      </button>
    </li>
  );
}

export default StudentItem;