import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import '../styles/StaffFinder.css';

const STAFF_DATA = [
  { id: 1, name: "Dr. Ravi Kumar", role: "Professor", department: "Computer Science", room: "A-201", email: "ravi.kumar@college.edu" },
  { id: 2, name: "Ms. Priya Sharma", role: "Assistant Professor", department: "IT", room: "B-102", email: "priya.s@college.edu" },
  { id: 3, name: "Dr. Amit Singh", role: "HOD", department: "Computer Science", room: "A-101", email: "amit.hod@college.edu" },
  { id: 4, name: "Mr. Suresh Raina", role: "Professor", department: "Electronics", room: "C-304", email: "suresh.r@college.edu" },
  { id: 5, name: "Mrs. Kavitha Murugan", role: "Associate Professor", department: "Civil Engineering", room: "E-205", email: "kavitha.m@college.edu" },
  { id: 6, name: "Dr. Vikram Seth", role: "Professor", department: "Mechanical", room: "M-105", email: "vikram.s@college.edu" },
  { id: 7, name: "Ms. Ananya Panday", role: "Lecturer", department: "IT", room: "B-201", email: "ananya.p@college.edu" },
  { id: 8, name: "Dr. S. K. Gupta", role: "Professor", department: "Mathematics", room: "S-102", email: "sk.gupta@college.edu" }
];

const StaffFinder = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDept, setSelectedDept] = useState("All");

  const departments = ["All", ...new Set(STAFF_DATA.map(s => s.department))];

  const filteredStaff = STAFF_DATA.filter(staff => {
    const matchesSearch = staff.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         staff.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = selectedDept === "All" || staff.department === selectedDept;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <Navbar title="Staff Finder" />
        
        <div className="content-surface animate-fade-in">
          <header className="finder-controls glass-card">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input 
                type="text" 
                placeholder="Search by name or department..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="filter-box">
              <label>Filter by Dept:</label>
              <select 
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
              >
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
          </header>

          <div className="staff-grid">
            {filteredStaff.length > 0 ? (
              filteredStaff.map(staff => (
                <div key={staff.id} className="staff-card glass-card">
                  <div className="staff-avatar">
                    {staff.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="staff-info">
                    <h3 className="staff-name">{staff.name}</h3>
                    <p className="staff-role">{staff.role}</p>
                    <div className="staff-meta">
                      <span className="meta-item">🏢 {staff.department}</span>
                      <span className="meta-item">📍 Room: {staff.room}</span>
                    </div>
                  </div>
                  <div className="staff-actions">
                    <a href={`mailto:${staff.email}`} className="btn-contact">Contact</a>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-results glass-card">
                <p>No staff found matching your criteria.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default StaffFinder;
