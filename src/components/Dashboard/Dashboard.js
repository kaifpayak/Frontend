import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import ExpenseList from '../Expenses/ExpenseList';
import './Dashboard.css';

//const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api'; //
const API_URL = process.env.REACT_APP_API_URL || 'https://expense-tracker-36d0.onrender.com/api';

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetchExpenses();
  }, [filter, search]);

  const fetchExpenses = async () => {
    try {
      const params = {};
      if (filter !== 'all') params.category = filter;
      if (search) params.search = search;

      const { data } = await axios.get(`${API_URL}/expenses`, { params });
      setExpenses(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching expenses:', error);
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      try {
        await axios.delete(`${API_URL}/expenses/${id}`);
        setExpenses(expenses.filter(expense => expense._id !== id));
      } catch (error) {
        console.error('Error deleting expense:', error);
      }
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  
  const currentMonth = new Date().getMonth();
  const monthlyExpenses = expenses.filter(exp => 
    new Date(exp.date).getMonth() === currentMonth
  );
  const monthlyTotal = monthlyExpenses.reduce((sum, exp) => sum + exp.amount, 0);

  const categoryBreakdown = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {});

  const topCategories = Object.entries(categoryBreakdown)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  const recentExpenses = expenses.slice(0, 5);
  const averageExpense = expenses.length > 0 ? totalExpenses / expenses.length : 0;

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Expense Tracker</h1>
          <div className="header-actions">
            <span className="user-name">Hello, {user?.name}!</span>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </div>
      </header>

      <div className="dashboard-content">
        <div className="summary-cards">
          <div className="summary-card gradient-1">
            <div className="card-icon">💰</div>
            <div className="card-info">
              <h3>Total Expenses</h3>
              <p className="amount">₹{totalExpenses.toFixed(2)}</p>
              <span className="card-label">{expenses.length} transactions</span>
            </div>
          </div>

          <div className="summary-card gradient-2">
            <div className="card-icon">📅</div>
            <div className="card-info">
              <h3>This Month</h3>
              <p className="amount">₹{monthlyTotal.toFixed(2)}</p>
              <span className="card-label">{monthlyExpenses.length} transactions</span>
            </div>
          </div>

          <div className="summary-card gradient-3">
            <div className="card-icon">📊</div>
            <div className="card-info">
              <h3>Average Expense</h3>
              <p className="amount">₹{averageExpense.toFixed(2)}</p>
              <span className="card-label">per transaction</span>
            </div>
          </div>

          <div className="summary-card gradient-4">
            <div className="card-icon">🔢</div>
            <div className="card-info">
              <h3>Total Transactions</h3>
              <p className="amount">{expenses.length}</p>
              <span className="card-label">all time</span>
            </div>
          </div>
        </div>

        <div className="action-bar">
          <button onClick={() => navigate('/add-expense')} className="add-btn">
            + Add Expense
          </button>
          
          <div className="filters">
            <input
              type="text"
              placeholder="Search by title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />
            
            <select value={filter} onChange={(e) => setFilter(e.target.value)} className="filter-select">
              <option value="all">All Categories</option>
              <option value="Food">Food</option>
              <option value="Transport">Transport</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Shopping">Shopping</option>
              <option value="Bills">Bills</option>
              <option value="Health">Health</option>
              <option value="Education">Education</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="dashboard-grid">
          <div className="card recent-transactions">
            <h2>Recent Transactions</h2>
            {recentExpenses.length > 0 ? (
              <div className="recent-list">
                {recentExpenses.map(expense => (
                  <div key={expense._id} className="recent-item">
                    <div className="recent-info">
                      <span className="recent-title">{expense.title}</span>
                      <span className="recent-date">
                        {new Date(expense.date).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short'
                        })}
                      </span>
                    </div>
                    <div className="recent-right">
                      <span className="recent-amount">₹{expense.amount}</span>
                      <span className={`category-tag ${expense.category.toLowerCase()}`}>
                        {expense.category}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-data">No transactions yet</p>
            )}
          </div>

          <div className="card category-breakdown">
            <h2>Top Categories</h2>
            {topCategories.length > 0 ? (
              <div className="category-list">
                {topCategories.map(([category, amount]) => {
                  const percentage = (amount / totalExpenses) * 100;
                  return (
                    <div key={category} className="category-item">
                      <div className="category-header">
                        <span className={`category-name ${category.toLowerCase()}`}>
                          {category}
                        </span>
                        <span className="category-amount">₹{amount.toFixed(2)}</span>
                      </div>
                      <div className="progress-bar">
                        <div 
                          className={`progress-fill ${category.toLowerCase()}`}
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                      <span className="category-percentage">{percentage.toFixed(1)}%</span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="no-data">No categories yet</p>
            )}
          </div>
        </div>

        <div className="expenses-section">
          <h2>All Expenses</h2>
          <ExpenseList expenses={expenses} onDelete={handleDelete} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
