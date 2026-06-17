import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import '../styles/Notes.css';

const NOTES_DATA = {
  "Sem 1": [
    {
      name: "Engineering Mathematics I",
      units: [
        { title: "Unit 1: Differential Calculus", file: "math_u1.pdf" },
        { title: "Unit 2: Integral Calculus", file: "math_u2.pdf" },
        { title: "Unit 3: Multiple Integrals", file: "math_u3.pdf" }
      ],
      pyqs: [
        { label: "2023_May (Regular)", file: "math_23_may.pdf" },
        { label: "2024_Jan (Arrear)", file: "math_24_jan.pdf" }
      ]
    },
    {
      name: "Engineering Physics",
      units: [
        { title: "Unit 1: Laser & Fiber Optics", file: "phy_u1.pdf" },
        { title: "Unit 2: Quantum Physics", file: "phy_u2.pdf" }
      ],
      pyqs: [
        { label: "2023_Dec (Regular)", file: "phy_23_dec.pdf" }
      ]
    }
  ],
  "Sem 2": [
    {
      name: "Data Structures",
      units: [
        { title: "Unit 1: Linear Data Structures", file: "ds_u1.pdf" },
        { title: "Unit 2: Tree Structures", file: "ds_u2.pdf" }
      ],
      pyqs: [
        { label: "2024_June", file: "ds_24_june.pdf" }
      ]
    }
  ],
  "Sem 3": [],
  "Sem 4": []
};

const SEMESTERS = ["Sem 1", "Sem 2", "Sem 3", "Sem 4", "Sem 5", "Sem 6", "Sem 7", "Sem 8"];

const Notes = () => {
  const [selectedSem, setSelectedSem] = useState("Sem 1");
  const [selectedSubjectIdx, setSelectedSubjectIdx] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");

  const currentSubjects = NOTES_DATA[selectedSem] || [];
  
  // Filter subjects based on search term
  const filteredSubjects = currentSubjects.filter(sub => 
    sub.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    sub.units.some(u => u.title.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const activeSubject = filteredSubjects[selectedSubjectIdx] || filteredSubjects[0];

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <Navbar title="Academic Notes Hub" />
        
        <div className="content-surface animate-fade-in">
          <header className="notes-hub-header">
            <div className="sem-toggle glass-card">
              {SEMESTERS.map(sem => (
                <button 
                  key={sem} 
                  className={`sem-btn ${selectedSem === sem ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedSem(sem);
                    setSelectedSubjectIdx(0);
                  }}
                >
                  {sem}
                </button>
              ))}
            </div>

            <div className="search-bar-container glass-card">
              <span className="search-icon">🔍</span>
              <input 
                type="text" 
                placeholder="Search subjects or unit titles..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </header>

          <div className="notes-explorer">
            {/* LEFT SIDE: SUBJECTS */}
            <aside className="subject-sidebar glass-card">
              <h3>Subjects</h3>
              <div className="subject-list">
                {filteredSubjects.length > 0 ? (
                  filteredSubjects.map((sub, idx) => (
                    <button 
                      key={idx}
                      className={`subject-tab ${activeSubject?.name === sub.name ? 'active' : ''}`}
                      onClick={() => setSelectedSubjectIdx(idx)}
                    >
                      {sub.name}
                      <span className="unit-count">{sub.units.length} Units</span>
                    </button>
                  ))
                ) : (
                  <p className="no-data">No subjects found</p>
                )}
              </div>
            </aside>

            {/* RIGHT SIDE: CONTENT */}
            <div className="content-panel">
              {activeSubject ? (
                <>
                  <section className="units-section">
                    <div className="section-header">
                      <h3>📚 Unit-wise Notes</h3>
                      <p>{activeSubject.name}</p>
                    </div>
                    <div className="units-grid">
                      {activeSubject.units.map((unit, idx) => (
                        <div key={idx} className="note-card glass-card">
                          <div className="card-icon">📄</div>
                          <div className="card-info">
                            <h4>{unit.title}</h4>
                            <div className="card-actions">
                              <button className="btn-icon">👁️ View</button>
                              <button className="btn-primary-small">📥 Download</button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="pyq-section">
                    <div className="section-header">
                      <h3>📅 Previous Year Questions</h3>
                    </div>
                    <div className="pyq-grid">
                      {activeSubject.pyqs.map((pyq, idx) => (
                        <div key={idx} className="pyq-card glass-card">
                          <div className="pyq-info">
                            <span className="year-label">{pyq.label}</span>
                            <div className="card-actions">
                              <button className="btn-icon">👁️</button>
                              <button className="btn-secondary-small">Download</button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </>
              ) : (
                <div className="empty-state glass-card">
                  <p>Select a semester and subject to view notes</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Notes;
