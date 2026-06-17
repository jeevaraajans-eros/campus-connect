import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import '../styles/Schedule.css';

const HOLIDAYS = ["2026-05-01", "2026-05-15", "2026-05-24"];
const EVENTS = {
  "2026-05-05": "Agon 2026",
  "2026-04-30": "Brain Buzz",
  "2026-05-03": "Pre Research Day"
};

const SCHEDULE_DATA = {
  "2026-04-27": [
    { time: "09:00 - 10:00", subject: "Math", room: "A101", type: "Theory" },
    { time: "10:00 - 11:00", subject: "Physics", room: "B202", type: "Theory" },
    { time: "11:15 - 01:15", subject: "CS Lab", room: "Lab 3", type: "Practical" }
  ],
  "2026-04-28": [
    { time: "09:00 - 10:00", subject: "Software Engineering", room: "C103", type: "Theory" },
    { time: "10:00 - 11:00", subject: "Computer Networks", room: "B201", type: "Theory" }
  ],
  "2026-04-30": [
    { time: "09:00 - 01:00", subject: "Brain Buzz Training", room: "Auditorium", type: "Practical" }
  ],
  "2026-05-01": [], // Holiday
  "2026-05-04": [
    { time: "09:00 - 10:00", subject: "Machine Learning", room: "D204", type: "Theory" },
    { time: "10:00 - 12:00", subject: "ML Workshop", room: "Lab 1", type: "Practical" }
  ]
};

const Schedule = () => {
  const today = new Date();
  const [selectedDate, setSelectedDate] = useState(today.toISOString().split('T')[0]);

  // Calendar Logic
  const currentYear = 2026;
  const currentMonth = 4; // May (0-indexed 4 is May)
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  const handleDateClick = (day) => {
    const dateStr = `2026-05-${day.toString().padStart(2, '0')}`;
    setSelectedDate(dateStr);
  };

  const getScheduleForDate = (date) => {
    return SCHEDULE_DATA[date] || [];
  };

  const formatDisplayDate = (dateStr) => {
    const options = { weekday: 'long', month: 'long', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString(undefined, options);
  };

  const calendarDays = [];
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `2026-05-${d.toString().padStart(2, '0')}`;
    const isHoliday = HOLIDAYS.includes(dateStr);
    const hasEvent = EVENTS[dateStr];
    const isSelected = selectedDate === dateStr;
    const isToday = today.toISOString().split('T')[0] === dateStr;

    calendarDays.push(
      <div 
        key={d} 
        className={`calendar-day ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''} ${isHoliday ? 'holiday' : ''} ${hasEvent ? 'has-event' : ''}`}
        onClick={() => handleDateClick(d)}
      >
        <span className="day-number">{d}</span>
        <div className="day-status">
          {isHoliday ? "Holiday" : "Working Day"}
        </div>
        {hasEvent && <div className="day-event-name">{hasEvent}</div>}
      </div>
    );
  }

  const selectedSchedule = getScheduleForDate(selectedDate);

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <Navbar title="Academic Schedule" />
        
        <div className="content-surface animate-fade-in">
          {/* TOP SECTION: DAILY SCHEDULE */}
          <section className="schedule-header">
            <div className="date-info">
              <h3>{formatDisplayDate(selectedDate)}</h3>
              <p className="text-muted">Today's Schedule</p>
            </div>
            
            <div className="period-list">
              {selectedSchedule.length > 0 ? (
                selectedSchedule.map((period, idx) => (
                  <div key={idx} className="period-card glass-card">
                    <div className="period-type">{period.type}</div>
                    <div className="period-time">{period.time}</div>
                    <div className="period-details">
                      <h4 className="subject-name">{period.subject}</h4>
                      <p className="room-info">📍 {period.room}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-schedule glass-card">
                  <p>{HOLIDAYS.includes(selectedDate) ? "🌴 Public Holiday - No Classes" : "No classes scheduled for this day."}</p>
                </div>
              )}
            </div>
          </section>

          {/* BOTTOM SECTION: CALENDAR */}
          <section className="calendar-section glass-card">
            <div className="calendar-header">
              <h4>May 2026</h4>
              <div className="calendar-legend">
                <span><i className="dot holiday"></i> Holiday</span>
                <span><i className="dot event"></i> Event</span>
              </div>
            </div>
            
            <div className="calendar-grid">
              <div className="weekday">Sun</div>
              <div className="weekday">Mon</div>
              <div className="weekday">Tue</div>
              <div className="weekday">Wed</div>
              <div className="weekday">Thu</div>
              <div className="weekday">Fri</div>
              <div className="weekday">Sat</div>
              {calendarDays}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Schedule;
