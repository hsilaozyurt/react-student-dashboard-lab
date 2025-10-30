
import React from 'react';


function StudentControls({ filter, setFilter, search, setSearch, sortDir, setSortDir }) {
  
 
  const toggleSort = () => {
    setSortDir(prev => prev === 'high-low' ? 'low-high' : 'low-high'); 
  };

  return (
    <div className="controls"> 
    
      <div className="filters">
        {['all', 'pass', 'fail'].map((f) => (
          <button
            key={f}
        
            className={`filter-btn ${filter === f ? 'active' : ''}`} 
            onClick={() => setFilter(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <input 
        type="text"
        className="input search" 
        placeholder="Search by name" 
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

  
      <button 
        className="btn sort-btn" 
        onClick={toggleSort}
      >
        Sort: {sortDir === 'high-low' ? 'High Low' : 'Low High'}
      </button>
    </div>
  );
}

export default StudentControls;