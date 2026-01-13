import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  createBooking,
  getBookedSlots
} from "../api/bookingApi";
import DashboardLayout from "../components/DashboardLayout";
import "../components/BookTest.css";
import "../components/PatientDashboard.css";

export default function BookTest() {
  const [tests, setTests] = useState([]);
  const [selectedSlots, setSelectedSlots] = useState({});
  const [blockedSlots, setBlockedSlots] = useState({});
  const [loadingTestId, setLoadingTestId] = useState(null);

  // ✅ NEW: booking date
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) return null;

  /* LOAD TESTS */
  useEffect(() => {
    axios
      .get("https://medical-lab-booking.onrender.com/api/tests")
      .then(res => setTests(res.data))
      .catch(() => setTests([]));
  }, []);

  /* FETCH BOOKED SLOTS (DATE AWARE) */
  const loadBookedSlots = async (testId) => {
    const key = `${testId}_${selectedDate}`;
    if (blockedSlots[key]) return;

    try {
      const res = await getBookedSlots(testId, selectedDate);
      setBlockedSlots(prev => ({
        ...prev,
        [key]: res.data
      }));
    } catch {
      setBlockedSlots(prev => ({
        ...prev,
        [key]: []
      }));
    }
  };

  /* BOOK TEST */
  const bookTest = async (testId) => {
    const slotTime = selectedSlots[testId];
    if (!slotTime) {
      alert("Please select a time slot");
      return;
    }

    setLoadingTestId(testId);

    try {
      await createBooking({
        userId: user.id,
        testId,
        slotTime,
        bookingDate: selectedDate   // ✅ NEW
      });

      alert("Test booked successfully ✅");

      const key = `${testId}_${selectedDate}`;
      setBlockedSlots(prev => ({
        ...prev,
        [key]: [...(prev[key] || []), slotTime]
      }));
    } catch {
      alert("Booking failed ❌");
    } finally {
      setLoadingTestId(null);
    }
  };

  return (
    <DashboardLayout userRole={user.role}>
      <div className="dashboard-content-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 className="dashboard-title">Book Lab Test</h2>

        {/* Styled Date Picker */}
        <div className="date-picker-wrapper" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '14px', fontWeight: '600', color: '#6B5D9F' }}>Booking Date:</span>
          <input
            type="date"
            value={selectedDate}
            min={new Date().toISOString().split("T")[0]}
            onChange={e => {
              setSelectedDate(e.target.value);
              setBlockedSlots({}); // Reset slot cache on date change
            }}
            className="search-input"
            style={{ width: 'auto', padding: '10px 14px', borderRadius: '12px', border: '1px solid #d4d1e3', fontWeight: '600' }}
          />
        </div>
      </div>

      <div className="activity-cards">
        {tests.map(test => {
          const key = `${test.id}_${selectedDate}`;
          const blocked = blockedSlots[key] || [];

          return (
            <div key={test.id} className="activity-card fade-in">
              <div className="card-info">
                <div className="card-icon-container" style={{ background: 'linear-gradient(135deg, #E58B9E, #EFA8B8)' }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                </div>
                <div className="card-text">
                  <h3>{test.testName}</h3>
                  <span className="price" style={{ color: '#6B5D9F', fontWeight: '800', fontSize: '18px' }}>₹{test.price}</span>
                </div>
              </div>

              <p className="desc" style={{ color: '#6B6B83', fontSize: '14px', margin: '15px 0', minHeight: '40px' }}>{test.description}</p>

              <div className="card-footer" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <select
                  className="slot-select"
                  style={{ width: '100%', padding: '12px', borderRadius: '12px', border: '1px solid #E0E0F0', outline: 'none', background: '#F5F4F9', cursor: 'pointer' }}
                  value={selectedSlots[test.id] || ""}
                  onFocus={() => loadBookedSlots(test.id)}
                  onChange={e =>
                    setSelectedSlots(prev => ({
                      ...prev,
                      [test.id]: e.target.value
                    }))
                  }
                >
                  <option value="">Select Time Slot</option>
                  {TIME_SLOTS.map(slot => (
                    <option key={slot.value} value={slot.value} disabled={blocked.includes(slot.value)}>
                      {slot.label} {blocked.includes(slot.value) ? "(Booked)" : ""}
                    </option>
                  ))}
                </select>

                <button
                  className="action-btn"
                  disabled={loadingTestId === test.id}
                  onClick={() => bookTest(test.id)}
                  style={{
                    width: '100%',
                    background: 'linear-gradient(135deg, #6B5D9F, #8B7AB8)',
                    color: 'white',
                    border: 'none',
                    padding: '14px',
                    borderRadius: '12px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    opacity: loadingTestId === test.id ? 0.7 : 1
                  }}
                >
                  {loadingTestId === test.id ? "Booking..." : "Submit Booking"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </DashboardLayout>
  );
}

/* SLOT OPTIONS */
const TIME_SLOTS = [
  { label: "09:00 AM", value: "09:00" },
  { label: "10:00 AM", value: "10:00" },
  { label: "11:00 AM", value: "11:00" },
  { label: "12:00 PM", value: "12:00" },
  { label: "02:00 PM", value: "14:00" },
  { label: "03:00 PM", value: "15:00" },
  { label: "04:00 PM", value: "16:00" },
];
