import React from 'react';
import Calendar from './Calendar';
import './App.css';

function App() {
  return (
    <div className="App">
      {/* Container for the overall page layout */}
      <header className="app-header">
        <h1>Frontend Engineering Challenge</h1>
        <p>Interactive Wall Calendar Component</p>
      </header>
      
      <main className="calendar-viewport">
        <Calendar />
      </main>

      <footer className="app-footer">
        <p>Built for Frontend Internship Assessment</p>
      </footer>
    </div>
  );
}

export default App;