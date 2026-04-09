import React, { useState, useEffect } from 'react';
import './Calendar.css';

// Holiday data mapping
const HOLIDAYS = {
  "1-1": "New Year's Day",
  "1-19": "MLK Day",
  "2-14": "Valentine's Day",
  "12-25": "Christmas",
};

const Calendar = () => {
  // Persistence: Load notes from localStorage on startup 
  const [viewDate, setViewDate] = useState(new Date(2022, 0, 1)); 
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [notes, setNotes] = useState(() => localStorage.getItem('calendarNotes') || "");
  const [isFlipped, setIsFlipped] = useState(false);

  // Sync notes to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('calendarNotes', notes);
  }, [notes]);

  const currentMonth = viewDate.getMonth();
  const currentYear = viewDate.getFullYear();
  const monthName = viewDate.toLocaleString('default', { month: 'long' }).toUpperCase();

  // Dynamic Grid Calculations
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const startDayOffset = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1; // Align to MON [cite: 10]
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  const handleFlipNavigation = (direction) => {
    setIsFlipped(true); // Trigger "Real" Page Flip animation [cite: 37]
    setTimeout(() => {
      setViewDate(new Date(currentYear, currentMonth + direction, 1));
      setIsFlipped(false);
    }, 600);
  };

  const handleDateClick = (day) => {
    const clickedDate = new Date(currentYear, currentMonth, day);
    // Range Selection Logic [cite: 28, 29]
    if (!startDate || (startDate && endDate)) {
      setStartDate(clickedDate);
      setEndDate(null);
    } else if (clickedDate < startDate) {
      setStartDate(clickedDate);
    } else if (clickedDate.getTime() !== startDate.getTime()) {
      setEndDate(clickedDate);
    }
  };

  return (
    <div className="wall-container">
      {/* Wall Aesthetic Nail [cite: 26] */}
      <div className="calendar-nail"></div>
      
      <div className={`calendar-page ${isFlipped ? 'flipping' : ''}`}>
        {/* Top Hero Section [cite: 7, 27] */}
        <div className="hero-section">
          <img 
            src={`https://picsum.photos/seed/${currentMonth}-${currentYear}/1000/500`} 
            alt="Monthly Landscape" 
            className="hero-img"
          />
          <div className="month-tag">
            <span className="year-text">{currentYear}</span>
            <h2 className="month-text">{monthName}</h2>
          </div>
          {/* Creative Liberty: Toggle Flip Mode [cite: 36, 37] */}
          <button className="flip-mode-btn" onClick={() => setIsFlipped(!isFlipped)}>
            {isFlipped ? "DROP PAGE" : "LIFT PAGE"}
          </button>
        </div>

        {/* Premium Control Hinge */}
        <div className="calendar-controls">
          <button className="nav-ring" onClick={() => handleFlipNavigation(-1)}>
            <span className="arrow">❮</span>
            <span className="nav-label">PREV</span>
          </button>
          
          <div className="hinge-dots">
            {[...Array(5)].map((_, i) => <span key={i}></span>)}
          </div>

          <button className="nav-ring" onClick={() => handleFlipNavigation(1)}>
            <span className="nav-label">NEXT</span>
            <span className="arrow">❯</span>
          </button>
        </div>

        <div className="calendar-inner">
          {/* Integrated Notes Section [cite: 6, 30] */}
          <aside className="notes-sidebar">
            <h3 className="notes-label">Monthly Memos</h3>
            <div className="paper-lines">
              <textarea 
                placeholder="Notes auto-save..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </aside>

          {/* Date Grid [cite: 4, 10] */}
          <main className="date-grid-area">
            <div className="weekday-row">
              {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map(d => (
                <div key={d} className="weekday-label">{d}</div>
              ))}
            </div>
            <div className="days-container">
              {[...Array(startDayOffset)].map((_, i) => <div key={`e-${i}`} className="day-cell empty" />)}
              {[...Array(daysInMonth)].map((_, i) => {
                const day = i + 1;
                const holiday = HOLIDAYS[`${currentMonth + 1}-${day}`];
                const thisDate = new Date(currentYear, currentMonth, day);
                
                let dayClass = "day-cell";
                if (startDate?.getTime() === thisDate.getTime()) dayClass += " selected start";
                if (endDate?.getTime() === thisDate.getTime()) dayClass += " selected end";
                if (startDate && endDate && thisDate > startDate && thisDate < endDate) dayClass += " in-range";

                return (
                  <div 
                    key={day} 
                    className={dayClass} 
                    onClick={() => handleDateClick(day)}
                    title={holiday || ""} 
                  >
                    <span className="num-val">{day}</span>
                    {holiday && <span className="holiday-dot"></span>}
                  </div>
                );
              })}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Calendar;