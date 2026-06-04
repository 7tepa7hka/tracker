import { useState } from "react";
import "./TransactionForm.css";

function TransactionForm({ setTranscriptions }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || !title) return;

    const finalAmount =
      type === "expense" ? -Math.abs(Number(amount)) : Math.abs(Number(amount));

    const newTransaction = {
      id: Date.now(),
      title,
      amount: finalAmount,
      type,
    };

    setTranscriptions((prev) => [...prev, newTransaction]);

    setTitle("");
    setAmount("");
  };

  return (
    <form onSubmit={handleSubmit} className="transaction-form">
      <div className="input-group">
        <input
          type="text"
          placeholder="Название"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="number"
          placeholder="Сумма"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <div className="type-selector-box">
        <p className="selector-title">Что произошло?</p>
        <div className="type-buttons">
          <button
            type="button"
            className={`btn-income ${type === "income" ? "active" : ""}`}
            onClick={() => setType("income")}
          >
            Доход
          </button>

          <button
            type="button"
            className={`btn-expense ${type === "expense" ? "active" : ""}`}
            onClick={() => setType("expense")}
          >
            Расход
          </button>
        </div>
      </div>

      <button type="submit" className="btn-submit">
        Сохранить
      </button>
    </form>
  );
}

export default TransactionForm;
