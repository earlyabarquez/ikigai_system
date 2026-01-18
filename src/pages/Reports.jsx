import React, { useState } from "react";
import '../pages/Reports.css';
import { Line, Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { IoCalendarOutline } from "react-icons/io5";
import { ImSpoonKnife } from "react-icons/im";
import { FiShoppingBag } from "react-icons/fi";
import { MdOutlineDeliveryDining } from "react-icons/md";
import { HiOutlineDocumentReport } from "react-icons/hi";
import { BiExport } from "react-icons/bi";
import Burger from '../assets/images/burger.jpg';
import Ikigai from '../assets/images/ikigai.jpg';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const Reports = () => {
  const [activeTimeRange, setActiveTimeRange] = useState("Daily");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Sample data for sales by order type
  const salesData = {
    Daily: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      dineIn: [12000, 15000, 13000, 18000, 20000, 25000, 22000],
      takeout: [8000, 9000, 8500, 10000, 12000, 15000, 13000],
      delivery: [5000, 6000, 5500, 7000, 8000, 10000, 9000],
    },
    Weekly: {
      labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
      dineIn: [85000, 90000, 95000, 100000],
      takeout: [50000, 55000, 58000, 60000],
      delivery: [30000, 32000, 35000, 38000],
    },
    Monthly: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      dineIn: [350000, 380000, 400000, 420000, 450000, 480000],
      takeout: [200000, 220000, 230000, 250000, 270000, 290000],
      delivery: [120000, 130000, 140000, 150000, 160000, 170000],
    },
  };

  // Menu items sales data
  const menuItemsData = [
    { id: 1, name: "Burger", category: "Main", quantity: 450, price: 150, image: Burger },
    { id: 2, name: "Pizza", category: "Main", quantity: 380, price: 250, image: Ikigai },
    { id: 3, name: "Pasta", category: "Main", quantity: 320, price: 180, image: Burger },
    { id: 4, name: "Fries", category: "Sides", quantity: 520, price: 80, image: Ikigai },
    { id: 5, name: "Chicken Wings", category: "Appetizer", quantity: 290, price: 200, image: Burger },
    { id: 6, name: "Caesar Salad", category: "Appetizer", quantity: 180, price: 150, image: Ikigai },
    { id: 7, name: "Iced Tea", category: "Drinks", quantity: 600, price: 50, image: Burger },
    { id: 8, name: "Soda", category: "Drinks", quantity: 480, price: 40, image: Ikigai },
    { id: 9, name: "Cheesecake", category: "Dessert", quantity: 210, price: 120, image: Burger },
    { id: 10, name: "Ice Cream", category: "Dessert", quantity: 250, price: 80, image: Ikigai },
  ];

  // Calculate totals
  const currentData = salesData[activeTimeRange];
  const totalDineIn = currentData.dineIn.reduce((a, b) => a + b, 0);
  const totalTakeout = currentData.takeout.reduce((a, b) => a + b, 0);
  const totalDelivery = currentData.delivery.reduce((a, b) => a + b, 0);
  const grandTotal = totalDineIn + totalTakeout + totalDelivery;

  // Line Chart Data
  const lineChartData = {
    labels: currentData.labels,
    datasets: [
      {
        label: 'Dine-in',
        data: currentData.dineIn,
        borderColor: '#ff6c0c',
        backgroundColor: 'rgba(255, 108, 12, 0.1)',
        tension: 0.4,
      },
      {
        label: 'Takeout/Pickup',
        data: currentData.takeout,
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
      },
      {
        label: 'Delivery',
        data: currentData.delivery,
        borderColor: '#22c55e',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: `${activeTimeRange} Sales Trend`,
        font: {
          size: 16,
          weight: 'bold',
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return 'P ' + value.toLocaleString();
          }
        }
      }
    }
  };

  // Pie Chart Data
  const pieChartData = {
    labels: ['Dine-in', 'Takeout/Pickup', 'Delivery'],
    datasets: [
      {
        data: [totalDineIn, totalTakeout, totalDelivery],
        backgroundColor: ['#ff6c0c', '#3b82f6', '#22c55e'],
        borderWidth: 2,
        borderColor: '#fff',
      },
    ],
  };

  const pieChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
      },
      title: {
        display: true,
        text: 'Sales Distribution',
        font: {
          size: 16,
          weight: 'bold',
        },
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const value = context.parsed;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `${context.label}: P ${value.toLocaleString()} (${percentage}%)`;
          }
        }
      }
    },
  };

  // Filter menu items by category
  const filteredMenuItems = selectedCategory === "All" 
    ? menuItemsData 
    : menuItemsData.filter(item => item.category === selectedCategory);

  // Calculate menu items totals
  const menuItemsWithRevenue = filteredMenuItems.map(item => ({
    ...item,
    revenue: item.quantity * item.price,
  })).sort((a, b) => b.revenue - a.revenue);

  const totalMenuRevenue = menuItemsWithRevenue.reduce((sum, item) => sum + item.revenue, 0);

  // Bar Chart Data for Top Items
  const topItems = menuItemsWithRevenue.slice(0, 10);
  const barChartData = {
    labels: topItems.map(item => item.name),
    datasets: [
      {
        label: 'Revenue (P)',
        data: topItems.map(item => item.revenue),
        backgroundColor: '#ff6c0c',
        borderRadius: 6,
      },
    ],
  };

  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Top 10 Menu Items by Revenue',
        font: {
          size: 16,
          weight: 'bold',
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return 'P ' + value.toLocaleString();
          }
        }
      }
    }
  };

  const handleExport = () => {
    alert('Export functionality - Would integrate with PDF/Excel export library');
  };

  return (
    <div className="reports-wrapper">
      <div className="reports-container">
        {/* Header */}
        <div className="reports-header">
          <h2>Sales Reports</h2>
          <button className="export-btn" onClick={handleExport}>
            <BiExport /> Export Report
          </button>
        </div>

        {/* Time Range Filter */}
        <div className="time-range-filter">
          <IoCalendarOutline className="calendar-icon" />
          <div className="time-range-buttons">
            <button 
              className={activeTimeRange === "Daily" ? "active" : ""}
              onClick={() => setActiveTimeRange("Daily")}
            >
              Daily
            </button>
            <button 
              className={activeTimeRange === "Weekly" ? "active" : ""}
              onClick={() => setActiveTimeRange("Weekly")}
            >
              Weekly
            </button>
            <button 
              className={activeTimeRange === "Monthly" ? "active" : ""}
              onClick={() => setActiveTimeRange("Monthly")}
            >
              Monthly
            </button>
          </div>
        </div>

        {/* Sales by Order Type Section */}
        <div className="report-section">
          <h3 className="section-title">Sales by Order Type</h3>
          
          {/* Summary Cards */}
          <div className="summary-cards">
            <div className="summary-card dine-in">
              <div className="card-icon">
                <ImSpoonKnife />
              </div>
              <div className="card-content">
                <span className="card-label">Dine-in</span>
                <span className="card-value">P {totalDineIn.toLocaleString()}</span>
                <span className="card-percentage">
                  {((totalDineIn / grandTotal) * 100).toFixed(1)}% of total
                </span>
              </div>
            </div>

            <div className="summary-card takeout">
              <div className="card-icon">
                <FiShoppingBag />
              </div>
              <div className="card-content">
                <span className="card-label">Takeout/Pickup</span>
                <span className="card-value">P {totalTakeout.toLocaleString()}</span>
                <span className="card-percentage">
                  {((totalTakeout / grandTotal) * 100).toFixed(1)}% of total
                </span>
              </div>
            </div>

            <div className="summary-card delivery">
              <div className="card-icon">
                <MdOutlineDeliveryDining />
              </div>
              <div className="card-content">
                <span className="card-label">Delivery</span>
                <span className="card-value">P {totalDelivery.toLocaleString()}</span>
                <span className="card-percentage">
                  {((totalDelivery / grandTotal) * 100).toFixed(1)}% of total
                </span>
              </div>
            </div>

            <div className="summary-card total">
              <div className="card-icon">
                <HiOutlineDocumentReport />
              </div>
              <div className="card-content">
                <span className="card-label">Total Sales</span>
                <span className="card-value">P {grandTotal.toLocaleString()}</span>
                <span className="card-percentage">100% of revenue</span>
              </div>
            </div>
          </div>

          {/* Charts Row */}
          <div className="charts-row">
            <div className="chart-container line-chart">
              <Line data={lineChartData} options={lineChartOptions} />
            </div>
            <div className="chart-container pie-chart">
              <Pie data={pieChartData} options={pieChartOptions} />
            </div>
          </div>

          {/* Detailed Table */}
          <div className="data-table-container">
            <h4>Detailed Breakdown</h4>
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Period</th>
                    <th>Dine-in</th>
                    <th>Takeout/Pickup</th>
                    <th>Delivery</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {currentData.labels.map((label, index) => (
                    <tr key={index}>
                      <td>{label}</td>
                      <td>P {currentData.dineIn[index].toLocaleString()}</td>
                      <td>P {currentData.takeout[index].toLocaleString()}</td>
                      <td>P {currentData.delivery[index].toLocaleString()}</td>
                      <td className="total-cell">
                        P {(currentData.dineIn[index] + currentData.takeout[index] + currentData.delivery[index]).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sales by Menu Item Section */}
        <div className="report-section">
          <div className="section-header">
            <h3 className="section-title">Sales by Menu Item</h3>
            <div className="category-filter">
              <select 
                value={selectedCategory} 
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="category-select"
              >
                <option value="All">All Categories</option>
                <option value="Main">Main</option>
                <option value="Appetizer">Appetizer</option>
                <option value="Sides">Sides</option>
                <option value="Drinks">Drinks</option>
                <option value="Dessert">Dessert</option>
              </select>
            </div>
          </div>

          {/* Bar Chart */}
          <div className="chart-container bar-chart">
            <Bar data={barChartData} options={barChartOptions} />
          </div>

          {/* Menu Items Table */}
          <div className="data-table-container">
            <h4>All Menu Items</h4>
            <div className="table-scroll">
              <table className="data-table menu-table">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Category</th>
                    <th>Quantity Sold</th>
                    <th>Unit Price</th>
                    <th>Total Revenue</th>
                    <th>% of Total</th>
                  </tr>
                </thead>
                <tbody>
                  {menuItemsWithRevenue.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="menu-item-cell">
                          <img src={item.image} alt={item.name} className="item-image" />
                          <span>{item.name}</span>
                        </div>
                      </td>
                      <td>{item.category}</td>
                      <td>{item.quantity}</td>
                      <td>P {item.price.toFixed(2)}</td>
                      <td className="revenue-cell">P {item.revenue.toLocaleString()}</td>
                      <td>{((item.revenue / totalMenuRevenue) * 100).toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="total-row">
                    <td colSpan="4"><strong>Total</strong></td>
                    <td className="revenue-cell"><strong>P {totalMenuRevenue.toLocaleString()}</strong></td>
                    <td><strong>100%</strong></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;