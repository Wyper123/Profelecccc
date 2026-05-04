import { useState } from "react";
import AppShell from "../../components/AppShell";
import AdminDashboard from "./AdminDashboard";
import { AdminAppointments, AdminDoctors, AdminSchedule, AdminPatients, AdminReports, AdminSettings } from "./AdminPages";

const NAV = [
  { label: "Main", items: [
    { id: "dashboard",    icon: "⊞",   label: "Dashboard" },
    { id: "appointments", icon: "📅",  label: "Appointments", badge: 4 },
    { id: "doctors",      icon: "👨‍⚕️", label: "Doctors" },
    { id: "schedule",     icon: "🗓",   label: "Schedules" },
    { id: "patients",     icon: "🧑‍🤝‍🧑", label: "Patients" },
  ]},
  { label: "Management", items: [
    { id: "reports",  icon: "📊", label: "Reports & Analytics" },
    { id: "settings", icon: "⚙️", label: "System Settings" },
  ]},
];

function AdminLayout({ user, onLogout }) {
  const [page, setPage] = useState("dashboard");
  const renderPage = () => {
    switch (page) {
      case "appointments": return <AdminAppointments />;
      case "doctors":      return <AdminDoctors />;
      case "schedule":     return <AdminSchedule />;
      case "patients":     return <AdminPatients />;
      case "reports":      return <AdminReports />;
      case "settings":     return <AdminSettings />;
      default:             return <AdminDashboard />;
    }
  };
  return <AppShell user={user} navItems={NAV} page={page} setPage={setPage} onLogout={onLogout}>{renderPage()}</AppShell>;
}
export default AdminLayout;