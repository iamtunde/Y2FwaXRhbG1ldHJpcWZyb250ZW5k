import React, { useState } from "react";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";

function App() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div style={{ padding: "2rem" }}>
      <TransactionForm onSuccess={() => setRefresh(!refresh)} />
      <hr />
      <TransactionList key={refresh} />
    </div>
  );
}

export default App;
