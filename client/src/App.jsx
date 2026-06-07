import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Announcements from './pages/Announcements.jsx';
import Events from './pages/Events.jsx';
import Quiz from './pages/Quiz.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import MemberDashboard from './pages/MemberDashboard.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import AdminLayout from './pages/admin/AdminLayout.jsx';
import Dashboard from './pages/admin/Dashboard.jsx';
import HomeCms from './pages/admin/HomeCms.jsx';
import AdminAnnouncements from './pages/admin/Announcements.jsx';
import AdminEvents from './pages/admin/Events.jsx';
import QuizBuilder from './pages/admin/QuizBuilder.jsx';
import Analytics from './pages/admin/Analytics.jsx';
import Members from './pages/admin/Members.jsx';
import Notifications from './pages/admin/Notifications.jsx';
import Settings from './pages/admin/Settings.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/announcements" element={<Announcements />} />
        <Route path="/events" element={<Events />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<ProtectedRoute role="admin" />}>
          <Route path="/admin/*" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="home" element={<HomeCms />} />
            <Route path="announcements" element={<AdminAnnouncements />} />
            <Route path="events" element={<AdminEvents />} />
            <Route path="quiz-builder" element={<QuizBuilder />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="members" element={<Members />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Route>
        <Route element={<ProtectedRoute role="member" />}>
          <Route path="/member" element={<MemberDashboard />} />
        </Route>
      </Route>
    </Routes>
  );
}
