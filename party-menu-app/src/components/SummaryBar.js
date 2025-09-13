import React from 'react';

function SummaryBar({ totalSelected }) {
  return (
    <div className="summary-bar">
      <p>Total Dish Selected: {totalSelected}</p>
      <button>Continue</button>
    </div>
  );
}

export default SummaryBar;
