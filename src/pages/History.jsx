import React, { useState } from "react";
import '../pages/History.css';
import { BsSearch } from "react-icons/bs";
import { FiClock } from "react-icons/fi";
import { LuUser } from "react-icons/lu";
import { MdOutlineTableBar } from "react-icons/md";
import { ImSpoonKnife } from "react-icons/im";
import { FiShoppingBag } from "react-icons/fi";
import { LuStore } from "react-icons/lu";
import { MdOutlineDeliveryDining } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import { BsCalendar3 } from "react-icons/bs";
import Burger from '../assets/images/burger.jpg';
import Ikigai from '../assets/images/ikigai.jpg';

const History = () => {
  const [activeFilter, setActiveFilter] = useState("All Time");
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Sample history data
  const historyOrders = [
    {
      id: "ORD015",
      customerName: "Aga O. Abarquez",
      location: "Kokoro",
      table: "Table 5",
      orderType: "Dine in",
      status: "Completed",
      date: "Jan 14, 2026",
      time: "10:30 AM",
      items: [
        { name: "Burger", price: 150, quantity: 2, image: Burger },
        { name: "Fries", price: 80, quantity: 1, image: Ikigai }
      ],
      subtotal: 380,
      deliveryFee: 0,
      discount: 0,
      total: 380,
      paymentMethod: "Cash"
    },
    {
      id: "ORD014",
      customerName: "Floss Carmelli Daquio",
      location: "Hanami",
      table: "Table 2",
      orderType: "Delivery",
      status: "Completed",
      date: "Jan 14, 2026",
      time: "09:15 AM",
      items: [
        { name: "Pizza", price: 250, quantity: 1, image: Burger },
        { name: "Pasta", price: 180, quantity: 2, image: Ikigai }
      ],
      subtotal: 610,
      deliveryFee: 100,
      discount: 183,
      total: 527,
      paymentMethod: "GCash"
    },
    {
      id: "ORD013",
      customerName: "Jessa Punla",
      location: "Hanami",
      table: "Table 8",
      orderType: "Dine in",
      status: "Completed",
      date: "Jan 13, 2026",
      time: "08:45 PM",
      items: [
        { name: "Chicken Wings", price: 200, quantity: 1, image: Burger },
        { name: "Soda", price: 50, quantity: 2, image: Ikigai }
      ],
      subtotal: 300,
      deliveryFee: 0,
      discount: 90,
      total: 210,
      paymentMethod: "Card"
    },
    {
      id: "ORD012",
      customerName: "John Doe",
      location: "Kokoro",
      table: "Table 3",
      orderType: "Takeout",
      status: "Cancelled",
      date: "Jan 13, 2026",
      time: "06:30 PM",
      items: [
        { name: "Burger", price: 150, quantity: 3, image: Burger }
      ],
      subtotal: 450,
      deliveryFee: 0,
      discount: 0,
      total: 450,
      paymentMethod: "N/A"
    },
    {
      id: "ORD011",
      customerName: "Maria Santos",
      location: "Hanami",
      table: "Table 1",
      orderType: "Dine in",
      status: "Completed",
      date: "Jan 12, 2026",
      time: "07:00 PM",
      items: [
        { name: "Pasta", price: 180, quantity: 1, image: Ikigai },
        { name: "Pizza", price: 250, quantity: 1, image: Burger },
        { name: "Burger", price: 150, quantity: 2, image: Burger }
      ],
      subtotal: 730,
      deliveryFee: 0,
      discount: 219,
      total: 511,
      paymentMethod: "Cash"
    }
  ];

  const getOrderTypeIcon = (type) => {
    switch(type) {
      case "Dine in": return <ImSpoonKnife />;
      case "Takeout": return <FiShoppingBag />;
      case "Pickup": return <LuStore />;
      case "Delivery": return <MdOutlineDeliveryDining />;
      default: return <ImSpoonKnife />;
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case "Completed": return "#22c55e";
      case "Cancelled": return "#ef4444";
      default: return "#606069";
    }
  };

  const filterOrdersByDate = (orders, filter) => {
    const today = new Date();
    const todayStr = today.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    
    switch(filter) {
      case "Today":
        return orders.filter(order => order.date === todayStr);
      case "This Week":
        // Simple week filter - you can make this more sophisticated
        return orders.filter(order => {
          const orderDate = new Date(order.date);
          const weekAgo = new Date(today);
          weekAgo.setDate(today.getDate() - 7);
          return orderDate >= weekAgo;
        });
      case "This Month":
        return orders.filter(order => order.date.includes("Jan"));
      default: // "All Time"
        return orders;
    }
  };

  const filteredOrders = filterOrdersByDate(historyOrders, activeFilter);

  return (
    <div className="history-wrapper">
      <div className="history-list-section">
        <div className="history-header">
          <h2>Order History</h2>
          <div className="search-wrapper">
            <BsSearch className="search-icon" />
            <input type="text" className="search" placeholder="Search history..." />
          </div>
        </div>

        {/* Date Filter */}
        <ul className="date-filter-list">
          <li>
            <button className={activeFilter === "All Time" ? "active" : ""} onClick={() => setActiveFilter("All Time")}>
              All Time <span className="badge">{historyOrders.length}</span>
            </button>
          </li>
          <li>
            <button className={activeFilter === "Today" ? "active" : ""} onClick={() => setActiveFilter("Today")}>
              Today
            </button>
          </li>
          <li>
            <button className={activeFilter === "This Week" ? "active" : ""} onClick={() => setActiveFilter("This Week")}>
              This Week
            </button>
          </li>
          <li>
            <button className={activeFilter === "This Month" ? "active" : ""} onClick={() => setActiveFilter("This Month")}>
              This Month
            </button>
          </li>
        </ul>

        {/* History Grid */}
        <div className="history-grid">
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order) => (
              <div 
                key={order.id} 
                className={`history-card ${selectedOrder?.id === order.id ? 'selected' : ''}`}
                onClick={() => setSelectedOrder(order)}
              >
                <div className="history-card-header">
                  <div className="order-id-wrapper">
                    <span className="order-id">{order.id}</span>
                    <span 
                      className="order-status"
                      style={{ color: getStatusColor(order.status) }}
                    >
                      {order.status}
                    </span>
                  </div>
                  <div className="order-date">
                    <BsCalendar3 />
                    <span>{order.date}</span>
                  </div>
                </div>

                <div className="history-card-body">
                  <div className="order-info-row">
                    <LuUser className="info-icon" />
                    <span>{order.customerName}</span>
                  </div>
                  <div className="order-info-row">
                    <IoLocationOutline className="info-icon" />
                    <span>{order.location}</span>
                  </div>
                  <div className="order-info-row">
                    <MdOutlineTableBar className="info-icon" />
                    <span>{order.table}</span>
                  </div>
                  <div className="order-info-row">
                    {getOrderTypeIcon(order.orderType)}
                    <span>{order.orderType}</span>
                  </div>
                  <div className="order-info-row">
                    <FiClock className="info-icon" />
                    <span>{order.time}</span>
                  </div>
                </div>

                <div className="history-card-footer">
                  <span className="items-count">{order.items.length} items</span>
                  <span className="order-total">P {order.total.toFixed(2)}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="no-results">
              <p>No orders found for this period</p>
            </div>
          )}
        </div>
      </div>

      {/* Order Details Panel */}
      <div className="history-details-panel">
        {selectedOrder ? (
          <>
            <div className="history-details-content">
              <div className="history-details-header">
                <h3>Order Details</h3>
                <span 
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(selectedOrder.status) }}
                >
                  {selectedOrder.status}
                </span>
              </div>

              {/* Order Info */}
              <div className="detail-section">
                <div className="detail-row">
                  <span className="detail-label">Order ID</span>
                  <span className="detail-value">{selectedOrder.id}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Date</span>
                  <span className="detail-value">{selectedOrder.date}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Time</span>
                  <span className="detail-value">{selectedOrder.time}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Customer</span>
                  <span className="detail-value">{selectedOrder.customerName}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Location</span>
                  <span className="detail-value">{selectedOrder.location}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Table</span>
                  <span className="detail-value">{selectedOrder.table}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Order Type</span>
                  <span className="detail-value">{selectedOrder.orderType}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Payment Method</span>
                  <span className="detail-value">{selectedOrder.paymentMethod}</span>
                </div>
              </div>

              <hr />

              {/* Order Items */}
              <div className="detail-section">
                <h4>Items Ordered</h4>
                <div className="order-items-list">
                  {selectedOrder.items.map((item, index) => (
                    <div key={index} className="order-item">
                      <div className="order-item-img">
                        <img src={item.image} alt={item.name} />
                      </div>
                      <div className="order-item-details">
                        <span className="order-item-name">{item.name}</span>
                        <span className="order-item-price">P {item.price.toFixed(2)}</span>
                      </div>
                      <span className="order-item-qty">x{item.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>

              <hr />

              {/* Payment Summary */}
              <div className="detail-section">
                <h4>Payment Summary</h4>
                <div className="detail-row">
                  <span className="detail-label">Subtotal</span>
                  <span className="detail-value">P {selectedOrder.subtotal.toFixed(2)}</span>
                </div>
                {selectedOrder.deliveryFee > 0 && (
                  <div className="detail-row">
                    <span className="detail-label">Delivery Fee</span>
                    <span className="detail-value">P {selectedOrder.deliveryFee.toFixed(2)}</span>
                  </div>
                )}
                {selectedOrder.discount > 0 && (
                  <div className="detail-row">
                    <span className="detail-label">Discount (30%)</span>
                    <span className="detail-value">- P {selectedOrder.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="detail-row total-row">
                  <span className="detail-label">Total Paid</span>
                  <span className="detail-value total-value">P {selectedOrder.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="history-actions">
              <button className="action-btn reorder-btn">Reorder</button>
              <button className="action-btn print-btn">Print Receipt</button>
            </div>
          </>
        ) : (
          <div className="no-order-selected">
            <p>Select an order to view details</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default History