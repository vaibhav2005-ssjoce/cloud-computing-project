import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Plus, Trash2, Edit2, Loader, CheckCircle, XCircle } from 'lucide-react';

const AdminDashboard = () => {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showRoomForm, setShowRoomForm] = useState(false);
  const [newRoom, setNewRoom] = useState({ roomNumber: '', type: '', price: '', description: '', amenities: '' });
  const [image, setImage] = useState(null);
  const { user } = useAuth();

  const fetchStatus = async () => {
    try {
      const roomRes = await axios.get('http://localhost:5000/api/rooms');
      const bookingRes = await axios.get('http://localhost:5000/api/bookings', {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setRooms(roomRes.data);
      setBookings(bookingRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatus();
  }, []);

  const handleRoomSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('roomNumber', newRoom.roomNumber);
    formData.append('type', newRoom.type);
    formData.append('price', newRoom.price);
    formData.append('description', newRoom.description);
    formData.append('amenities', JSON.stringify(newRoom.amenities.split(',').map(s => s.trim())));
    if (image) formData.append('image', image);

    try {
      await axios.post('http://localhost:5000/api/rooms', formData, {
        headers: { 
          Authorization: `Bearer ${user.token}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      setShowRoomForm(false);
      fetchStatus();
      setNewRoom({ roomNumber: '', type: '', price: '', description: '', amenities: '' });
      setImage(null);
    } catch (err) {
      alert('Failed to add room');
    }
  };

  const handleBookingUpdate = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/api/bookings/${id}/status`, { status }, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      fetchStatus();
    } catch (err) {
      alert('Update failed');
    }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '5rem' }}><Loader className="loading-spinner" /></div>;

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <h1>Admin Dashboard</h1>
        <button onClick={() => setShowRoomForm(!showRoomForm)} className="btn btn-primary">
          <Plus size={20} /> {showRoomForm ? 'Close Form' : 'Add Room'}
        </button>
      </div>

      {showRoomForm && (
        <div className="glass-card" style={{ padding: '2rem', marginBottom: '3rem' }}>
          <h3>Add New Room</h3>
          <form onSubmit={handleRoomSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '1.5rem' }}>
            <div className="input-group">
              <label>Room Number</label>
              <input 
                type="text" className="input-block" 
                value={newRoom.roomNumber} 
                onChange={(e) => setNewRoom({...newRoom, roomNumber: e.target.value})} 
                required 
              />
            </div>
            <div className="input-group">
              <label>Room Type</label>
              <input 
                type="text" className="input-block" 
                value={newRoom.type} 
                onChange={(e) => setNewRoom({...newRoom, type: e.target.value})} 
                placeholder="e.g. Deluxe Suite"
                required 
              />
            </div>
            <div className="input-group">
              <label>Price per Night ($)</label>
              <input 
                type="number" className="input-block" 
                value={newRoom.price} 
                onChange={(e) => setNewRoom({...newRoom, price: e.target.value})} 
                required 
              />
            </div>
            <div className="input-group">
              <label>Amenities (comma separated)</label>
              <input 
                type="text" className="input-block" 
                value={newRoom.amenities} 
                onChange={(e) => setNewRoom({...newRoom, amenities: e.target.value})} 
                placeholder="WiFi, TV, AC"
              />
            </div>
            <div className="input-group" style={{ gridColumn: 'span 2' }}>
              <label>Description</label>
              <textarea 
                className="input-block" 
                value={newRoom.description} 
                onChange={(e) => setNewRoom({...newRoom, description: e.target.value})}
                rows="3"
              ></textarea>
            </div>
            <div className="input-group" style={{ gridColumn: 'span 2' }}>
              <label>Room Image (Cloud Storage)</label>
              <input 
                type="file" className="input-block" 
                onChange={(e) => setImage(e.target.files[0])} 
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ gridColumn: 'span 2' }}>Add Room</button>
          </form>
        </div>
      )}

      <div style={{ display: 'grid', gap: '2rem' }}>
        <section className="glass-card" style={{ padding: '1.5rem' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Manage Bookings</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>
                  <th style={{ padding: '1rem' }}>User</th>
                  <th style={{ padding: '1rem' }}>Room</th>
                  <th style={{ padding: '1rem' }}>Check In</th>
                  <th style={{ padding: '1rem' }}>Total</th>
                  <th style={{ padding: '1rem' }}>Status</th>
                  <th style={{ padding: '1rem' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(b => (
                  <tr key={b._id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '1rem' }}>{b.user?.name}</td>
                    <td style={{ padding: '1rem' }}>{b.room?.roomNumber}</td>
                    <td style={{ padding: '1rem' }}>{new Date(b.checkIn).toLocaleDateString()}</td>
                    <td style={{ padding: '1rem' }}>${b.totalPrice}</td>
                    <td style={{ padding: '1rem' }}>
                      <span className={`badge badge-${b.status}`}>
                        {b.status}
                      </span>
                    </td>
                    <td style={{ padding: '1rem', display: 'flex', gap: '0.5rem' }}>
                      {b.status === 'pending' && (
                        <>
                          <button onClick={() => handleBookingUpdate(b._id, 'approved')} className="btn btn-primary" style={{ padding: '0.4rem' }}><CheckCircle size={16} /></button>
                          <button onClick={() => handleBookingUpdate(b._id, 'cancelled')} className="btn btn-secondary" style={{ padding: '0.4rem', color: 'red' }}><XCircle size={16} /></button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="glass-card" style={{ padding: '1.5rem' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>All Rooms</h3>
          <div className="grid">
            {rooms.map(r => (
              <div key={r._id} style={{ display: 'flex', gap: '1rem', padding: '1rem', border: '1px solid #e2e8f0', borderRadius: '0.5rem' }}>
                <img src={r.image} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px' }} alt="" />
                <div>
                  <p style={{ fontWeight: 600 }}>{r.roomNumber} - {r.type}</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>${r.price}/night</p>
                  <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem' }}><Edit2 size={12} /></button>
                    <button className="btn btn-secondary" style={{ padding: '0.25rem 0.5rem', color: 'red' }}><Trash2 size={12} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminDashboard;
