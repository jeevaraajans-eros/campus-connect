import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import '../styles/GPACalculator.css';

const GRADE_POINTS = {
  'O': 10,
  'A+': 9,
  'A': 8,
  'B+': 7,
  'B': 6,
  'C': 5,
  'U': 0,
  '': 0
};

const GPACalculator = () => {
  const [subjects, setSubjects] = useState([
    { id: 1, name: '', grade: '' },
    { id: 2, name: '', grade: '' },
    { id: 3, name: '', grade: '' },
  ]);
  const [gpa, setGpa] = useState(0);

  const [semesters, setSemesters] = useState([
    { id: 1, gpa: '' },
    { id: 2, gpa: '' },
  ]);
  const [cgpa, setCgpa] = useState(0);

  // Calculate GPA
  useEffect(() => {
    const validSubjects = subjects.filter(s => s.grade !== '');
    if (validSubjects.length === 0) {
      setGpa(0);
      return;
    }
    const totalPoints = validSubjects.reduce((acc, curr) => acc + GRADE_POINTS[curr.grade], 0);
    setGpa((totalPoints / validSubjects.length).toFixed(2));
  }, [subjects]);

  // Calculate CGPA
  useEffect(() => {
    const validSemesters = semesters.filter(s => s.gpa !== '' && !isNaN(s.gpa));
    if (validSemesters.length === 0) {
      setCgpa(0);
      return;
    }
    const totalGpa = validSemesters.reduce((acc, curr) => acc + parseFloat(curr.gpa), 0);
    setCgpa((totalGpa / validSemesters.length).toFixed(2));
  }, [semesters]);

  const addSubject = () => {
    setSubjects([...subjects, { id: Date.now(), name: '', grade: '' }]);
  };

  const removeSubject = (id) => {
    setSubjects(subjects.filter(s => s.id !== id));
  };

  const updateSubject = (id, field, value) => {
    setSubjects(subjects.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const addSemester = () => {
    setSemesters([...semesters, { id: Date.now(), gpa: '' }]);
  };

  const removeSemester = (id) => {
    setSemesters(semesters.filter(s => s.id !== id));
  };

  const updateSemester = (id, value) => {
    setSemesters(semesters.map(s => s.id === id ? { ...s, gpa: value } : s));
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <Navbar title="GPA & CGPA Calculator" />
        
        <div className="content-surface animate-fade-in">

        <div className="calculator-grid">
          {/* GPA Section */}
          <section className="calc-card glass-card">
            <div className="card-header">
              <h2>Semester GPA</h2>
              <button className="btn-secondary" onClick={addSubject}>+ Add Subject</button>
            </div>
            
            <div className="subjects-list">
              {subjects.map((subject, index) => (
                <div key={subject.id} className="subject-row">
                  <span className="row-num">{index + 1}</span>
                  <input 
                    type="text" 
                    placeholder="Subject Name" 
                    value={subject.name}
                    onChange={(e) => updateSubject(subject.id, 'name', e.target.value)}
                  />
                  <select 
                    value={subject.grade}
                    onChange={(e) => updateSubject(subject.id, 'grade', e.target.value)}
                  >
                    <option value="">Grade</option>
                    {Object.keys(GRADE_POINTS).filter(k => k !== '').map(g => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                  <button className="btn-remove" onClick={() => removeSubject(subject.id)}>×</button>
                </div>
              ))}
            </div>

            <div className="result-area">
              <div className="result-label">Calculated GPA</div>
              <div className="result-value accent-text">{gpa}</div>
            </div>
          </section>

          {/* CGPA Section */}
          <section className="calc-card glass-card">
            <div className="card-header">
              <h2>Overall CGPA</h2>
              <button className="btn-secondary" onClick={addSemester}>+ Add Semester</button>
            </div>

            <div className="semesters-list">
              {semesters.map((sem, index) => (
                <div key={sem.id} className="semester-row">
                  <span className="row-num">Sem {index + 1}</span>
                  <input 
                    type="number" 
                    step="0.01"
                    min="0"
                    max="10"
                    placeholder="Enter GPA" 
                    value={sem.gpa}
                    onChange={(e) => updateSemester(sem.id, e.target.value)}
                  />
                  <button className="btn-remove" onClick={() => removeSemester(sem.id)}>×</button>
                </div>
              ))}
            </div>

            <div className="result-area">
              <div className="result-label">Overall CGPA</div>
              <div className="result-value secondary-text">{cgpa}</div>
            </div>
          </section>
        </div>

        <section className="grade-scale glass-card">
          <h3>Grade Reference</h3>
          <div className="scale-grid">
            {Object.entries(GRADE_POINTS).filter(([k]) => k !== '').map(([grade, point]) => (
              <div key={grade} className="scale-item">
                <span className="scale-grade">{grade}</span>
                <span className="scale-point">{point}</span>
              </div>
            ))}
          </div>
        </section>
        </div>
      </main>
    </div>
  );
};

export default GPACalculator;
