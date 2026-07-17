import React, { useState, useEffect } from 'react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import ExpenseService from './services/ExpenseService';
import './App.css';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [editingExpense, setEditingExpense] = useState(null);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = () => {
    setLoading(true);
    ExpenseService.getAllExpenses()
      .then((res) => {
        setExpenses(res.data);
        const sum = res.data.reduce((acc, e) => acc + Number(e.amount), 0);
        setTotal(sum);
        setError('');
      })
      .catch(() => {
        setError('Could not connect to backend. Make sure the Spring Boot server is running on port 8080.');
      })
      .finally(() => setLoading(false));
  };

  const handleAddOrUpdate = (expenseData) => {
    if (editingExpense) {
      ExpenseService.updateExpense(editingExpense.id, expenseData)
        .then(() => {
          setEditingExpense(null);
          loadExpenses();
        })
        .catch(() => setError('Failed to update expense.'));
    } else {
      ExpenseService.createExpense(expenseData)
        .then(() => loadExpenses())
        .catch(() => setError('Failed to add expense.'));
    }
  };

  const handleEdit = (expense) => {
    setEditingExpense(expense);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingExpense(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      ExpenseService.deleteExpense(id)
        .then(() => loadExpenses())
        .catch(() => setError('Failed to delete expense.'));
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>💰 Daily Expense Tracker</h1>
        <p>Track your daily spending with ease</p>
      </header>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="summary-card">
        <span>Total Expenses</span>
        <h2>₹{total.toFixed(2)}</h2>
      </div>

      <ExpenseForm
        onSubmit={handleAddOrUpdate}
        editingExpense={editingExpense}
        onCancelEdit={handleCancelEdit}
      />

      <div className="list-section">
        <h2>All Expenses ({expenses.length})</h2>
        {loading ? (
          <p>Loading expenses...</p>
        ) : (
          <ExpenseList expenses={expenses} onEdit={handleEdit} onDelete={handleDelete} />
        )}
      </div>
    </div>
  );
}

export default App;
