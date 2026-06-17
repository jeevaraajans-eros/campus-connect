import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

import carouselEvents from '../data/localEvents';

const EventCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-change every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselEvents.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? carouselEvents.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % carouselEvents.length);
  };

  const { user, token } = useContext(AuthContext) || {};
  const [registeredEventIds, setRegisteredEventIds] = useState([]);
  const [enrollLoading, setEnrollLoading] = useState(false);
  const [enrollError, setEnrollError] = useState(null);

  // Fetch student's registered events on mount
  useEffect(() => {
    if (!user?.id) return;
    const fetchRegistrations = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/events/my-registrations', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const ids = res.data.map((e) => e.id);
        setRegisteredEventIds(ids);
      } catch (err) {
        console.error('Failed to load registrations', err);
      }
    };
    fetchRegistrations();
  }, [user?.id, token]);

  const handleEnroll = async () => {
    if (!user?.id) return;
    setEnrollLoading(true);
    setEnrollError(null);
    try {
      await axios.post(
        `http://localhost:5000/api/events/register/${activeEvent.id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setRegisteredEventIds((prev) => [...prev, activeEvent.id]);
    } catch (err) {
      setEnrollError(err.response?.data?.msg || 'Enrollment failed');
    } finally {
      setEnrollLoading(false);
    }
  };

  const activeEvent = carouselEvents[currentIndex];
  const isEnrolled = registeredEventIds.includes(activeEvent?.id);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
      {/* ── CAROUSEL ── */}
      <div style={{ 
        position: 'relative', 
        width: '100%', 
        height: '500px', 
        borderRadius: '20px', 
        overflow: 'hidden',
        boxShadow: '0 10px 30px -10px rgba(0,0,0,0.6)',
        border: '1px solid var(--glass-border)'
      }}>
        {/* Images and Gradients */}
        {carouselEvents.map((event, index) => (
          <div 
            key={event.id}
            style={{
              position: 'absolute',
              top: 0, left: 0,
              width: '100%', height: '100%',
              opacity: index === currentIndex ? 1 : 0,
              transition: 'opacity 0.8s ease-in-out',
              zIndex: index === currentIndex ? 1 : 0,
            }}
          >
            <div style={{
              position: 'absolute',
              top: 0, left: 0,
              width: '100%', height: '100%',
              background: '#0a0f1d', // Dark background for letterboxing
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <img 
                src={event.image} 
                alt={event.title} 
                style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} 
              />
            </div>
            <div style={{
              position: 'absolute', bottom: 0, left: 0,
              width: '100%', height: '40%',
              background: 'linear-gradient(to top, rgba(10, 15, 29, 0.8), transparent)'
            }} />
          </div>
        ))}

        {/* Navigation Buttons */}
        <div style={{
          position: 'absolute', bottom: '20px', right: '20px',
          display: 'flex', gap: '10px', zIndex: 10
        }}>
          <button onClick={handlePrev} style={{
            width: '38px', height: '38px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)',
            backdropFilter: 'blur(5px)', border: '1px solid rgba(255,255,255,0.3)', color: 'white',
            fontSize: '1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'background 0.2s'
          }} onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.4)'}
             onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}>
            &#8592;
          </button>
          <button onClick={handleNext} style={{
            width: '38px', height: '38px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)',
            backdropFilter: 'blur(5px)', border: '1px solid rgba(255,255,255,0.3)', color: 'white',
            fontSize: '1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'background 0.2s'
          }} onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.4)'}
             onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}>
            &#8594;
          </button>
        </div>

        {/* Indicators */}
        <div style={{
          position: 'absolute', top: '20px', right: '20px',
          display: 'flex', gap: '8px', zIndex: 10
        }}>
          {carouselEvents.map((_, idx) => (
            <div
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              style={{
                width: idx === currentIndex ? '25px' : '8px',
                height: '8px', borderRadius: '4px', cursor: 'pointer',
                background: idx === currentIndex ? 'var(--primary)' : 'rgba(255,255,255,0.4)',
                transition: 'all 0.3s ease'
              }}
            />
          ))}
        </div>
      </div>

      {/* ── EVENT DETAIL CARD ── */}
      <div
        key={currentIndex}
        className="glass-card"
        style={{
          padding: '25px 30px',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '20px',
          animation: 'fadeSlideIn 0.4s ease-out'
        }}
      >
        {/* Left accent bar */}
        <div style={{
          width: '4px', minHeight: '70px', borderRadius: '4px',
          background: 'linear-gradient(to bottom, var(--primary), var(--accent))',
          flexShrink: 0
        }} />

        {/* Text content */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px', flexWrap: 'wrap' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: 'white', margin: 0 }}>
              {activeEvent.title}
            </h3>
            <div style={{ display: 'flex', gap: '8px' }}>
              <span style={{
                fontSize: '0.7rem', padding: '3px 10px', borderRadius: '20px',
                background: 'var(--primary)', color: 'white', fontWeight: '700'
              }}>
                {activeEvent.type}
              </span>
              <span style={{
                fontSize: '0.7rem', padding: '3px 10px', borderRadius: '20px',
                background: 'rgba(99, 102, 241, 0.15)', color: 'var(--primary)',
                border: '1px solid rgba(99, 102, 241, 0.3)', fontWeight: '700'
              }}>
                Event {currentIndex + 1} of {carouselEvents.length}
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
            <span style={{ fontSize: '0.9rem' }}>📅</span>
            <span style={{ fontSize: '0.9rem', color: 'var(--primary)', fontWeight: '600' }}>
              {activeEvent.date}
            </span>
          </div>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: '1.6', margin: 0 }}>
            {activeEvent.description}
          </p>
        </div>

        {/* Enroll button */}
        <div style={{ marginLeft: '12px', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
          <button
            onClick={handleEnroll}
            disabled={isEnrolled || enrollLoading}
            style={{
              padding: '8px 16px',
              background: isEnrolled ? 'var(--glass-border)' : 'var(--primary)',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: isEnrolled ? 'default' : 'pointer',
              opacity: enrollLoading ? 0.6 : 1,
              transition: 'background 0.2s'
            }}
          >
            {isEnrolled ? 'Enrolled' : enrollLoading ? 'Enrolling...' : 'Enroll'}
          </button>
          {enrollError && (
            <span style={{ color: '#f87171', fontSize: '0.85rem', marginTop: '4px' }}>{enrollError}</span>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default EventCarousel;
