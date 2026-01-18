import React, { useState } from "react";
import '../pages/Orders.css';
import { BsSearch } from "react-icons/bs";
import { FiClock } from "react-icons/fi";
import { LuUser } from "react-icons/lu";
import { MdOutlineTableBar } from "react-icons/md";
import { ImSpoonKnife } from "react-icons/im";
import { FiShoppingBag } from "react-icons/fi";
import { LuStore } from "react-icons/lu";
import { MdOutlineDeliveryDining } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import Burger from '../assets/images/burger.jpg';
import Ikigai from '../assets/images/ikigai.jpg';

const Orders = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Sample orders data
  const orders = [
    {
      id: "ORD001",
      customerName: "Aga O. Abarquez",
      location: "Kokoro",
      table: "Table 5",
      orderType: "Dine in",
      status: "New Order",
      time: "10:30 AM",
      items: [
        { name: "Burger", price: 150, quantity: 2, image: Burger },
        { name: "Fries", price: 80, quantity: 1, image: Ikigai }
      ],
      subtotal: 380,
      total: 380
    },
    {
      id: "ORD002",
      customerName: "Floss Carmelli Daquio",
      location: "Hanami",
      table: "Table 2",
      orderType: "Takeout",
      status: "Preparing",
      time: "10:15 AM",
      items: [
        { name: "Pizza", price: 250, quantity: 1, image: Burger },
        { name: "Pasta", price: 180, quantity: 2, image: Ikigai }
      ],
      subtotal: 610,
      total: 610
    },
    {
      id: "ORD003",
      customerName: "Jessa Punla",
      location: "Hanami",
      table: "Table 8",
      orderType: "Dine in",
      status: "Served",
      time: "09:45 AM",
      items: [
        { name: "Chicken Wings", price: 200, quantity: 1, image: Burger }
      ],
      subtotal: 200,
      total: 200
    }
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case "New Order": return "#ff6c0c";
      case "Preparing": return "#3b82f6";
      case "Served": return "#22c55e";
      default: return "#606069";
    }
  };

  const getOrderTypeIcon = (type) => {
    switch(type) {
      case "Dine in": return <ImSpoonKnife />;
      case "Takeout": return <FiShoppingBag />;
      case "Pickup": return <LuStore />;
      case "Delivery": return <MdOutlineDeliveryDining />;
      default: return <ImSpoonKnife />;
    }
  };

  const filteredOrders = activeFilter === "All" 
    ? orders 
    : orders.filter(order => order.status === activeFilter);

  return (
    <div className="orders-wrapper">
      <div className="orders-list-section">
        <div className="orders-header">
          <h2>Orders</h2>
          <div className="search-wrapper">
            <BsSearch className="search-icon" />
            <input type="text" className="search" placeholder="Search orders..." />
          </div>
        </div>

        {/* Status Filter */}
        <ul className="status-filter-list">
          <li>
            <button className={activeFilter === "All" ? "active" : ""} onClick={() => setActiveFilter("All")}>
              All <span className="badge badge-all">3</span>
            </button>
          </li>
          <li>
            <button className={activeFilter === "New Order" ? "active" : ""} onClick={() => setActiveFilter("New Order")}>
              New Order <span className="badge badge-new">1</span>
            </button>
          </li>
          <li>
            <button className={activeFilter === "Preparing" ? "active" : ""} onClick={() => setActiveFilter("Preparing")}>
              Preparing <span className="badge badge-preparing">1</span>
            </button>
          </li>
          <li>
            <button className={activeFilter === "Served" ? "active" : ""} onClick={() => setActiveFilter("Served")}>
              Served <span className="badge badge-served">1</span>
            </button>
          </li>
        </ul>

        {/* Orders Grid */}
        <div className="orders-grid">
          {filteredOrders.map((order) => (
            <div 
              key={order.id} 
              className={`order-card ${selectedOrder?.id === order.id ? 'selected' : ''}`}
              onClick={() => setSelectedOrder(order)}
            >
              <div className="order-card-header">
                <div className="order-id-wrapper">
                  <span className="order-id">{order.id}</span>
                  <span 
                    className="order-status"
                    style={{ color: getStatusColor(order.status) }}
                  >
                    {order.status}
                  </span>
                </div>
                <div className="order-time">
                  <FiClock />
                  <span>{order.time}</span>
                </div>
              </div>

              <div className="order-card-body">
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
              </div>

              <div className="order-card-footer">
                <span className="items-count">{order.items.length} items</span>
                <span className="order-total">P {order.total.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Order Details Panel */}
      <div className="order-details-panel">
        {selectedOrder ? (
          <>
            <div className="order-details-content">
              <div className="order-details-header">
                <h3>Order Details</h3>
                <span 
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(selectedOrder.status) }}
                >
                  {selectedOrder.status}
                </span>
              </div>

              {/* Customer Info */}
              <div className="detail-section">
                <div className="detail-row">
                  <span className="detail-label">Order ID</span>
                  <span className="detail-value">{selectedOrder.id}</span>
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
                  <span className="detail-label">Time</span>
                  <span className="detail-value">{selectedOrder.time}</span>
                </div>
              </div>

              <hr />

              {/* Order Items */}
              <div className="detail-section">
                <h4>Items</h4>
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

              {/* Total */}
              <div className="detail-section">
                <div className="detail-row">
                  <span className="detail-label">Subtotal</span>
                  <span className="detail-value">P {selectedOrder.subtotal.toFixed(2)}</span>
                </div>
                <div className="detail-row total-row">
                  <span className="detail-label">Total</span>
                  <span className="detail-value total-value">P {selectedOrder.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="order-actions">
              {selectedOrder.status === "New Order" && (
                <button className="action-btn preparing-btn">Start Preparing</button>
              )}
              {selectedOrder.status === "Preparing" && (
                <button className="action-btn served-btn">Mark as Served</button>
              )}
              {selectedOrder.status === "Served" && (
                <button className="action-btn complete-btn">Complete Order</button>
              )}
              <button className="action-btn cancel-btn">Cancel Order</button>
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

export default Orders;