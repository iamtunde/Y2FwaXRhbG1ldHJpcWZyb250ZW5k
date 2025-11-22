import React, { useState, useEffect } from "react";
import api from "../api";

const TransactionList = () => {
  const [transactions, setTransactions] = useState([]);
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [perPage] = useState(10);
  const [summary, setSummary] = useState({ total_in: 0, total_out: 0 });
  const [dateRange, setDateRange] = useState({ from: "", to: "" });
  const [meta, setMeta] = useState({ page: 1, per_page: 10, total: 0 });

  const fetchTransactions = async (goToPage = page) => {
    setLoading(true);

    try {
      const params = {
        page: goToPage,
        per_page: perPage,
      };

      if (query) params.q = query;
      if (type) params.type = type;
      if (dateRange.from) params.from = dateRange.from;
      if (dateRange.to) params.to = dateRange.to;

      const res = await api.get("/transactions", { params });

      setTransactions(res.data.data || []);
      setSummary(res.data.summary);
      setMeta(res.data.meta);
      setPage(res.data.meta.page);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleSearch = () => {
    fetchTransactions(1);
  };

  const handlePageChange = (newPage) => {
    fetchTransactions(newPage);
  };

  return (
    <div>
      <h2>Transactions</h2>

      {/* Summary */}
      <div style={{ marginBottom: "20px" }}>
        <strong>Total In:</strong> {summary.total_in} &nbsp; | &nbsp;
        <strong>Total Out:</strong> {summary.total_out}
      </div>

      {/* Filters */}
      <div style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Search reference..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ marginRight: "10px" }}
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          style={{ marginRight: "10px" }}
        >
          <option value="">All</option>
          <option value="credit">Credit</option>
          <option value="debit">Debit</option>
        </select>

        {/* Date Range */}
        <input
          type="date"
          value={dateRange.from}
          onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
          style={{ marginRight: "10px" }}
        />
        <input
          type="date"
          value={dateRange.to}
          onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
          style={{ marginRight: "10px" }}
        />

        <button onClick={handleSearch}>Search</button>
      </div>

      {/* Table */}
      {loading ? (
        <p>Loading...</p>
      ) : transactions.length === 0 ? (
        <p>No transactions found.</p>
      ) : (
        <table border="1" cellPadding="5">
          <thead>
            <tr>
              <th>ID</th>
              <th>Wallet ID</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Reference</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx.id}>
                <td>{tx.id}</td>
                <td>{tx.wallet_id}</td>
                <td>{tx.type}</td>
                <td>{tx.amount}</td>
                <td>{tx.reference}</td>
                <td>{new Date(tx.created_at).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Pagination */}
      <div style={{ marginTop: "20px" }}>
        <button
          disabled={meta.page === 1}
          onClick={() => handlePageChange(meta.page - 1)}
        >
          Prev
        </button>

        <span style={{ margin: "0 10px" }}>
          Page {meta.page} of {Math.ceil(meta.total / meta.per_page)}
        </span>

        <button
          disabled={meta.page >= Math.ceil(meta.total / meta.per_page)}
          onClick={() => handlePageChange(meta.page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default TransactionList;
