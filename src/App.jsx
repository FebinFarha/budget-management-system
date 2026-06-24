import React, { useState } from "react";
import "./App.css";

function App() {
  const [income, setIncome] = useState("");
  const [expenseName, setExpenseName] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [expenses, setExpenses] = useState([]);

  const addExpense = () => {
    if (expenseName === "" || expenseAmount === "") {
      alert("Please fill all fields");
      return;
    }

    const newExpense = {
      id: Date.now(),
      name: expenseName,
      amount: Number(expenseAmount),
    };

    setExpenses([...expenses, newExpense]);

    setExpenseName("");
    setExpenseAmount("");
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  const totalExpense = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  const balance = Number(income || 0) - totalExpense;

  return (
    <div className="container">
      <h1>Budget Management System</h1>

      <div className="card">
        <h2>Income</h2>

        <input
          type="number"
          placeholder="Enter Income"
          value={income}
          onChange={(e) => setIncome(e.target.value)}
        />
      </div>

      <div className="card">
        <h2>Add Expense</h2>

        <input
          type="text"
          placeholder="Expense Name"
          value={expenseName}
          onChange={(e) => setExpenseName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Expense Amount"
          value={expenseAmount}
          onChange={(e) => setExpenseAmount(e.target.value)}
        />

        <button onClick={addExpense}>Add Expense</button>
      </div>

      <div className="summary">
        <div className="box">
          <h3>Total Income</h3>
          <p>₹{income || 0}</p>
        </div>

        <div className="box">
          <h3>Total Expenses</h3>
          <p>₹{totalExpense}</p>
        </div>

        <div className="box">
          <h3>Balance</h3>
          <p>₹{balance}</p>
        </div>
      </div>

      <div className="card">
        <h2>Expense List</h2>

        {expenses.length === 0 ? (
          <p>No expenses added.</p>
        ) : (
          <ul>
            {expenses.map((expense) => (
              <li key={expense.id}>
                <span>
                  {expense.name} - ₹{expense.amount}
                </span>

                <button
                  className="delete-btn"
                  onClick={() => deleteExpense(expense.id)}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;