import React from "react";
import TransactionItem from "./TransactionItem";
import "./TransactionList.css";

function TransactionList({ transcriptions }) {
  return (
    <div className="transaction-list-container">
      <h2 className="list-title">История операций</h2>
      {transcriptions.lengh === 0 ? (
        <p style={{ color: "#44", textAligh: "center" }}>Тут пусто</p>
      ) : (
        transcriptions.map((item) => (
          <TransactionItem key={item.id} item={item} />
        ))
      )}
    </div>
  );
}

export default TransactionList;
