import React, { useState, useContext } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { AuthContext } from '../context/AuthContext';

const INITIAL_QUESTIONS = [
  {
    id: 1,
    text: "How to start learning DSA effectively?",
    user: "Anonymous",
    role: "student",
    encourage: 10,
    discourage: 2,
    answers: [
      {
        text: "Start with basics and practice daily. Data structures like arrays and linked lists are foundational.",
        role: "staff"
      }
    ]
  }
];

const QA = () => {
  const { user } = useContext(AuthContext) || { user: null };
  // Fallback to 'student' if no user context is provided for smooth functioning
  const currentUserRole = user?.role || 'student';
  const currentUserName = user?.name || 'Student';

  const [questions, setQuestions] = useState(INITIAL_QUESTIONS);
  const [showForm, setShowForm] = useState(false);
  
  // New question form state
  const [newQuestionText, setNewQuestionText] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  
  // Expanded question state
  const [expandedId, setExpandedId] = useState(null);
  
  // Answer input state mapped by question id
  const [answerInputs, setAnswerInputs] = useState({});

  // Reaction state (mapping: qId -> 'encourage' | 'discourage')
  const [userReactions, setUserReactions] = useState({});

  const handleAskQuestion = (e) => {
    e.preventDefault();
    if (currentUserRole === 'staff') {
      alert("Staff cannot post questions.");
      return;
    }
    if (!newQuestionText.trim()) return;
    
    const newQ = {
      id: Date.now(),
      text: newQuestionText,
      user: isAnonymous ? "Anonymous" : currentUserName,
      role: "student",
      encourage: 0,
      discourage: 0,
      answers: []
    };
    
    setQuestions([newQ, ...questions]);
    setNewQuestionText('');
    setIsAnonymous(false);
    setShowForm(false);
  };

  const handlePostAnswer = (qId) => {
    if (currentUserRole !== 'staff') {
      alert("Only staff can post answers.");
      return;
    }
    const answerText = answerInputs[qId];
    if (!answerText?.trim()) return;
    
    const newAnswer = {
      text: answerText,
      role: "staff"
    };
    
    const updatedQuestions = questions.map(q => {
      if (q.id === qId) {
        return { ...q, answers: [...q.answers, newAnswer] };
      }
      return q;
    });
    
    setQuestions(updatedQuestions);
    setAnswerInputs({ ...answerInputs, [qId]: '' });
  };

  const handleReact = (qId, type) => {
    if (currentUserRole === 'staff') {
      alert("Staff cannot react to questions.");
      return;
    }

    const currentReaction = userReactions[qId];
    if (currentReaction === type) return; // Prevent multiple clicks on the same reaction

    setQuestions(questions.map(q => {
      if (q.id === qId) {
        let newEncourage = q.encourage;
        let newDiscourage = q.discourage;
        
        // Remove previous reaction if switched
        if (currentReaction === 'encourage') newEncourage--;
        if (currentReaction === 'discourage') newDiscourage--;
        
        // Add new reaction
        if (type === 'encourage') newEncourage++;
        if (type === 'discourage') newDiscourage++;

        return { ...q, encourage: newEncourage, discourage: newDiscourage };
      }
      return q;
    }));
    
    setUserReactions({ ...userReactions, [qId]: type });
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <Navbar title="Community Q&A" />
        
        <div className="content-surface animate-fade-in">
          <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
            <div>
                <h3>College Community</h3>
                <p style={{ color: 'var(--text-muted)' }}>Discuss academic & college issues safely.</p>
            </div>
            {currentUserRole !== 'staff' && (
              <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
                {showForm ? 'Cancel' : 'Post a Question'}
              </button>
            )}
          </header>

          {/* ASK QUESTION FORM */}
          {showForm && currentUserRole !== 'staff' && (
            <div className="glass-card animate-fade-in" style={{ padding: '30px', marginBottom: '40px', border: '1px solid var(--primary)' }}>
              <form onSubmit={handleAskQuestion}>
                <textarea 
                  placeholder="What is your question?" 
                  className="glass-card" style={{ width: '100%', padding: '15px', minHeight: '100px', marginBottom: '15px', color: 'white', resize: 'vertical' }}
                  value={newQuestionText} 
                  onChange={(e) => setNewQuestionText(e.target.value)} 
                  required
                />
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                  <input 
                    type="checkbox" 
                    id="anonymous-check"
                    checked={isAnonymous}
                    onChange={(e) => setIsAnonymous(e.target.checked)}
                    style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                  />
                  <label htmlFor="anonymous-check" style={{ color: 'var(--text-main)', cursor: 'pointer', userSelect: 'none' }}>Post Anonymously</label>
                </div>

                <div style={{ padding: '10px 15px', background: 'rgba(234, 179, 8, 0.1)', borderLeft: '4px solid #eab308', borderRadius: '4px', marginBottom: '20px' }}>
                  <p style={{ color: '#fef08a', fontSize: '0.85rem', margin: 0 }}>
                    ⚠️ <strong>Warning:</strong> Your identity is hidden from others but visible to admin if rules are violated.
                  </p>
                </div>

                <button type="submit" className="btn btn-primary">
                  Submit Question
                </button>
              </form>
            </div>
          )}

          {/* QUESTIONS FEED */}
          <div className="question-list" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {questions.map(q => (
              <div key={q.id} className="glass-card" style={{ padding: '25px', border: expandedId === q.id ? '1px solid var(--primary)' : '1px solid var(--glass-border)', transition: 'border-color 0.3s' }}>
                <div onClick={() => setExpandedId(expandedId === q.id ? null : q.id)} style={{ cursor: 'pointer' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px', gap: '15px' }}>
                    <h3 style={{ fontSize: '1.25rem', margin: 0, lineHeight: '1.4' }}>{q.text}</h3>
                    <span style={{ background: 'rgba(99,102,241,0.1)', color: 'var(--primary)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '600', whiteSpace: 'nowrap' }}>
                      {q.answers.length} {q.answers.length === 1 ? 'Answer' : 'Answers'}
                    </span>
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                      Posted by <strong style={{ color: 'var(--text-main)' }}>{q.user}</strong>
                    </div>
                    
                    {/* REACTIONS */}
                    <div style={{ display: 'flex', gap: '15px' }} onClick={(e) => e.stopPropagation()}>
                      <button 
                        onClick={() => handleReact(q.id, 'encourage')}
                        disabled={currentUserRole === 'staff'}
                        style={{ 
                          background: userReactions[q.id] === 'encourage' ? 'rgba(34, 197, 94, 0.2)' : 'rgba(255,255,255,0.05)',
                          border: userReactions[q.id] === 'encourage' ? '1px solid #22c55e' : '1px solid transparent',
                          padding: '6px 12px', borderRadius: '20px', cursor: currentUserRole === 'staff' ? 'not-allowed' : 'pointer',
                          color: userReactions[q.id] === 'encourage' ? '#4ade80' : 'var(--text-main)',
                          transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '8px'
                        }}>
                        👍 {q.encourage}
                      </button>
                      <button 
                        onClick={() => handleReact(q.id, 'discourage')}
                        disabled={currentUserRole === 'staff'}
                        style={{ 
                          background: userReactions[q.id] === 'discourage' ? 'rgba(244, 63, 94, 0.2)' : 'rgba(255,255,255,0.05)',
                          border: userReactions[q.id] === 'discourage' ? '1px solid #f43f5e' : '1px solid transparent',
                          padding: '6px 12px', borderRadius: '20px', cursor: currentUserRole === 'staff' ? 'not-allowed' : 'pointer',
                          color: userReactions[q.id] === 'discourage' ? '#fb7185' : 'var(--text-main)',
                          transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '8px'
                        }}>
                        👎 {q.discourage}
                      </button>
                    </div>
                  </div>
                </div>

                {/* ANSWERS SECTION (Expanded) */}
                {expandedId === q.id && (
                  <div className="answers-section animate-fade-in" style={{ marginTop: '25px', borderTop: '1px solid var(--glass-border)', paddingTop: '20px' }}>
                    
                    <h4 style={{ marginBottom: '20px', color: 'var(--text-muted)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '700' }}>Answers</h4>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '25px' }}>
                      {q.answers.length === 0 ? (
                        <div style={{ padding: '20px', textAlign: 'center', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px dashed rgba(255,255,255,0.1)' }}>
                           <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>No answers yet.</p>
                        </div>
                      ) : (
                        q.answers.map((ans, i) => (
                          <div key={i} className="glass-card" style={{ 
                            padding: '20px', 
                            background: ans.role === 'staff' ? 'rgba(56, 189, 248, 0.05)' : 'rgba(255,255,255,0.02)',
                            borderLeft: ans.role === 'staff' ? '4px solid #38bdf8' : '1px solid var(--glass-border)',
                            borderRadius: '12px'
                          }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                              {ans.role === 'staff' && (
                                <span style={{ background: '#38bdf8', color: '#0f172a', padding: '3px 8px', borderRadius: '6px', fontSize: '0.7rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                                  Staff
                                </span>
                              )}
                              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '500' }}>
                                Faculty/Staff Response
                              </span>
                            </div>
                            <p style={{ fontSize: '1rem', lineHeight: '1.6', color: 'var(--text-main)', margin: 0 }}>{ans.text}</p>
                          </div>
                        ))
                      )}
                    </div>

                    {/* ADD ANSWER FORM (STAFF ONLY) */}
                    {currentUserRole === 'staff' && (
                      <div style={{ display: 'flex', gap: '15px', alignItems: 'stretch' }}>
                         <input 
                           type="text" placeholder="Write your official response..." 
                           className="glass-card" style={{ flex: 1, padding: '15px 20px', fontSize: '0.95rem', color: 'white', border: '1px solid rgba(255,255,255,0.1)', outline: 'none' }}
                           value={answerInputs[q.id] || ''}
                           onChange={(e) => setAnswerInputs({ ...answerInputs, [q.id]: e.target.value })}
                           onKeyDown={(e) => {
                             if (e.key === 'Enter') {
                               e.preventDefault();
                               handlePostAnswer(q.id);
                             }
                           }}
                         />
                         <button onClick={() => handlePostAnswer(q.id)} className="btn btn-primary" style={{ padding: '0 25px', fontWeight: '600' }}>
                           Post Answer
                         </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default QA;
