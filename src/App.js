
import React, { useState } from "react";
import './App.css'
import { BrowserRouter as Router, Route, Routes, Link, useNavigate, useLocation } from "react-router-dom";

function Home() {
  return (
    <div style={{ background: 'rgb(249,249,249)', borderRadius: '10px', padding: '30px', boxShadow: '0 2px 8px #ccc', maxWidth: '900px', margin: '30px auto' }}>
      <h1 style={{ color: '#2c3e50', fontSize: '2.5rem', marginBottom: '10px' }}>Karibu Tanzania Hotels</h1>
      <p style={{ fontSize: '1.2rem', color: '#555' }}>Book your hotel easily in Tanzania. We help you find a nice place to stay and enjoy your visit. If you need help, just contact us!</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center', marginTop: '25px' }}>
        <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80" alt="Beach View" style={{ width: '270px', height: '180px', objectFit: 'cover', borderRadius: '10px', boxShadow: '0 2px 8px #ccc' }} />
        <img src="https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=600&q=80" alt="Hotel Room" style={{ width: '270px', height: '180px', objectFit: 'cover', borderRadius: '10px', boxShadow: '0 2px 8px #ccc' }} />
        <img src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=600&q=80" alt="Waterfall" style={{ width: '270px', height: '180px', objectFit: 'cover', borderRadius: '10px', boxShadow: '0 2px 8px #ccc' }} />
        <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" alt="Tropical Beach" style={{ width: '270px', height: '180px', objectFit: 'cover', borderRadius: '10px', boxShadow: '0 2px 8px #ccc' }} />
        <img src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80" alt="Luxury Hotel" style={{ width: '270px', height: '180px', objectFit: 'cover', borderRadius: '10px', boxShadow: '0 2px 8px #ccc' }} />
      </div>
    </div>
  );
}

function BookNow() {
  const [form, setForm] = useState({ email: "", nationalId: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const confirmMsg = `Is this information correct?\n\nEmail: ${form.email}\nNational ID: ${form.nationalId}`;
    if (window.confirm(confirmMsg)) {
      navigate("/confirmation", { state: { ...form } });
    }
  };

  return (
    <div style={{ background: 'rgb(244,248,251)', borderRadius: '10px', padding: '30px', boxShadow: '0 2px 8px #b3c6e7', maxWidth: '500px', margin: '30px auto' }}>
      <h1 style={{ color: '#1a5276', fontSize: '2rem', marginBottom: '10px' }}>Book Your Room</h1>
      <p style={{ color: '#444', marginBottom: '20px' }}>Fill your details to book a hotel room in Tanzania. We will contact you soon. Karibu!</p>
      <form onSubmit={handleSubmit}>
        <label style={{ fontWeight: 'bold' }}>Your Email:</label><br />
        <input type="email" name="email" placeholder="Enter email" required value={form.email} onChange={handleChange} style={{ padding: '8px', margin: '8px 0', width: '100%', borderRadius: '5px', border: '1px solid #ccc' }} /><br />
        <label style={{ fontWeight: 'bold' }}>Your National ID:</label><br />
        <input type="text" name="nationalId" placeholder="Enter National ID" required value={form.nationalId} maxLength={12} pattern="\d{1,12}" onChange={e => { const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 12); setForm({ ...form, nationalId: value }); }} style={{ padding: '8px', margin: '8px 0', width: '100%', borderRadius: '5px', border: '1px solid #ccc' }} /><br />
        <button type="submit" style={{ background: '#2980b9', color: '#fff', padding: '10px 20px', border: 'none', borderRadius: '5px', cursor: 'pointer', marginTop: '10px' }}>Book Now</button>
      </form>
    </div>
  );
}

function Confirmation() {
  const location = useLocation();
  const { email, nationalId } = location.state || {};
  return (
    <div style={{ background: 'rgb(234,250,241)', borderRadius: '10px', padding: '30px', boxShadow: '0 2px 8px #b3e6c7', maxWidth: '500px', margin: '30px auto' }}>
      <h1 style={{ color: '#148f50', fontSize: '2rem', marginBottom: '10px' }}>Your Details</h1>
      <p style={{ color: '#444', fontSize: '1.1rem' }}>Thank you for booking! Here are your details:</p>
      <ul style={{ listStyle: 'none', padding: 0, color: '#222', fontSize: '1.1rem' }}>
        <li><strong>Email:</strong> {email}</li>
        <li><strong>National ID:</strong> {nationalId}</li>
      </ul>
      <div style={{ marginTop: '20px' }}>
        <Link to="/" style={{ color: '#148f50', textDecoration: 'underline', fontWeight: 'bold' }}>Back to Home</Link>
      </div>
    </div>
  );
}
function About() {
  return (
    <div style={{ background: 'rgb(244,248,251)', borderRadius: '10px', padding: '30px', boxShadow: '0 2px 8px #b3c6e7', maxWidth: '600px', margin: '30px auto' }}>
      <h1 style={{ color: '#1a5276', fontSize: '2rem', marginBottom: '10px' }}>About</h1>
      <p style={{ color: '#444', fontSize: '1.1rem' }}>
        Welcome! This website helps you book hotels easily in Tanzania. We love to make your stay nice and comfortable. If you have any questions or need help, please contact us. Enjoy your time in Tanzania!
      </p>
      <div style={{ marginTop: '20px' }}>
        <Link to="/" style={{ color: '#1a5276', textDecoration: 'underline', fontWeight: 'bold' }}>Back to Home</Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <nav style={{background: "rgb(221,221,221)" , padding: "10px", borderRadius: '0 0 10px 10px', boxShadow: '0 2px 6px #ccc'}}>
        <Link to="/" style={{marginRight: "15px", fontWeight: 'bold', color: '#2c3e50', textDecoration: 'none'}}>Home</Link>
        <Link to="/about" style={{marginRight: "15px", fontWeight: 'bold', color: '#b9770e', textDecoration: 'none'}}>About</Link>
        <Link to="/contact" style={{fontWeight: 'bold', color: '#1a5276', textDecoration: 'none'}}>BookNow</Link>
      </nav>
      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<BookNow />} />
          <Route path="/confirmation" element={<Confirmation />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
