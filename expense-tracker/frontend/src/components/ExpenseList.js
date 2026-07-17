import React from 'react';

const CATEGORY_COLORS = {
  Food: '#f97316',
  Travel: '#3b82f6',
  Shopping: '#ec4899',
  Bills: '#ef4444',
  Entertainment: '#8b5cf6',
  Health: '#10b981',
  Other: '#6b7280'
};

function ExpenseList({ expenses, onEdit, onDelete }) {
  if (!expenses || expenses.length === 0) {
    return <p className="empty-state">No expenses yet. Add your first expense above!</p>;
  }

  return (
    <div className="table-wrapper">
      <table className="expense-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id}>
              <td>{expense.title}</td>
              <td>
                <span
                  className="category-badge"
                  style={{ backgroundColor: CATEGORY_COLORS[expense.category] || '#6b7280' }}
                >
                  {expense.category}
                </span>
              </td>
              <td className="amount">₹{Number(expense.amount).toFixed(2)}</td>
              <td>{expense.date}</td>
              <td>{expense.description}</td>
              <td className="actions">
                <button className="btn btn-edit" onClick={() => onEdit(expense)}>Edit</button>
                <button className="btn btn-delete" onClick={() => onDelete(expense.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ExpenseList;
