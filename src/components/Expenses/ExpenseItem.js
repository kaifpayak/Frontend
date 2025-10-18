import React from 'react';

const ExpenseItem = ({ expense, onDelete }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="expense-item">
      <div className="expense-main">
        <div className="expense-details">
          <h3>{expense.title}</h3>
          <div className="expense-meta">
            <span className={`category-badge ${expense.category.toLowerCase()}`}>
              {expense.category}
            </span>
            <span className="expense-date">{formatDate(expense.date)}</span>
          </div>
          {expense.notes && <p className="expense-notes">{expense.notes}</p>}
        </div>
        <div className="expense-actions">
          <span className="expense-amount">₹{expense.amount.toFixed(2)}</span>
          <button onClick={() => onDelete(expense._id)} className="delete-btn">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExpenseItem;
