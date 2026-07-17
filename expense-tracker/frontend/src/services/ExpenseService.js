import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api/expenses';

class ExpenseService {
  getAllExpenses() {
    return axios.get(BASE_URL);
  }

  getExpenseById(id) {
    return axios.get(`${BASE_URL}/${id}`);
  }

  createExpense(expense) {
    return axios.post(BASE_URL, expense);
  }

  updateExpense(id, expense) {
    return axios.put(`${BASE_URL}/${id}`, expense);
  }

  deleteExpense(id) {
    return axios.delete(`${BASE_URL}/${id}`);
  }

  getTotal() {
    return axios.get(`${BASE_URL}/total`);
  }
}

export default new ExpenseService();
