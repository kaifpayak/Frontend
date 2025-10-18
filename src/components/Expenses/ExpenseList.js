import React from 'react';
import ExpenseItem from './ExpenseItem';

const ExpenseList = ({ expenses, onDelete }) => {
  if (expenses.length === 0) {
    return <p className="no-data">No expenses found. Add your first expense!</p>;
  }

  return (
    <div className="expense-list">
      {expenses.map(expense => (
        <ExpenseItem key={expense._id} expense={expense} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default ExpenseList;
