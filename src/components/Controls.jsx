import React from "react";
import "./Controls.css";

function Controls() {
  return (
    <div>
      <button className="btn-control active">Добавить</button>
      <button className="btn-control">История</button>
      <button className="btn-report">
        <span>📥</span> скачать
      </button>
    </div>
  );
}

export default Controls;
