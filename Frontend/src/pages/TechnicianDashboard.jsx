import React from "react";
import { useEffect, useState } from "react";
import {
  getAllBookings,
  uploadReport,
  updateBookingStatus,
} from "../api/bookingApi";
import DashboardLayout from "../components/DashboardLayout";
import "../components/PatientDashboard.css";

export default function TechnicianDashboard() {
  const [bookings, setBookings] = useState([]);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [uploading, setUploading] = useState({});
  const [updating, setUpdating] = useState({});

  useEffect(() => {
    getAllBookings()
      .then(res => setBookings(res.data))
      .catch(() => setBookings([]));
  }, []);

  const counts = {
    ALL: bookings.length,
    COMPLETED: bookings.filter(b => b.status === "COMPLETED").length,
    BOOKED: bookings.filter(b => b.status === "BOOKED").length,
    IN_PROGRESS: bookings.filter(b => b.status === "IN_PROGRESS").length,
  };

  const markCompleted = async (bookingId) => {
    setUpdating(prev => ({ ...prev, [bookingId]: true }));
    try {
      await updateBookingStatus(bookingId, "COMPLETED");
      setBookings(prev =>
        prev.map(b =>
          b.id === bookingId ? { ...b, status: "COMPLETED" } : b
        )
      );
    } catch {
      alert("Failed to update status");
    }
    setUpdating(prev => {
      const c = { ...prev };
      delete c[bookingId];
      return c;
    });
  };

  const handleUpload = async (bookingId, file) => {
    if (!file) return;
    setUploading(prev => ({ ...prev, [bookingId]: "uploading" }));
    try {
      await uploadReport(bookingId, file);
      setUploading(prev => ({ ...prev, [bookingId]: "done" }));
    } catch {
      setUploading(prev => ({ ...prev, [bookingId]: "error" }));
    }
    setTimeout(() => {
      setUploading(prev => {
        const c = { ...prev };
        delete c[bookingId];
        return c;
      });
    }, 2000);
  };

  const filteredBookings = bookings.filter(b => {
    const matchesStatus = statusFilter === "ALL" || b.status === statusFilter;
    const matchesSearch = b.user?.name.toLowerCase().includes(search.toLowerCase()) ||
      b.labTest.testName.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <DashboardLayout userRole="TECHNICIAN">
      <div className="patient-dashboard">
        {/* Header */}
        <div className="dashboard-header">
          <h1 className="dashboard-title">Technician Dashboard</h1>
          <div className="header-actions">
            <input
              type="text"
              className="search-input"
              placeholder="Search patient or test..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Main Grid */}
        <div className="dashboard-grid">
          {/* Overview Card */}
          <div className="overview-card">
            <div className="overview-header">
              <h2 className="overview-title">All Bookings</h2>
              <select
                className="overview-filter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="ALL">All Status</option>
                <option value="BOOKED">Booked</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="COMPLETED">Completed</option>
              </select>
            </div>

            {/* Stats Row */}
            <div className="overview-stats">
              <div className="stat-mini">
                <div className="stat-mini-label">Total Bookings</div>
                <div className="stat-mini-value">
                  {counts.ALL}
                  <span className="stat-mini-unit">Tests</span>
                </div>
              </div>
              <div className="stat-mini">
                <div className="stat-mini-label">In Progress</div>
                <div className="stat-mini-value">
                  {counts.IN_PROGRESS}
                  <span className="stat-mini-unit">Tests</span>
                </div>
              </div>
              <div className="stat-mini">
                <div className="stat-mini-label">Completed</div>
                <div className="stat-mini-value">
                  {counts.COMPLETED}
                  <span className="stat-mini-unit">Tests</span>
                </div>
              </div>
            </div>
          </div>

          {/* Featured Card */}
          <div className="featured-card">
            <div className="featured-icon">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="8.5" cy="7" r="4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="20" y1="8" x2="20" y2="14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="23" y1="11" x2="17" y2="11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div className="featured-title">Patients</div>
            <div className="featured-value">
              {new Set(bookings.map(b => b.user?.id)).size}
              <span className="featured-unit"> Total</span>
            </div>
          </div>
        </div>

        {/* Bookings List */}
        <div style={{ marginTop: '32px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#2D2A45', marginBottom: '20px' }}>
            Recent Bookings
          </h2>

          <div className="activity-grid">
            {filteredBookings.length === 0 && (
              <div className="empty-state" style={{ gridColumn: '1 / -1' }}>
                <p>No bookings found</p>
              </div>
            )}

            {filteredBookings.slice(0, 6).map(booking => {
              const uploadState = uploading[booking.id];
              const isUpdating = updating[booking.id];

              return (
                <div key={booking.id} className="activity-card">
                  <div style={{ marginBottom: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <h3 className="activity-title" style={{ marginBottom: 0 }}>
                        {booking.labTest.testName}
                      </h3>
                      <span style={{
                        padding: '4px 12px',
                        borderRadius: '12px',
                        fontSize: '11px',
                        fontWeight: '600',
                        background: booking.status === 'COMPLETED' ? '#dcfce7' :
                          booking.status === 'IN_PROGRESS' ? '#ede9fe' : '#fef3c7',
                        color: booking.status === 'COMPLETED' ? '#166534' :
                          booking.status === 'IN_PROGRESS' ? '#5b21b6' : '#92400e'
                      }}>
                        {booking.status}
                      </span>
                    </div>

                    <div className="activity-meta" style={{ marginBottom: '8px' }}>
                      <span className="activity-label">Patient</span>
                      <span className="activity-value">{booking.user?.name || 'Unknown'}</span>
                    </div>

                    <div className="activity-meta">
                      <span className="activity-label">Slot</span>
                      <span className="activity-value">{booking.slotTime}</span>
                    </div>
                  </div>

                  {booking.status !== "COMPLETED" && (
                    <button
                      onClick={() => markCompleted(booking.id)}
                      disabled={isUpdating}
                      style={{
                        width: '100%',
                        padding: '10px',
                        borderRadius: '12px',
                        border: 'none',
                        background: 'linear-gradient(135deg, #4CAF50, #45a049)',
                        color: '#ffffff',
                        fontWeight: '600',
                        fontSize: '13px',
                        cursor: isUpdating ? 'not-allowed' : 'pointer',
                        marginBottom: '8px',
                        opacity: isUpdating ? 0.6 : 1
                      }}
                    >
                      {isUpdating ? "Updating..." : "Mark Completed"}
                    </button>
                  )}

                  <label style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: '12px',
                    border: '2px dashed #d4d1e3',
                    background: uploadState === 'done' ? '#dcfce7' : '#ffffff',
                    color: uploadState === 'done' ? '#166534' : '#6B5D9F',
                    fontWeight: '600',
                    fontSize: '13px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    transition: 'all 0.3s ease'
                  }}>
                    <input
                      type="file"
                      hidden
                      onChange={e => handleUpload(booking.id, e.target.files[0])}
                      accept=".pdf"
                    />
                    {uploadState === "uploading" && <span>⏳ Uploading...</span>}
                    {uploadState === "done" && <span>✔ Report Uploaded</span>}
                    {!uploadState && <span>📄 Upload Report</span>}
                  </label>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
