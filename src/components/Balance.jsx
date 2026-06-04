import React from "react";
import "./Balance.css";

function Balance({ transcriptions }) {
  const balance = transcriptions.reduce(
    (sum, item) => sum + Number(item.amount),
    0,
  );

  return (
    <div className="balance-container">
      <p className="balance-label">Текущий баланс</p>
      <h1 className="balance-value">
        {balance.toLocaleString()} <span className="currency">USZ</span>
      </h1>
    </div>
  );
}

export default Balance;
