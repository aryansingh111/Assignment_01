import React from "react";
import logo from '../assets/logo.png';
import { IoLogOutOutline } from "react-icons/io5";
import { FaDownload, FaFileAlt, FaExchangeAlt } from "react-icons/fa";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <img className="logoPng" src={logo} alt="Logo" />
      </div>

      <nav className="nav">
        <button className="nav-item load ">
          <FaDownload className="icon" />
          Loads 
        </button>
        <button className="nav-item disabled">
          <FaFileAlt className="icon" />
          Statements
        </button>
        <button className="nav-item">
          <FaExchangeAlt className="icon" />
          Transactions
        </button>
      </nav>

      <div className="logout">
          <IoLogOutOutline />
          <p>Logout</p></div>
    </aside>
  );
}
