import React, { useState } from 'react';
import { FaBars, FaBell, FaSignOutAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
const AdminHeader = ({ toggleSidebar, sidebarOpen, newOrders }) => {

  const navigate = useNavigate();
  const handleLogin = () => {
    localStorage.removeItem("adminUser");
    navigate('/admin-login');
  }
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom px-3 shadow-sm">

      <button class="btn btn-outline-primary me-3" onClick={toggleSidebar}>
        {sidebarOpen ? <FaChevronLeft /> : <FaChevronRight />}
      </button>

      <span className="navbar-brand fw-semibold"><i className="fas fa-utensils me-2"></i>Food Ordering System</span>
      <button className="navbar-toggler p-0 ms-auto" >
        <FaBars />
      </button>

      <div className="collapse navbar-collapse" >
        <ul className="navbar-nav ms-auto align-items-center gap 3">
          <li className="nav-item position-relative">
            <button className="btn btn-outline-secondary position-relative"
            onClick={() =>
              {
                if(newOrders>0){
                  navigate('/order-not-confirm')
                }
              }}
              title={newOrders > 0 ?'Viiew New Order': "No new Orders"}
            >
              
              <FaBell />
              <span className='badge bg-danger position-absollute top-0 start-80  '>{newOrders}</span>
              
            </button>
          </li>
          <li className="nav-item">
            <button className="btn btn-outline-danger" onClick={handleLogin}>
              <FaSignOutAlt />  LogOut
            </button>
          </li>
        </ul>
      </div>
    </nav>
  )
}
export default AdminHeader;