import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Home as HomeIcon, MapPin, Star, Loader } from 'lucide-react';

const Home = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/rooms');
        setRooms(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRooms();
  }, []);

  const handleBook = async (room) => {
    if (!user) {
      alert('Please login to book a room');
      return;
    }
    try {
      const checkIn = new Date();
      const checkOut = new Date();
      checkOut.setDate(checkOut.getDate() + 1);

      await axios.post('http://localhost:5000/api/bookings', {
        room: room._id,
        checkIn,
        checkOut,
        totalPrice: room.price
      }, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      alert('Room booked successfully! Admin will approve it soon.');
      // Refresh rooms? Or just show a success message
    } catch (err) {
      alert(err.response?.data?.message || 'Booking failed');
    }
  };

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
      <Loader className="loading-spinner" />
    </div>
  );

  return (
    <div className="container">
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>Find your next stay</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Luxurious rooms at affordable prices across the globe.</p>
      </header>

      <div className="grid">
        {rooms.map((room) => (
          <div key={room._id} className="glass-card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ height: '200px', backgroundColor: '#e2e8f0', position: 'relative' }}>
              {room.image ? (
                <img src={room.image} alt={room.type} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', color: 'var(--text-muted)' }}>
                  <HomeIcon size={48} opacity={0.3} />
                </div>
              )}
              <div style={{ position: 'absolute', top: '1rem', right: '1rem' }}>
                <span className={`badge ${room.isAvailable ? 'badge-success' : 'badge-error'}`}>
                  {room.isAvailable ? 'Available' : 'Booked'}
                </span>
              </div>
            </div>
            
            <div style={{ padding: '1.5rem', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{room.type} - {room.roomNumber}</h3>
                <span style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '1.2rem' }}>${room.price}<span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500 }}>/night</span></span>
              </div>
              
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem', flexGrow: 1 }}>{room.description}</p>
              
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                {room.amenities.map((item, idx) => (
                  <span key={idx} style={{ fontSize: '0.75rem', background: '#f1f5f9', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>{item}</span>
                ))}
              </div>

              <button 
                className="btn btn-primary" 
                style={{ width: '100%' }}
                disabled={!room.isAvailable}
                onClick={() => handleBook(room)}
              >
                {room.isAvailable ? 'Book Now' : 'Currently Unavailable'}
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {rooms.length === 0 && (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
          <p>No rooms available at the moment.</p>
        </div>
      )}
    </div>
  );
};

export default Home;
