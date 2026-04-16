import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Loader, Calendar, CreditCard, ChevronRight } from 'lucide-react';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/bookings/my', {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setBookings(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchBookings();
  }, [user]);

  if (loading) return <div style={{ textAlign: 'center', padding: '5rem' }}><Loader className="loading-spinner" /></div>;

  return (
    <div className="container">
      <h1 style={{ marginBottom: '2rem' }}>My Reservations</h1>

      {bookings.length === 0 ? (
        <div className="glass-card" style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          <p>You haven't made any bookings yet.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          {bookings.map(b => (
            <div key={b._id} className="glass-card" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                <img 
                  src={b.room?.image || 'https://via.placeholder.com/150'} 
                  alt="" 
                  style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: '0.75rem' }} 
                />
                <div>
                  <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{b.room?.type} - {b.room?.roomNumber}</h3>
                  <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Calendar size={16} /> 
                      {new Date(b.checkIn).toLocaleDateString()} - {new Date(b.checkOut).toLocaleDateString()}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <CreditCard size={16} /> 
                      Total: ${b.totalPrice}
                    </span>
                  </div>
                  <div style={{ marginTop: '1rem' }}>
                    <span className={`badge badge-${b.status}`}>
                      Status: {b.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
              <ChevronRight size={24} style={{ color: '#cbd5e1' }} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
