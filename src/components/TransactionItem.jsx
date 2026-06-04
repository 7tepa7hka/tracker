import React from "react";
import "./TransactionItem.css";

function TransactionItem({ item }) {
  return (
    <div className="transaction-item">
      <span className="item-title">{item.title}</span>
      <span
        className={`item-amount ${item.amount < 0 ? "expense-color" : "income-color"}`}
      >
        {item.amount < 0 ? "" : "+"}
        {Number(item.amount).toLocaleString()} UZS
      </span>
    </div>
  );
}

export default TransactionItem;
