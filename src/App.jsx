import React, { useState, useEffect } from "react";
export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [role, setRole] = useState("viewer");
  const [form, setForm] = useState({ amount: "", category: "Food", date: "" });
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("transactions"));
    if (data) setTransactions(data);
  }, []);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const handleSubmit = () => {
    if (!form.amount || !form.date) return;

    if (editIndex !== null) {
      const updated = [...transactions];
      updated[editIndex] = form;
      setTransactions(updated);
      setEditIndex(null);
    } else {
      setTransactions([...transactions, form]);
    }

    setForm({ amount: "", category: "Food", date: "" });
  };

  const handleEdit = (index) => {
    setForm(transactions[index]);
    setEditIndex(index);
  };

  const categoryTotals = {};
  transactions.forEach((t) => {
    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + Number(t.amount);
  });

  const highestCategory = Object.keys(categoryTotals).reduce((a, b) =>
    categoryTotals[a] > categoryTotals[b] ? a : b,
    Object.keys(categoryTotals)[0]
  );

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Finance Dashboard</h1>

      {/* Role Switch */}
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="border p-2 mb-4"
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>

      {/* Insights */}
      <div className="bg-gray-100 p-4 rounded mb-4">
        <h2 className="font-semibold">Insights</h2>
        {transactions.length === 0 ? (
          <p>No data</p>
        ) : (
          <p>Highest Spending Category: {highestCategory}</p>
        )}
      </div>

      {/* Form */}
      {role === "admin" && (
        <div className="mb-4">
          <input
            type="number"
            placeholder="Amount"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            className="border p-2 mr-2"
          />
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="border p-2 mr-2"
          />
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="border p-2 mr-2"
          >
            <option>Food</option>
            <option>Travel</option>
            <option>Shopping</option>
          </select>
          <button onClick={handleSubmit} className="bg-blue-500 text-white p-2">
            {editIndex !== null ? "Update" : "Add"}
          </button>
        </div>
      )}

      {/* Table */}
      {transactions.length === 0 ? (
        <p>No transactions available</p>
      ) : (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2">Amount</th>
              <th className="p-2">Category</th>
              <th className="p-2">Date</th>
              {role === "admin" && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {transactions.map((t, i) => (
              <tr key={i} className="text-center border-t">
                <td>{t.amount}</td>
                <td>{t.category}</td>
                <td>{t.date}</td>
                {role === "admin" && (
                  <td>
                    <button
                      onClick={() => handleEdit(i)}
                      className="text-blue-500"
                    >
                      Edit
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
