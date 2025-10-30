

import React, { useState, useMemo } from 'react';
import './styles/lab-styles.css'; 
import StudentForm from './components/StudentForm';
import StudentControls from './components/StudentControls';
import StudentList from './components/StudentList';


const initialStudents = [
  { id: 1, name: 'Sıla', grade: 85},
  { id: 2, name: 'Elif', grade: 72},
  { id: 3, name: 'İrem', grade: 55},
];

function Header({ children, className }) {
  
  return <header className={className}>{children}</header>;
}

function App() {
  
  const [students, setStudents] = useState(initialStudents); 
  const [filter, setFilter] = useState('all'); 
  const [search, setSearch] = useState(''); 
  const [sortDir, setSortDir] = useState('high-low'); 

 
  const addStudent = (newStudent) => {
   
    setStudents((prevStudents) => [...prevStudents, newStudent]);
  };


  const deleteStudent = (id) => {
   
    setStudents((prevStudents) => 
      prevStudents.filter(student => student.id !== id)
    );
  };
  
  const visibleStudents = useMemo(() => {
    let list = [...students]; 

   
    
    if (filter === 'pass') {
      list = list.filter(student => student.grade >= 60); 
    } else if (filter === 'fail') {
      list = list.filter(student => student.grade < 60);
    }

   
    const lowerCaseSearch = search.trim().toLowerCase();
    if (lowerCaseSearch) {
      list = list.filter(student => 
        student.name.toLowerCase().includes(lowerCaseSearch)
      );
    }
    
   
    list.sort((a, b) => {
    
      if (sortDir === 'high-low') {
        return b.grade - a.grade;
      } else {
        return a.grade - b.grade;
      }
    });

    return list;
  }, [students, filter, search, sortDir]);

  const searchNoMatch = search.trim() && visibleStudents.length === 0;

  return (
    <div className="app">
      <Header className="header">Student Dashboard</Header>
     
      <StudentForm students={students} onAdd={addStudent} /> 
      
      <StudentControls 
        filter={filter}
        setFilter={setFilter}
        search={search}
        setSearch={setSearch}
        sortDir={sortDir}
        setSortDir={setSortDir}
      />
      
      {searchNoMatch ? (
        <p className="no-data">
          No students match "<em>{search.trim()}</em>"
        </p>
      ) : (
        
        <StudentList 
          students={visibleStudents} 
          onDelete={deleteStudent} 
        /> 
      )}
    </div>
  );
}

export default App;