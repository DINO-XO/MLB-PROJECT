import React from "react";
import { useEffect, useState } from "react";
import { getUserBookings } from "../api/bookingApi";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import "../components/PatientDashboard.css";

export default function PatientDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    getUserBookings(user.id)
      .then(res => setBookings(res.data))
      .catch(() => setBookings([]))
      .finally(() => setLoading(false));
  }, [user.id]);

  const total = bookings.length;
  const completed = bookings.filter(b => b.status === "COMPLETED").length;
  const inProgress = bookings.filter(b => b.status === "IN_PROGRESS").length;
  const booked = bookings.filter(b => b.status === "BOOKED").length;

  return (
    <DashboardLayout userRole="PATIENT">
      <div className="patient-dashboard">
        {/* Header */}
        <div className="dashboard-header">
          <h1 className="dashboard-title">Dashboard</h1>
          <div className="header-actions">
            <input
              type="text"
              className="search-input"
              placeholder="Search"
            />
            <button className="book-test-btn" onClick={() => navigate("/book")}>
              + Book Test
            </button>
          </div>
        </div>

        {/* Main Grid */}
        <div className="dashboard-grid">
          {/* Overview Card (Large Purple) */}
          <div className="overview-card">
            <div className="overview-header">
              <h2 className="overview-title">Overview</h2>
              <select className="overview-filter">
                <option>Monthly</option>
                <option>Weekly</option>
                <option>Yearly</option>
              </select>
            </div>

            {/* Chart Placeholder */}
            <div className="chart-area">
              <div className="chart-placeholder">
                Test Activity Chart
              </div>
            </div>

            {/* Stats Row */}
            <div className="overview-stats">
              <div className="stat-mini">
                <div className="stat-mini-label">Total Tests</div>
                <div className="stat-mini-value">
                  {total}
                  <span className="stat-mini-unit">Tests</span>
                </div>
              </div>
              <div className="stat-mini">
                <div className="stat-mini-label">Completed</div>
                <div className="stat-mini-value">
                  {completed}
                  <span className="stat-mini-unit">Tests</span>
                </div>
              </div>
              <div className="stat-mini">
                <div className="stat-mini-label">In Progress</div>
                <div className="stat-mini-value">
                  {inProgress}
                  <span className="stat-mini-unit">Tests</span>
                </div>
              </div>
            </div>
          </div>

          {/* Featured Card (Large Pink) */}
          <div className="featured-card">
            <div className="featured-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 11l3 3L22 4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="featured-title">My Tests</div>
            <div className="featured-value">
              {total}
              <span className="featured-unit"> Total</span>
            </div>
            <div className="featured-action">
              <button className="featured-btn" onClick={() => navigate("/book")}>
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Activity Cards */}
        <div className="activity-grid">
          {/* Booked Tests Card */}
          <div className="activity-card">
            <div className="activity-icon purple">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="activity-title">Booked Tests</h3>
            <div className="activity-meta">
              <span className="activity-label">Tests</span>
              <span className="activity-value">{booked}</span>
            </div>
            <div className="activity-progress">
              <div className="progress-bar-wrapper">
                <div
                  className="progress-bar-fill purple"
                  style={{ width: total > 0 ? `${(booked / total) * 100}%` : '0%' }}
                />
              </div>
              <div className="progress-info">
                <span>{total > 0 ? Math.round((booked / total) * 100) : 0}%</span>
                <span className="progress-time">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                    <polyline points="12 6 12 12 16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  Upcoming
                </span>
              </div>
            </div>
          </div>

          {/* In Progress Card */}
          <div className="activity-card">
            <div className="activity-icon blue">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                <polyline points="22 4 12 14.01 9 11.01" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="activity-title">In Progress</h3>
            <div className="activity-meta">
              <span className="activity-label">Tests</span>
              <span className="activity-value">{inProgress}</span>
            </div>
            <div className="activity-progress">
              <div className="progress-bar-wrapper">
                <div
                  className="progress-bar-fill blue"
                  style={{ width: total > 0 ? `${(inProgress / total) * 100}%` : '0%' }}
                />
              </div>
              <div className="progress-info">
                <span>{total > 0 ? Math.round((inProgress / total) * 100) : 0}%</span>
                <span className="progress-time">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                    <polyline points="12 6 12 12 16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  Processing
                </span>
              </div>
            </div>
          </div>

          {/* Completed Card */}
          <div className="activity-card">
            <div className="activity-icon pink">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <polyline points="20 6 9 17 4 12" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="activity-title">Completed</h3>
            <div className="activity-meta">
              <span className="activity-label">Tests</span>
              <span className="activity-value">{completed}</span>
            </div>
            <div className="activity-progress">
              <div className="progress-bar-wrapper">
                <div
                  className="progress-bar-fill pink"
                  style={{ width: total > 0 ? `${(completed / total) * 100}%` : '0%' }}
                />
              </div>
              <div className="progress-info">
                <span>{total > 0 ? Math.round((completed / total) * 100) : 0}%</span>
                <span className="progress-time">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                    <polyline points="12 6 12 12 16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  {completed} done
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
