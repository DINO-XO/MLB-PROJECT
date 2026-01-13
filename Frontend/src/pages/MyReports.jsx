import React from "react";
import { useEffect, useState } from "react";
import { getUserBookings } from "../api/bookingApi";
import { downloadReport } from "../api/reportApi";
import DashboardLayout from "../components/DashboardLayout";
import "../components/PatientDashboard.css";

export default function MyReports() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    getUserBookings(user.id)
      .then(res => setBookings(res.data))
      .catch(() => setBookings([]))
      .finally(() => setLoading(false));
  }, [user?.id]);

  if (!user) return null;

  return (
    <DashboardLayout userRole={user.role}>
      <div className="dashboard-content-header">
        <h2 className="dashboard-title">My Reports</h2>
      </div>

      <div className="activity-cards">
        {loading && (
          [1, 2, 3].map(i => (
            <div key={i} className="activity-card skeleton">
              <div className="skeleton-content" style={{ height: '120px' }}></div>
            </div>
          ))
        )}

        {!loading && bookings.map(b => (
          <div key={b.id} className="activity-card fade-in">
            <div className="card-info">
              <div className="card-icon-container" style={{ background: 'linear-gradient(135deg, #6B5D9F, #8B7AB8)' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                </svg>
              </div>
              <div className="card-text">
                <h3>{b.labTest.testName}</h3>
                <span className={`status-badge ${b.status?.toLowerCase()}`}>
                  {b.status}
                </span>
              </div>
            </div>

            <div className="card-footer" style={{ marginTop: '20px' }}>
              {b.status?.toUpperCase() === "COMPLETED" ? (
                <button
                  className="action-btn"
                  onClick={() => downloadReport(b.id)}
                  style={{ width: '100%', background: 'linear-gradient(135deg, #4CAF50, #45A049)', color: 'white', border: 'none', padding: '12px', borderRadius: '12px', fontWeight: '700', cursor: 'pointer' }}
                >
                  ⬇ Download Report
                </button>
              ) : (
                <p style={{ color: '#6B6B83', fontSize: '14px', textAlign: 'center', width: '100%' }}>
                  Report will be available once completed.
                </p>
              )}
            </div>
          </div>
        ))}

        {!loading && bookings.length === 0 && (
          <div className="no-data">
            <p>No reports found.</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
