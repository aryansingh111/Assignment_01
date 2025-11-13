import React from "react";

export default function HeaderControls({ companies, companyId, setCompanyId, accounts, accountId, setAccountId }) 
{
  return (
    <header className="header-controls">
      <div className="controls">

        <select 
          value={companyId} 
          onChange={(e) => setCompanyId(e.target.value)}>

          <option disabled value="">Company Name</option>

          {companies.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>

        <select
        value={accountId} 
        onChange={(e) => setAccountId(e.target.value)} disabled={!companyId}>
          <option disabled value="">Account Name</option>
          {accounts.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
        </select>

      </div>
    </header>
  );
}