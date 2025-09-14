import { useState } from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AdminDashboard from './pages/AdminDashboard';
import AdminPanel from './pages/AdminPanel'; // Add this import
// Import your sub-page components (from previous response)
import TaskReminders from './pages/TaskReminders';
import UserList from './pages/UserList';
import SystemInfo from './pages/SystemInfo';
// Add imports for any other sub-pages...

function App() {
  return (
    <>
      <Router>
        <div>
          <Routes>
            <Route path="/" element={<Home />} />
            
            {/* Nested routes for admin dashboard */}
            <Route path="/admin-panel" element={<AdminDashboard />}>
              {/* Default sub-route: Shows AdminPanel when /admin-panel is opened */}
              <Route index element={<AdminPanel />} />
              
              {/* Sub-routes for sidebar items */}
              <Route path="task-reminders" element={<TaskReminders />} />
              <Route path="user-list" element={<UserList />} />
              <Route path="system-info" element={<SystemInfo />} />
              {/* Add more sub-routes here */}
            </Route>
            
            {/* Optional: Catch-all for unknown routes */}
            <Route path="*" element={<h1>404 - Page Not Found</h1>} />
          </Routes>
        </div>
      </Router>
    </>
  );
}

export default App;