import React, { useState } from "react";
import "./Dashboard.css";

const Dashboard = ({ userId }) => {
  const [activeItem, setActiveItem] = useState("");

  const recentData = [
    { name: "4:: 56721", date: "04/08/2025", time: "16:24", id: "13200" },
    { name: "4:: 78231", date: "03/08/2025", time: "13:20", id: "13200" },
    { name: "3:: 72582", date: "03/08/2025", time: "13:20", id: "12520" },
    { name: "6:: 45821", date: "04/08/2025", time: "12:05", id: "14132" },
    { name: "2:: 73491", date: "04/08/2025", time: "10:07", id: "10332" },
    { name: "5:: 65721", date: "03/08/2025", time: "13:03", id: "15222" },
    { name: "4:: 53251", date: "03/08/2025", time: "09:25", id: "15222" },
  ];

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2 className="logo">Menu</h2>
        <ul className="menu">
          <li
            className={activeItem === "Notifications" ? "active" : ""}
            onClick={() => setActiveItem("Notifications")}
          >
            Notifications
          </li>
          <li
            className={activeItem === "Recent" ? "active" : ""}
            onClick={() => setActiveItem("Recent")}
          >
            Recent
          </li>
          <li
            className={activeItem === "Submissions" ? "active" : ""}
            onClick={() => setActiveItem("Submissions")}
          >
            Submissions
          </li>
        </ul>

        <h3 className="section-title">Local</h3>
        <ul className="menu">
          <li>V.01</li>
          <li>V.02</li>
          <li>V.03</li>
          <li>V.04</li>
        </ul>

        <div className="bottom-link">
          <a href="#">All Directories</a>
        </div>
      </aside>

      <main className="content">
        <div className="header-bar">
          <span className="user-id">USER{userId}</span>
        </div>

        {activeItem === "Notifications" && (
          <h1>Notifications will appear here.</h1>
        )}

        {activeItem === "Recent" && (
          <div className="recent-table">
            <h2>Recent</h2>
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>ID</th>
                </tr>
              </thead>
              <tbody>
                {recentData.map((item, index) => (
                  <tr key={index}>
                    <td>{item.name}</td>
                    <td>{item.date}</td>
                    <td>{item.time}</td>
                    <td>{item.id}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
