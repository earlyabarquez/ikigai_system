import React, { useState } from "react";
import '../pages/Menu.css'
import { BsSearch } from "react-icons/bs";
import { ImSpoonKnife } from "react-icons/im";
import { FiShoppingBag } from "react-icons/fi";
import { LuStore } from "react-icons/lu";
import { MdOutlineDeliveryDining } from "react-icons/md";
import { FiMinus } from "react-icons/fi";
import { FiPlus } from "react-icons/fi";
import { FiTrash2 } from "react-icons/fi";
import { FiAlertCircle } from "react-icons/fi";
import Burger from '../assets/images/burger.jpg';
import Ikigai from '../assets/images/ikigai.jpg';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeOrderType, setActiveOrderType] = useState("");
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [showOrderTypeWarning, setShowOrderTypeWarning] = useState(false);
  
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Burger", price: 150, quantity: 2, image: Burger },
    { id: 2, name: "Burger", price: 150, quantity: 2, image: Burger },
    { id: 3, name: "Burger", price: 150, quantity: 2, image: Burger },
    { id: 4, name: "Burger", price: 150, quantity: 2, image: Burger },
  ]);

  const handlePlaceOrderClick = () => {
    console.log("Place order clicked, activeOrderType:", activeOrderType);
    
    if (!activeOrderType || activeOrderType === "") {
      console.log("No order type selected, showing warning");
      setShowOrderTypeWarning(true);
      
      // auto-hide warning after 5 seconds
      setTimeout(() => {
        setShowOrderTypeWarning(false);
      }, 5000);
      return;
    }
    
    console.log("Order type selected, opening modal");
    setShowConfirmModal(true);
  };

  const handleOrderTypeSelect = (type) => {
    console.log("Order type selected:", type);
    setActiveOrderType(type);
    setShowOrderTypeWarning(false);
  };

  const handleConfirmOrder = () => {
    console.log("Order confirmed!");
    
    setCartItems([]);
    setCustomerName("");
    setActiveOrderType("");
    setShowConfirmModal(false);
    
    alert("Order placed successfully!");
  };

  const handleCancelOrder = () => {
    setShowConfirmModal(false);
  };

  const handleQuantityChange = (id, change) => {
    setCartItems(prevItems => 
      prevItems.map(item => 
        item.id === id 
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    );
  };

  const handleDeleteItem = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = activeOrderType === "Delivery" ? 100 : 0;
  const discountPercent = 30;
  const discountAmount = (subtotal * discountPercent) / 100;
  const total = subtotal + deliveryFee - discountAmount;

  return (
    <>
      <div className="menu-wrapper">
        <div className="menu-list">
          <div className="food-category">
            <div className="category">
              <h2>Menu</h2>
              <div className="search-wrapper">
                <BsSearch className="search-icon" />
                <input type="text" className="search" placeholder="Search..." />
              </div>
            </div>

            <ul className="category-list">
              <li><button className={activeCategory === "All" ? "active" : ""} onClick={() => setActiveCategory("All")}>All</button></li>
              <li><button className={activeCategory === "Pizza" ? "active" : ""} onClick={() => setActiveCategory("Pizza")}>Pizza</button></li>
              <li><button className={activeCategory === "Pasta & Noodles" ? "active" : ""} onClick={() => setActiveCategory("Pasta & Noodles")}>Pasta & Noodles</button></li>
              <li><button className={activeCategory === "Fish, Shrimp, & Squid" ? "active" : ""} onClick={() => setActiveCategory("Fish, Shrimp, & Squid")}>Fish, Shrimp, & Squid</button></li>
              <li><button className={activeCategory === "Fries" ? "active" : ""} onClick={() => setActiveCategory("Fries")}>Fries</button></li>
              <li><button className={activeCategory === "Chicken Wings" ? "active" : ""} onClick={() => setActiveCategory("Chicken Wings")}>Chicken Wings</button></li>
              <li><button className={activeCategory === "Native Chicken" ? "active" : ""} onClick={() => setActiveCategory("Native Chicken")}>Native Chicken</button></li>
              <li><button className={activeCategory === "Pork & Beef" ? "active" : ""} onClick={() => setActiveCategory("Pork & Beef")}>Pork & Beef</button></li>
              <li><button className={activeCategory === "Vegetable & Rice" ? "active" : ""} onClick={() => setActiveCategory("Vegetable & Rice")}>Vegetable & Rice</button></li>
              <li><button className={activeCategory === "Desserts" ? "active" : ""} onClick={() => setActiveCategory("Desserts")}>Desserts</button></li>
              <li><button className={activeCategory === "Fresh Fruit Milk Shakes" ? "active" : ""} onClick={() => setActiveCategory("Fresh Fruit Milk Shakes")}>Fresh Fruit Milk Shakes</button></li>
              <li><button className={activeCategory === "Fresh Fruit Juice" ? "active" : ""} onClick={() => setActiveCategory("Fresh Fruit Juice")}>Fresh Fruit Juice</button></li>
              <li><button className={activeCategory === "Cocktails, Wines, Spirits" ? "active" : ""} onClick={() => setActiveCategory("Cocktails, Wines, Spirits")}>Cocktails, Wines, Spirits</button></li>
              <li><button className={activeCategory === "Soda & Water" ? "active" : ""} onClick={() => setActiveCategory("Soda & Water")}>Soda & Water</button></li>
              <li><button className={activeCategory === "Beers" ? "active" : ""} onClick={() => setActiveCategory("Beers")}>Beers</button></li>
              <li><button className={activeCategory === "Coffee & Tea" ? "active" : ""} onClick={() => setActiveCategory("Coffee & Tea")}>Coffee & Tea</button></li>
              <li><button className={activeCategory === "Bread & Pastries" ? "active" : ""} onClick={() => setActiveCategory("Bread & Pastries")}>Bread & Pastries</button></li>
            </ul>

            <ul className="food-grid">
              {[...Array(13)].map((_, index) => (
                <li key={index}>
                  <div className="food">
                    <div className="img-wrapper">
                      <img src={index % 2 === 0 ? Burger : Ikigai} alt="Food" />
                    </div>
                    <div className="foodInfo-wrapper">
                      <div className="div">
                        <p id="food-name">Burger</p>
                        <p id="food-price">P 65.00</p>
                      </div>
                      <button>Add item</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="invoice-container">
          <div className="invoice-content">
            <h3>Order details</h3>

            <div className="customer_name">
              <p>Name</p>
              <input 
                type="text" 
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Enter name"
              />
            </div>

            <div className="orderID-wrapper">
              <p>Order ID</p>
              <p id="details">sample123</p>
            </div>

            <div className="date-wrapper">
              <p>Date</p>
              <p id="details">Tuesday, Jan 06</p>
            </div>

            <hr />

            <div className="orderType-container" style={{
              border: showOrderTypeWarning ? '2px solid #ff6c0c' : 'none',
              borderRadius: '8px',
              padding: showOrderTypeWarning ? '8px' : '0',
              transition: 'all 0.3s ease'
            }}>
              <div className="orderType-btns">
                <button 
                  className={activeOrderType === "Dine in" ? "active" : ""} 
                  onClick={() => handleOrderTypeSelect("Dine in")}
                >
                  <ImSpoonKnife />
                </button>
                <p>Dine in</p>
              </div>
              <div className="orderType-btns">
                <button 
                  className={activeOrderType === "Takeout" ? "active" : ""} 
                  onClick={() => handleOrderTypeSelect("Takeout")}
                >
                  <FiShoppingBag />
                </button>
                <p>Takeout</p>
              </div>
              <div className="orderType-btns">
                <button 
                  className={activeOrderType === "Pickup" ? "active" : ""} 
                  onClick={() => handleOrderTypeSelect("Pickup")}
                >
                  <LuStore />
                </button>
                <p>Pickup</p>
              </div>
              <div className="orderType-btns">
                <button 
                  className={activeOrderType === "Delivery" ? "active" : ""} 
                  onClick={() => handleOrderTypeSelect("Delivery")}
                >
                  <MdOutlineDeliveryDining />
                </button>
                <p>Delivery</p>
              </div>
            </div>

            {showOrderTypeWarning && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '12px 15px',
                backgroundColor: '#fff3cd',
                border: '2px solid #ff6c0c',
                borderRadius: '8px',
                marginTop: '10px',
                animation: 'slideDown 0.3s ease'
              }}>
                <FiAlertCircle style={{ 
                  fontSize: '20px', 
                  color: '#ff6c0c',
                  flexShrink: 0 
                }} />
                <span style={{
                  fontFamily: 'inter, sans-serif',
                  fontSize: '13px',
                  color: '#856404',
                  fontWeight: '600'
                }}>
                  ⚠️ Please select an order type before placing your order!
                </span>
              </div>
            )}

            <hr />

            <h3>Items</h3>
            <div className="lists">
              {cartItems.length > 0 ? (
                cartItems.map((item) => (
                  <div className="item" key={item.id}>
                    <div className="item_img">
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="item_details">
                      <p id="item_name">{item.name}</p>
                      <p id="item_price">P {item.price.toFixed(2)}</p>
                    </div>
                    <div className="item_actions">
                      <div className="quantity_controls">
                        <button className="qty_btn" onClick={() => handleQuantityChange(item.id, -1)}>
                          <FiMinus />
                        </button>
                        <span className="quantity">{item.quantity}</span>
                        <button className="qty_btn" onClick={() => handleQuantityChange(item.id, 1)}>
                          <FiPlus />
                        </button>
                      </div>
                      <button className="delete_btn" onClick={() => handleDeleteItem(item.id)}>
                        <FiTrash2 />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p style={{ textAlign: 'center', color: '#606069', padding: '20px' }}>
                  No items in cart
                </p>
              )}
            </div>
          </div>

          <div className="totals-section">
            <div className="totalItems-wrapper">
              <p>Total items</p>
              <p id="details">{totalItems} items</p>
            </div>

            <div className="deliveryFee-wrapper">
              <p>Delivery fee</p>
              <p id="details">P {deliveryFee.toFixed(2)}</p>
            </div>

            <div className="discount-wrapper">
              <p>Discount</p>
              <p id="details">{discountPercent}%</p>
            </div>

            <div className="subtotal-wrapper">
              <p>Subtotal</p>
              <p id="details">P {subtotal.toFixed(2)}</p>
            </div>

            <hr className="dashed-hr" />

            <div className="total-wrapper">
              <p>Total</p>
              <p id="details">P {total.toFixed(2)}</p>
            </div>

            <button 
              className="placeOrder-btn" 
              onClick={handlePlaceOrderClick}
              disabled={cartItems.length === 0}
              style={{ 
                opacity: cartItems.length === 0 ? 0.5 : 1, 
                cursor: cartItems.length === 0 ? 'not-allowed' : 'pointer' 
              }}
            >
              Place order
            </button>
          </div>
        </div>
      </div>

      {showConfirmModal && (
        <div className="modal-overlay" onClick={handleCancelOrder}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-icon">🛍️</div>
              <h2>Confirm Your Order</h2>
              <p>Please review your order details before confirming</p>
            </div>
            
            <div className="modal-body">
              <div className="modal-detail">
                <span className="modal-detail-label">Order Type:</span>
                <span className="modal-detail-value">{activeOrderType}</span>
              </div>
              <div className="modal-detail">
                <span className="modal-detail-label">Total Items:</span>
                <span className="modal-detail-value">{totalItems} items</span>
              </div>
              <div className="modal-detail">
                <span className="modal-detail-label">Customer:</span>
                <span className="modal-detail-value">{customerName || "Not provided"}</span>
              </div>
              <div className="modal-total">
                <span className="modal-total-label">Total Amount:</span>
                <span className="modal-total-value">P {total.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="modal-actions">
              <button className="modal-btn cancel-btn" onClick={handleCancelOrder}>
                Cancel
              </button>
              <button className="modal-btn confirm-btn" onClick={handleConfirmOrder}>
                Confirm Order
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Menu