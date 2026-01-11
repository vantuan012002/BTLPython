import React, { useState, useEffect } from "react";
import AdminSideBar from "./AdminSideBar";
import AdminHeader from "./AdminHeader";
import "../styles/admin.css";

const AdminLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [newOrders, setNewOrders] = useState(0);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/dashboard_metrics/")
      .then((res) => res.json())
      .then((data) => {
        setNewOrders(data.new_orders);
      })

  }, []);


  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setSidebarOpen(false); //mobile view
      } else {
        setSidebarOpen(true); //destop
      }
    };
    handleResize(); //initial check

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);

  return (
    <div className="d-flex">
      {sidebarOpen && <AdminSideBar />}
      <div
        id="page-content-wrapper"
        className={`w-100 ${sidebarOpen ? "with-sidebar" : "full-width"}`}
      >
        <AdminHeader toggleSidebar={toggleSidebar} newOrders={newOrders} />
        <div className="container-fluid mt-4">{children}</div>
      </div>
    </div>
  );
};

export default AdminLayout;
