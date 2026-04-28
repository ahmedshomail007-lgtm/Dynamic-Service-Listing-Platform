import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams } from 'react-router-dom';
import axios from 'axios';

// --- MAIN LISTING COMPONENT ---
const ServicesList = ({ services, loading }) => {
  if (loading) return <div className="loader">Loading Services...</div>;
  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Premium Services</h1>
      <div style={styles.grid}>
        {services.map(s => (
          <div key={s._id} style={styles.card}>
            <span style={styles.badge}>{s.category}</span>
            <h2 style={styles.cardTitle}>{s.title}</h2>
            <p style={styles.cardDesc}>{s.description}</p>
            <div style={styles.priceTag}>Starting from {s.price}</div>
            <Link to={`/services/${s.slug}`} style={styles.button}>View Full Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- DETAILS PAGE COMPONENT ---
const ServiceDetails = () => {
  const { slug } = useParams();
  const [service, setService] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/services/${slug}`).then(res => setService(res.data));
  }, [slug]);

  if (!service) return <div className="loader">Loading...</div>;

  return (
    <div style={styles.container}>
      <Link to="/" style={styles.backLink}>← Back to Portfolio</Link>
      <div style={styles.detailsBox}>
        <h1 style={styles.detailTitle}>{service.title}</h1>
        <p style={styles.detailText}>{service.details}</p>
        
        <h3 style={{ color: '#38bdf8', marginTop: '30px' }}>Key Features:</h3>
        <ul style={styles.list}>
          {service.features.map((f, i) => <li key={i}> {f}</li>)}
        </ul>

        <div style={styles.footerRow}>
          <span style={styles.priceHighlight}>Investment: {service.price}</span>
          <button style={styles.orderBtn}>Schedule a Consultation</button>
        </div>
      </div>
    </div>
  );
};

// --- APP WRAPPER ---
export default function App() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:5000/services').then(res => {
      setServices(res.data);
      setLoading(false);
    });
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<ServicesList services={services} loading={loading} />} />
        <Route path="/services/:slug" element={<ServiceDetails />} />
      </Routes>
    </Router>
  );
}

// --- PROFESSIONAL STYLING ---
const styles = {
  container: { backgroundColor: '#020617', minHeight: '100vh', color: 'white', padding: '60px 20px', fontFamily: 'Inter, sans-serif' },
  header: { textAlign: 'center', fontSize: '3.5rem', marginBottom: '60px', fontWeight: '800', letterSpacing: '-1px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px', maxWidth: '1200px', margin: '0 auto' },
  card: { backgroundColor: '#0f172a', padding: '30px', borderRadius: '24px', border: '1px solid #1e293b', transition: '0.3s transform' },
  badge: { color: '#38bdf8', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '1px', textTransform: 'uppercase' },
  cardTitle: { fontSize: '1.6rem', margin: '15px 0' },
  cardDesc: { color: '#94a3b8', lineHeight: '1.6', marginBottom: '20px' },
  priceTag: { fontSize: '0.9rem', color: '#10b981', marginBottom: '20px', fontWeight: '600' },
  button: { display: 'block', textAlign: 'center', backgroundColor: '#3b82f6', color: 'white', padding: '12px', borderRadius: '12px', textDecoration: 'none', fontWeight: 'bold' },
  detailsBox: { maxWidth: '800px', margin: '40px auto', backgroundColor: '#0f172a', padding: '50px', borderRadius: '32px', border: '1px solid #1e293b' },
  backLink: { color: '#38bdf8', textDecoration: 'none', fontWeight: '600' },
  detailTitle: { fontSize: '3rem', marginBottom: '20px' },
  detailText: { color: '#cbd5e1', lineHeight: '1.8', fontSize: '1.15rem' },
  list: { listStyle: 'none', padding: 0, marginTop: '15px', color: '#94a3b8' },
  footerRow: { marginTop: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  priceHighlight: { fontSize: '1.5rem', fontWeight: 'bold', color: '#10b981' },
  orderBtn: { backgroundColor: '#3b82f6', color: 'white', border: 'none', padding: '15px 30px', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold' }
};