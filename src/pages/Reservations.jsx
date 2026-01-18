import React, { useState } from "react";
import '../pages/Reservations.css';
import { BsSearch } from "react-icons/bs";
import { FiClock } from "react-icons/fi";
import { LuUser } from "react-icons/lu";
import { FiPhone } from "react-icons/fi";
import { MdOutlineTableBar } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import { MdOutlineEventNote } from "react-icons/md";
import { HiOutlineUserGroup } from "react-icons/hi";
import { IoCalendarOutline } from "react-icons/io5";
import { IoAddCircleOutline } from "react-icons/io5";
import { FiX } from "react-icons/fi";
import { FiAlertCircle } from "react-icons/fi";
import Burger from '../assets/images/burger.jpg';
import Ikigai from '../assets/images/ikigai.jpg';

const Reservations = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedReservation, setSelectedReservation] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmAction, setConfirmAction] = useState({ type: '', reservation: null });

  // form state
  const [formData, setFormData] = useState({
    customerName: '',
    contactNumber: '',
    guests: '',
    location: '',
    table: '',
    date: '',
    time: '',
    notes: ''
  });

  // Sample reservations data
  const [reservations, setReservations] = useState([
    {
      id: "RES001",
      customerName: "Jenice Calamungay",
      contactNumber: "09123456789",
      guests: 4,
      location: "Umbrella",
      table: "Table 3",
      date: "Jan 15, 2026",
      time: "7:00 PM",
      status: "Confirmed",
      preOrderItems: [
        { name: "Burger", price: 150, quantity: 2, image: Burger },
        { name: "Fries", price: 80, quantity: 2, image: Ikigai },
        { name: "Fries", price: 80, quantity: 2, image: Ikigai },
        { name: "Fries", price: 80, quantity: 2, image: Ikigai }
      ],
      notes: "Celebrating birthday.",
      total: 460
    },
    {
      id: "RES002",
      customerName: "Angel June Terec",
      contactNumber: "09123456789",
      guests: 6,
      location: "Hanami",
      table: "Table 2",
      date: "Jan 16, 2026",
      time: "6:30 PM",
      status: "Pending",
      preOrderItems: [
        { name: "Pizza", price: 250, quantity: 2, image: Burger }
      ],
      notes: "Birthday celebration. With cake unta hehe",
      total: 500
    },
    {
      id: "RES003",
      customerName: "Cherry Mae Inguito",
      contactNumber: "09193456789",
      guests: 2,
      location: "Kokoro",
      table: "Table 5",
      date: "Jan 14, 2026",
      time: "8:00 PM",
      status: "Completed",
      preOrderItems: [],
      notes: "Wakoy request boss.",
      total: 0
    },
    {
      id: "RES004",
      customerName: "Hannah Jane Sarigumba",
      contactNumber: "09204567890",
      guests: 8,
      location: "Hanami",
      table: "Table 12",
      date: "Jan 17, 2026",
      time: "7:30 PM",
      status: "Cancelled",
      preOrderItems: [
        { name: "Chicken Wings", price: 200, quantity: 3, image: Burger },
        { name: "Pasta", price: 180, quantity: 2, image: Ikigai }
      ],
      notes: "Corporate dinner. Need projector.",
      total: 960
    }
  ]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddReservation = () => {
    // Validate form
    if (!formData.customerName || !formData.contactNumber || !formData.guests || 
        !formData.location || !formData.table || !formData.date || !formData.time) {
      alert("Please fill in all required fields!");
      return;
    }

    // Generate new reservation ID
    const newId = `RES${String(reservations.length + 1).padStart(3, '0')}`;
    
    const newReservation = {
      id: newId,
      customerName: formData.customerName,
      contactNumber: formData.contactNumber,
      guests: parseInt(formData.guests),
      location: formData.location,
      table: formData.table,
      date: formData.date,
      time: formData.time,
      status: "Pending",
      preOrderItems: [],
      notes: formData.notes || "No special notes.",
      total: 0
    };

    setReservations([...reservations, newReservation]);
    setShowAddModal(false);
    
    // reset form
    setFormData({
      customerName: '',
      contactNumber: '',
      guests: '',
      location: '',
      table: '',
      date: '',
      time: '',
      notes: ''
    });

    alert("Reservation added successfully!");
  };

  const openConfirmModal = (actionType, reservation) => {
    setConfirmAction({ type: actionType, reservation });
    setShowConfirmModal(true);
  };

  const handleConfirmAction = () => {
    const { type, reservation } = confirmAction;
    
    setReservations(prev => prev.map(res => {
      if (res.id === reservation.id) {
        switch(type) {
          case 'confirm':
            return { ...res, status: 'Confirmed' };
          case 'decline':
            return { ...res, status: 'Cancelled' };
          case 'complete':
            return { ...res, status: 'Completed' };
          case 'cancel':
            return { ...res, status: 'Cancelled' };
          default:
            return res;
        }
      }
      return res;
    }));

    if (type === 'delete') {
      setReservations(prev => prev.filter(res => res.id !== reservation.id));
      setSelectedReservation(null);
    }

    setShowConfirmModal(false);
    setConfirmAction({ type: '', reservation: null });
  };

  const getStatusColor = (status) => {
    switch(status) {
      case "Confirmed": return "#22c55e";
      case "Pending": return "#ff6c0c";
      case "Completed": return "#3b82f6";
      case "Cancelled": return "#ef4444";
      default: return "#606069";
    }
  };

  const getConfirmModalContent = () => {
    const { type } = confirmAction;
    switch(type) {
      case 'confirm':
        return {
          title: 'Confirm Reservation',
          message: 'Are you sure you want to confirm this reservation?',
          icon: '✓',
          color: '#22c55e'
        };
      case 'decline':
        return {
          title: 'Decline Reservation',
          message: 'Are you sure you want to decline this reservation?',
          icon: '✕',
          color: '#ef4444'
        };
      case 'complete':
        return {
          title: 'Mark as Completed',
          message: 'Mark this reservation as completed?',
          icon: '✓',
          color: '#3b82f6'
        };
      case 'cancel':
        return {
          title: 'Cancel Reservation',
          message: 'Are you sure you want to cancel this reservation?',
          icon: '✕',
          color: '#ef4444'
        };
      case 'delete':
        return {
          title: 'Delete Record',
          message: 'Are you sure you want to permanently delete this reservation record?',
          icon: '🗑️',
          color: '#64748b'
        };
      default:
        return { title: '', message: '', icon: '', color: '' };
    }
  };

  const filteredReservations = activeFilter === "All" 
    ? reservations 
    : reservations.filter(reservation => reservation.status === activeFilter);

  const statusCounts = {
    all: reservations.length,
    confirmed: reservations.filter(r => r.status === "Confirmed").length,
    pending: reservations.filter(r => r.status === "Pending").length,
    completed: reservations.filter(r => r.status === "Completed").length,
    cancelled: reservations.filter(r => r.status === "Cancelled").length
  };

  return (
    <>
      <div className="reservations-wrapper">
        <div className="reservations-list-section">
          <div className="reservations-header">
            <h2>Reservations</h2>
            <div className="header-actions">
              <div className="search-wrapper">
                <BsSearch className="search-icon" />
                <input type="text" className="search" placeholder="Search reservations..." />
              </div>
              <button className="add-reservation-btn" onClick={() => setShowAddModal(true)}>
                <IoAddCircleOutline /> Add Reservation
              </button>
            </div>
          </div>

          <ul className="status-filter-list">
            <li>
              <button className={activeFilter === "All" ? "active" : ""} onClick={() => setActiveFilter("All")}>
                All <span className="badge badge-all">{statusCounts.all}</span>
              </button>
            </li>
            <li>
              <button className={activeFilter === "Confirmed" ? "active" : ""} onClick={() => setActiveFilter("Confirmed")}>
                Confirmed <span className="badge badge-confirmed">{statusCounts.confirmed}</span>
              </button>
            </li>
            <li>
              <button className={activeFilter === "Pending" ? "active" : ""} onClick={() => setActiveFilter("Pending")}>
                Pending <span className="badge badge-pending">{statusCounts.pending}</span>
              </button>
            </li>
            <li>
              <button className={activeFilter === "Completed" ? "active" : ""} onClick={() => setActiveFilter("Completed")}>
                Completed <span className="badge badge-completed">{statusCounts.completed}</span>
              </button>
            </li>
            <li>
              <button className={activeFilter === "Cancelled" ? "active" : ""} onClick={() => setActiveFilter("Cancelled")}>
                Cancelled <span className="badge badge-cancelled">{statusCounts.cancelled}</span>
              </button>
            </li>
          </ul>

          <div className="reservations-grid">
            {filteredReservations.map((reservation) => (
              <div 
                key={reservation.id} 
                className={`reservation-card ${selectedReservation?.id === reservation.id ? 'selected' : ''}`}
                onClick={() => setSelectedReservation(reservation)}
              >
                <div className="reservation-card-header">
                  <div className="reservation-id-wrapper">
                    <span className="reservation-id">{reservation.id}</span>
                    <span 
                      className="reservation-status"
                      style={{ color: getStatusColor(reservation.status) }}
                    >
                      {reservation.status}
                    </span>
                  </div>
                  <div className="reservation-datetime">
                    <IoCalendarOutline />
                    <span>{reservation.date}</span>
                  </div>
                </div>

                <div className="reservation-card-body">
                  <div className="reservation-info-row">
                    <LuUser className="info-icon" />
                    <span>{reservation.customerName}</span>
                  </div>
                  <div className="reservation-info-row">
                    <FiPhone className="info-icon" />
                    <span>{reservation.contactNumber}</span>
                  </div>
                  <div className="reservation-info-row">
                    <HiOutlineUserGroup className="info-icon" />
                    <span>{reservation.guests} guests</span>
                  </div>
                  <div className="reservation-info-row">
                    <IoLocationOutline className="info-icon" />
                    <span>{reservation.location}</span>
                  </div>
                  <div className="reservation-info-row">
                    <FiClock className="info-icon" />
                    <span>{reservation.time}</span>
                  </div>
                </div>

                <div className="reservation-card-footer">
                  <span className="preorder-count">
                    {reservation.preOrderItems.length > 0 
                      ? `${reservation.preOrderItems.length} pre-ordered items` 
                      : 'No pre-orders'}
                  </span>
                  {reservation.total > 0 && (
                    <span className="reservation-total">P {reservation.total.toFixed(2)}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="reservation-details-panel">
          {selectedReservation ? (
            <>
              <div className="reservation-details-content">
                <div className="reservation-details-header">
                  <h3>Reservation Details</h3>
                  <span 
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(selectedReservation.status) }}
                  >
                    {selectedReservation.status}
                  </span>
                </div>

                <div className="detail-section">
                  <div className="detail-row">
                    <span className="detail-label">Reservation ID</span>
                    <span className="detail-value">{selectedReservation.id}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Name</span>
                    <span className="detail-value">{selectedReservation.customerName}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Contact Number</span>
                    <span className="detail-value">{selectedReservation.contactNumber}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">No. of Guests</span>
                    <span className="detail-value">{selectedReservation.guests}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Location</span>
                    <span className="detail-value">{selectedReservation.location}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Table</span>
                    <span className="detail-value">{selectedReservation.table}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Date</span>
                    <span className="detail-value">{selectedReservation.date}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Time</span>
                    <span className="detail-value">{selectedReservation.time}</span>
                  </div>
                </div>

                <hr />

                <div className="detail-section">
                  <h4>Pre-order Items</h4>
                  {selectedReservation.preOrderItems.length > 0 ? (
                    <div className="preorder-items-list">
                      {selectedReservation.preOrderItems.map((item, index) => (
                        <div key={index} className="preorder-item">
                          <div className="preorder-item-img">
                            <img src={item.image} alt={item.name} />
                          </div>
                          <div className="preorder-item-details">
                            <span className="preorder-item-name">{item.name}</span>
                            <span className="preorder-item-price">P {item.price.toFixed(2)}</span>
                          </div>
                          <span className="preorder-item-qty">x{item.quantity}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="no-preorders">No pre-ordered items</p>
                  )}
                </div>

                <hr />

                <div className="detail-section">
                  <h4>Notes / Instructions</h4>
                  <div className="notes-box">
                    <MdOutlineEventNote className="notes-icon" />
                    <p>{selectedReservation.notes}</p>
                  </div>
                </div>

                {selectedReservation.total > 0 && (
                  <>
                    <hr />
                    <div className="detail-section">
                      <div className="detail-row total-row">
                        <span className="detail-label">Pre-order Total</span>
                        <span className="detail-value total-value">P {selectedReservation.total.toFixed(2)}</span>
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="reservation-actions">
                {selectedReservation.status === "Pending" && (
                  <>
                    <button 
                      className="action-btn confirm-btn"
                      onClick={() => openConfirmModal('confirm', selectedReservation)}
                    >
                      Confirm Reservation
                    </button>
                    <button 
                      className="action-btn cancel-btn"
                      onClick={() => openConfirmModal('decline', selectedReservation)}
                    >
                      Decline Reservation
                    </button>
                  </>
                )}
                {selectedReservation.status === "Confirmed" && (
                  <>
                    <button 
                      className="action-btn complete-btn"
                      onClick={() => openConfirmModal('complete', selectedReservation)}
                    >
                      Mark as Completed
                    </button>
                    <button 
                      className="action-btn cancel-btn"
                      onClick={() => openConfirmModal('cancel', selectedReservation)}
                    >
                      Cancel Reservation
                    </button>
                  </>
                )}
                {(selectedReservation.status === "Completed" || selectedReservation.status === "Cancelled") && (
                  <button 
                    className="action-btn delete-btn"
                    onClick={() => openConfirmModal('delete', selectedReservation)}
                  >
                    Delete Record
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="no-reservation-selected">
              <p>Select a reservation to view details</p>
            </div>
          )}
        </div>
      </div>

      {/* Add Reservation Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="add-modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="add-modal-header">
              <h2>Add New Reservation</h2>
              <button className="close-modal-btn" onClick={() => setShowAddModal(false)}>
                <FiX />
              </button>
            </div>

            <div className="add-modal-body">
              <div className="form-row">
                <div className="form-group">
                  <label>Customer Name *</label>
                  <input
                    type="text"
                    name="customerName"
                    value={formData.customerName}
                    onChange={handleInputChange}
                    placeholder="Enter customer name"
                  />
                </div>
                <div className="form-group">
                  <label>Contact Number *</label>
                  <input
                    type="tel"
                    name="contactNumber"
                    value={formData.contactNumber}
                    onChange={handleInputChange}
                    placeholder="09XXXXXXXXX"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Number of Guests *</label>
                  <input
                    type="number"
                    name="guests"
                    value={formData.guests}
                    onChange={handleInputChange}
                    placeholder="Enter number of guests"
                    min="1"
                  />
                </div>
                <div className="form-group">
                  <label>Location *</label>
                  <select
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                  >
                    <option value="">Select location</option>
                    <option value="Umbrella">Umbrella</option>
                    <option value="Hanami">Hanami</option>
                    <option value="Kokoro">Kokoro</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Table *</label>
                  <input
                    type="text"
                    name="table"
                    value={formData.table}
                    onChange={handleInputChange}
                    placeholder="e.g., Table 5"
                  />
                </div>
                <div className="form-group">
                  <label>Date *</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Time *</label>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Notes / Special Instructions</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="Enter any special requests or notes..."
                  rows="4"
                />
              </div>
            </div>

            <div className="add-modal-footer">
              <button className="modal-btn cancel-btn" onClick={() => setShowAddModal(false)}>
                Cancel
              </button>
              <button className="modal-btn submit-btn" onClick={handleAddReservation}>
                Add Reservation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="modal-overlay" onClick={() => setShowConfirmModal(false)}>
          <div className="confirm-modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="confirm-modal-header">
              <div 
                className="confirm-modal-icon"
                style={{ color: getConfirmModalContent().color }}
              >
                {getConfirmModalContent().icon}
              </div>
              <h2>{getConfirmModalContent().title}</h2>
              <p>{getConfirmModalContent().message}</p>
            </div>

            <div className="confirm-modal-body">
              <div className="confirm-detail">
                <span className="confirm-label">Reservation ID:</span>
                <span className="confirm-value">{confirmAction.reservation?.id}</span>
              </div>
              <div className="confirm-detail">
                <span className="confirm-label">Customer:</span>
                <span className="confirm-value">{confirmAction.reservation?.customerName}</span>
              </div>
              <div className="confirm-detail">
                <span className="confirm-label">Date & Time:</span>
                <span className="confirm-value">
                  {confirmAction.reservation?.date} at {confirmAction.reservation?.time}
                </span>
              </div>
            </div>

            <div className="confirm-modal-actions">
              <button 
                className="modal-btn cancel-confirm-btn" 
                onClick={() => setShowConfirmModal(false)}
              >
                Cancel
              </button>
              <button 
                className="modal-btn confirm-confirm-btn"
                style={{ backgroundColor: getConfirmModalContent().color }}
                onClick={handleConfirmAction}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Reservations;