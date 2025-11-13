import React from "react";

export default function LoadTable({ transactions = [] }) {
  return (
    <div className="table-wrap">
      <table className="loads-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Credit</th>
            <th>A/c Balance</th>
            <th>UTR/RRN</th>
            <th>A/c No / UPI</th>
          </tr>
        </thead>
        <tbody>
          {transactions.length === 0 && (
            <tr>
              <td colSpan="5" className="no-data">
                No transactions
              </td>
            </tr>
          )}
          {transactions.map((t, i) => (
            <tr key={i}>
              <td>{t.date}</td>
              <td style={{ color: "green" }}>
                {t.credit?.toLocaleString("en-IN")
                  ? `₹ ${t.credit.toLocaleString("en-IN")}`
                  : "-"}
              </td>
              <td>
                {t.balance?.toLocaleString("en-IN")
                  ? `₹ ${t.balance.toLocaleString("en-IN")}`
                  : "-"}
              </td>
              <td>{t.utr}</td>
              <td>{t.upi}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
