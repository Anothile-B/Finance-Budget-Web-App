/*import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'*/
/*import "./styles.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./Dashboard";
import AddExpense from "./AddExpense";
import Reports from "./Reports";
import History from "./History";*/
import './App.css'
import { useState } from 'react'
import {
  PieChart, Pie, Cell, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend
} from "recharts";


const COLORS = {
  rent: "#8b5cf6",         // purple
  groceries: "#ece948",    // yellow
  transport: "#f97316",    // orange
  entertainment: "#22c55e",// green
  utilities: "#3b82f6",    // blue
};
function App() {
  const monthlyBudget = 5000
  const [totalSpent, setTotalSpent] = useState(2378)

  const [showForm, setShowForm] = useState(false)
  const remaining = monthlyBudget - totalSpent

  const [view, setView] = useState('dashboard')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState('')
  const [category, setCategory] = useState('')
  const[description, setDescription] = useState('')
  const[receipt, setReceipt] = useState('')

 const [expenses, setExpenses] = useState([
  { id: 1, amount: 1000, category: "rent", date: "2025-03-01", description: "Rent" },
  { id: 2, amount: 500, category: "groceries", date: "2025-03-05", description: "Food" },
  { id: 3, amount: 300, category: "transport", date: "2025-03-10", description: "Taxi" },
  { id: 4, amount: 300, category: "utilities", date: "2025-03-15", description: "Electricity" },
  { id: 5, amount: 278, category: "entertainment", date: "2025-03-18", description: "Movies" },
]);
  const handleSave = () => {
    if (!amount || !category || !date) return

    const newExpense = {
      id: Date.now(),
      amount: Number(amount),
      description,
      category,
      date,
    }
    setExpenses([newExpense, ...expenses])
    setTotalSpent(prev => prev + Number(amount))

    // Clear form
    setAmount('')
    setDescription('')
    setCategory('')
    setDate('')
    setReceipt(null)

    setShowForm(false)
  }
// Group by category
const allCategories = ["rent", "groceries", "transport", "utilities", "entertainment"];

const categoryData = allCategories.map(cat => {
  const found = expenses.filter(e => e.category === cat);
  const total = found.reduce((sum, e) => sum + e.amount, 0);

  return {
    name: cat,
    value: total
  };
});

// Monthly data (simple version)
const monthlyData = expenses.map((e) => ({
  name: e.date,
  amount: e.amount,
}));
  
    return (
  <div className="dashboard">

    {/* DASHBOARD VIEW */}
    {view === 'dashboard' && (
      <>
        {/* HEADER */}
        <div className="header">
          <div className="logo-section">
            <div className="logo"></div>
            <h2>MoneyWise</h2>
          </div>
          <div className="logout">Logout</div>
        </div>

        <div className="page-title">Dashboard</div>
        <div className="subtitle">Overview of your monthly budget</div>

        {/* CARDS */}
        <div className="cards">

          <div className="card">
            <div className="icon-box blue"></div>
            <h4>Monthly Budget</h4>
            <h2>R{monthlyBudget}</h2>
          </div>

          <div className="card">
            <div className="icon-box orange"></div>
            <h4>Total Spent</h4>
            <h2>R{totalSpent}</h2>

            <div className="progress">
              <div
                className="progress-fill"
                style={{ width: `${(totalSpent / monthlyBudget) * 100}%` }}
              ></div>
            </div>

            <small>
              {((totalSpent / monthlyBudget) * 100).toFixed(1)}% of budget
            </small>
          </div>

          <div className="card">
            <div className="icon-box green"></div>
            <h4>Remaining Budget</h4>
            <h2 style={{ color: "#16a34a" }}>R{remaining}</h2>
          </div>

        </div>

        {/* BUTTONS */}
        <div className="buttons">
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            + Add New Expense
          </button>

          <button className="btn btn-outline" onClick={() => setView('report')}>
            View Reports
          </button>
        </div>

        {/* FORM */}
        {showForm && (
          <div className="form">
            <h2>Add Expense</h2>

            <input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Select Category</option>
              <option value="groceries">Groceries</option>
              <option value="transport">Transport</option>
              <option value="utilities">Utilities</option>
              <option value="entertainment">Entertainment</option>
              <option value="rent">Rent</option>
            </select>

            <input
              type="text"
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <input
              type="file"
              onChange={(e) => setReceipt(e.target.files[0])}
            />

            <button className="btn btn-primary" onClick={handleSave}>
              Save
            </button>
          </div>
        )}

        {/* RECENT EXPENSES */}
        <div className="expenses">
          <h2>Recent Expenses</h2>

          {expenses.slice(0, 5).map((expense) => (
            <div key={expense.id} className="expense-item">
  <div>
    <p>{expense.description}</p>
    <small>{expense.category} • {expense.date}</small>
  </div>
  <strong>R{expense.amount}</strong>
</div>
          ))}
        </div>
      </>
    )}

    {/* REPORT VIEW */}
    {view === 'report' && (
  <>

    {/* HEADER */}
    <div className="header">
      <div className="logo-section">
        <div className="logo"></div>
        <h2>MoneyWise</h2>
      </div>
    </div>

    <div className="page-title">Reports</div>

    {/* FILTER */}
    <div className="filter-bar">
      <span>Filter by Month</span>
      <select>
        <option>All Time</option>
        <option>March</option>
        <option>April</option>
      </select>
    </div>

    {/* SUMMARY CARDS */}
    <div className="cards">

      <div className="card small">
        <h4>Total Spent</h4>
        <h2>R{totalSpent}</h2>
        <small>All time</small>
      </div>

      <div className="card small">
        <h4>Categories</h4>
        <h2>{categoryData.length}</h2>
        <small>Active categories</small>
      </div>

      <div className="card small">
        <h4>Transactions</h4>
        <h2>{expenses.length}</h2>
        <small>Total expenses recorded</small>
      </div>

    </div>

    {/* PIE CHART */}
    <div className="chart-box">
      <h3>Spending by Category</h3>

      <PieChart width={350} height={260}>
        <Pie
  data={categoryData}
  dataKey="value"
  nameKey="name"
  outerRadius={90}
  innerRadius={50}
  label={({ name, percent }) =>
    `${name} ${(percent * 100).toFixed(0)}%`
  }
>
          {categoryData.map((entry, index) => (
            <Cell key={index} fill={COLORS[entry.name]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>

    {/* BAR CHART */}
    <div className="chart-box">
      <h3>Category Breakdown</h3>

      <BarChart width={500} height={250} data={categoryData}>
        <CartesianGrid strokeDasharray="2 2" />
       <Bar dataKey="value" radius={[10,10,0,0]}>
  {categoryData.map((entry, index) => (
    <Cell key={index} fill={COLORS[entry.name]} />
  ))}
</Bar>
      </BarChart>
    </div>

    {/* TABLE */}
    <div className="table">
      <h3>Detailed Breakdown</h3>

      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>Amount</th>
            <th>% of Total</th>
            <th>Transactions</th>
          </tr>
        </thead>

        <tbody>
          {categoryData.map((cat) => {
            const percentage = ((cat.value / totalSpent) * 100).toFixed(1);

            return (
              <tr key={cat.name}>
                <td>
                  <span
                    className="dot"
                    style={{ background: COLORS[cat.name] }}
                  ></span>
                  {cat.name}
                </td>
                <td>R{cat.value}</td>
                <td>{percentage}%</td>
                <td>1</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>

    <button className="btn btn-outline" onClick={() => setView('dashboard')}>
      ← Back to Dashboard
    </button>

  </>
)}
</div>
    )
  }
export default App