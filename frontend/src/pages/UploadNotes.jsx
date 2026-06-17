import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { staffAPI } from '../services/api';

const UploadNotes = () => {
  const [formData, setFormData] = useState({
    title: '',
    subjectId: '',
    classId: '' // We will omit this or provide a mock since class system isn't fully set up
  });
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleFile = (e) => setFile(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file || !formData.title || !formData.subjectId) {
      setMsg('Please fill all fields and select a file.');
      return;
    }

    const uploadData = new FormData();
    uploadData.append('noteFile', file);
    uploadData.append('title', formData.title);
    uploadData.append('subjectId', formData.subjectId);
    if(formData.classId) uploadData.append('classId', formData.classId);

    setLoading(true);
    try {
      const res = await staffAPI.uploadNotes(uploadData);
      setMsg('Notes uploaded successfully!');
      setFormData({ title: '', subjectId: '', classId: '' });
      setFile(null);
    } catch (err) {
      setMsg(err.response?.data?.msg || 'Error uploading notes.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <Navbar title="Upload Notes" />
        <div className="content-surface animate-fade-in">
          <div className="glass-card" style={{ padding: '40px', maxWidth: '600px', margin: '0 auto' }}>
            <h2>Upload Study Material</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>Share PDFs or documents with students.</p>
            
            {msg && (
              <div className="glass-card" style={{ padding: '15px', border: '1px solid var(--primary)', color: 'white', marginBottom: '20px' }}>
                {msg}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px' }}>Title</label>
                <input type="text" name="title" onChange={handleChange} value={formData.title} placeholder="e.g. Chapter 1: Intro" className="glass-card" style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', color: 'white' }} />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px' }}>Subject Code</label>
                <input type="text" name="subjectId" onChange={handleChange} value={formData.subjectId} placeholder="e.g. CS101" className="glass-card" style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', color: 'white' }} />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px' }}>Target Class ID (Optional)</label>
                <input type="text" name="classId" onChange={handleChange} value={formData.classId} placeholder="Target class ID if known" className="glass-card" style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', color: 'white' }} />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '8px' }}>Document (PDF/Doc)</label>
                <input type="file" onChange={handleFile} className="glass-card" style={{ width: '100%', padding: '12px', background: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)' }} />
              </div>

              <button type="submit" className="btn btn-primary" style={{ marginTop: '10px' }} disabled={loading}>
                {loading ? 'Uploading...' : 'Upload Notes'}
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UploadNotes;
