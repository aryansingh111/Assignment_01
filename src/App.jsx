import React, { useEffect, useState } from "react";
import Sidebar from "./Components/Sidebar";
import HeaderControls from "./Components/HeaderControls";
import BalanceCard from "./Components/BalanceCard";
import LoadTable from "./Components/LoadTable";
import "./App.css";

export default function App() {
  const [data, setData] = useState(null);
  const [companyId, setCompanyId] = useState("");
  const [accountId, setAccountId] = useState("");

  useEffect(() => {
    fetch("/mockData.json")
      .then(res => res.json())
      .then(json => setData(json))
      .catch(err => console.error("Failed to load mock data", err));
  }, []);

  const selectedCompany = data?.companies?.find(c => c.id === companyId);
  const selectedAccount = selectedCompany?.accounts?.find(a => a.id === accountId);

  return (
    <div className="app-root">
      <Sidebar />
      <div className="main-area">
        
        <HeaderControls
          companies={data?.companies || []}
          companyId={companyId}
          setCompanyId={(id) => { setCompanyId(id); setAccountId(""); }}
          accounts={selectedCompany?.accounts || []}
          accountId={accountId}
          setAccountId={setAccountId}
        />

        <div className="content-body">
          {!selectedAccount && (
            <div className="placeholder">Select a company and account to view details.</div>
          )}

          {selectedAccount && (
            <>
              <BalanceCard balance={selectedAccount.balance} />
              <h4 className="section-title">Latest Loads are displayed here</h4>
              <LoadTable transactions={selectedAccount.transactions} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
