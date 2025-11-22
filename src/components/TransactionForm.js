import React, { useState } from "react";
import api from "../api";
import { v4 as uuidv4 } from "uuid";

const TransactionForm = ({ onSuccess }) => {
  const [walletId, setWalletId] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("credit");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Basic frontend validation
    if (!walletId || !amount || isNaN(amount) || amount <= 0) {
      setError("Please enter valid wallet ID and amount.");
      return;
    }

    try {
      const payload = {
        wallet_id: parseInt(walletId),
        amount: parseFloat(amount),
        type,
        reference: "TRX-" + Math.floor(Math.random() * 1000000),
        idempotency_key: uuidv4(),
      };

      const res = await api.post("/transactions", payload);

      onSuccess && onSuccess(res.data.data);
      setWalletId("");
      setAmount("");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Transaction failed.");
    }
  };

  return (
    <div>
      <h2>Create Transaction</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Wallet ID:</label>
          <input
            type="number"
            value={walletId}
            onChange={(e) => setWalletId(e.target.value)}
          />
        </div>
        <div>
          <label>Amount:</label>
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
        <div>
          <label>Type:</label>
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="credit">Credit</option>
            <option value="debit">Debit</option>
          </select>
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default TransactionForm;
