import { useState, useEffect } from "react";
import { allDoctors, scheduleData } from "../../data/mockData";
import { getAppointments, updateAppointmentStatus, getPatients, saveAppointments, saveNotifications } from "../../data/storage";
import { useModal } from "../../components/ModalContext";
import "./Admin.css";

// ========== APPOINTMENTS ==========
const filters = ["all", "pending", "confirmed", "cancelled"];

export function AdminAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [filter, setFilter] = useState("all");
  const { showAlert, showConfirm } = useModal();

  const loadAppointments = () => {
    setAppointments(getAppointments());
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const handleConfirm = async (id) => {
    updateAppointmentStatus(id, "confirmed");
    loadAppointments();
    await showAlert("Appointment confirmed.", "Success");
  };

  const handleCancel = async (id) => {
    const yes = await showConfirm("Cancel this appointment?", "Confirm Cancel");
    if (yes) {
      updateAppointmentStatus(id, "cancelled");
      loadAppointments();
      await showAlert("Appointment cancelled.", "Cancelled");
    }
  };

  const filtered = filter === "all" ? appointments : appointments.filter(a => a.status === filter);

  return (
    <div className="page-enter">
      <div className="page-header">
        <div><div className="page-title">All Appointments</div><div className="page-sub">Patient‑submitted appointments</div></div>
      </div>
      <div className="card">
        <div className="card-header">
          <div style={{ display: "flex", gap: 8 }}>
            {filters.map(f => (
              <button key={f} className={`btn ${filter === f ? "btn-primary" : "btn-outline"}`} onClick={() => setFilter(f)}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <table className="data-table">
          <thead><tr><th>Patient</th><th>Doctor</th><th>Date</th><th>Time</th><th>Type</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {filtered.map(a => (
              <tr key={a.id}>
                <td><strong>{a.patientName}</strong><br/><span style={{fontSize:11}}>{a.patientEmail}</span></td>
                <td>{a.doctorName}<br/><span style={{fontSize:11}}>{a.doctorSpec}</span></td>
                <td>{a.date}</td><td>{a.time}</td><td>{a.appointmentType}</td>
                <td><span className={`badge ${a.status}`}>{a.status}</span></td>
                <td>
                  {a.status === "pending" && (
                    <>
                      <button className="btn btn-primary" style={{marginRight:8}} onClick={() => handleConfirm(a.id)}>Confirm</button>
                      <button className="btn btn-danger" onClick={() => handleCancel(a.id)}>Cancel</button>
                    </>
                  )}
                  {a.status === "confirmed" && "✓ Confirmed"}
                  {a.status === "cancelled" && "✗ Cancelled"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ========== DOCTORS ==========
export function AdminDoctors() {
  return (
    <div className="page-enter">
      <div className="page-header"><div><div className="page-title">Manage Doctors</div><div className="page-sub">Add, edit, or remove doctors.</div></div><button className="btn btn-primary">+ Add Doctor</button></div>
      <div className="doctor-grid">
        {allDoctors.map(d => (
          <div className="doctor-card" key={d.id}>
            <div className="doctor-avatar" style={{ background: d.color }}>{d.init}</div>
            <div className="doctor-name">{d.name}</div>
            <div className="doctor-spec">{d.spec}</div>
            <div className="doctor-meta"><span className="doctor-tag">📅 {d.days}</span><span className="doctor-tag">🕐 {d.time}</span><span className="doctor-tag">📋 {d.cases} cases</span></div>
            <div style={{ display: "flex", gap: 8, marginTop: 12 }}><button className="btn btn-outline">Edit</button><button className="btn btn-danger">Remove</button></div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ========== SCHEDULE ==========
const DAYS = [{key:"mon",label:"Monday"},{key:"tue",label:"Tuesday"},{key:"wed",label:"Wednesday"},{key:"thu",label:"Thursday"},{key:"fri",label:"Friday"}];

export function AdminSchedule() {
  return (
    <div className="page-enter">
      <div className="page-header"><div><div className="page-title">Manage Schedules</div><div className="page-sub">View and edit doctor schedules.</div></div><button className="btn btn-primary">+ Add Schedule</button></div>
      <div className="two-col">
        <div>{DAYS.slice(0,3).map(({key,label}) => <div className="schedule-day" key={key}><div className="day-label">{label}</div>{scheduleData[key].map((s,i) => <div className="schedule-slot" key={i}><div className="slot-bar" style={{background:s.color}}/><div className="slot-time">{s.time}</div><div><div className="slot-doctor">{s.doctor}</div><div className="slot-spec">{s.spec}</div></div></div>)}</div>)}</div>
        <div>{DAYS.slice(3).map(({key,label}) => <div className="schedule-day" key={key}><div className="day-label">{label}</div>{scheduleData[key].map((s,i) => <div className="schedule-slot" key={i}><div className="slot-bar" style={{background:s.color}}/><div className="slot-time">{s.time}</div><div><div className="slot-doctor">{s.doctor}</div><div className="slot-spec">{s.spec}</div></div></div>)}</div>)}</div>
      </div>
    </div>
  );
}

// ========== PATIENTS (REAL) ==========
export function AdminPatients() {
  const [patients, setPatients] = useState([]);
  const { showAlert } = useModal();

  useEffect(() => { setPatients(getPatients()); }, []);

  return (
    <div className="page-enter">
      <div className="page-header">
        <div><div className="page-title">Patient Records</div><div className="page-sub">Registered patients.</div></div>
        <button className="btn btn-primary" onClick={async () => await showAlert("Patients register via the login page.")}>
          + Register Patient
        </button>
      </div>
      <div className="card">
        <table className="data-table">
          <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>DOB</th><th>Action</th></tr></thead>
          <tbody>
            {patients.map((p,idx) => <tr key={idx}><td>{p.name}</td><td>{p.email}</td><td>{p.phone||"—"}</td><td>{p.dob||"—"}</td><td><button className="btn btn-outline">View</button></td></tr>)}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ========== REPORTS ==========
const monthlyData = [{ month: "Nov", value: 68 }, { month: "Dec", value: 74 }, { month: "Jan", value: 59 }, { month: "Feb", value: 83 }, { month: "Mar", value: 91 }, { month: "Apr", value: 128 }];
const maxVal = Math.max(...monthlyData.map(d => d.value));
const topDoctors = [
  { name: "Dr. Clara Tan", spec: "Internal Medicine", color: "#f43f5e", cases: 41, pct: 92 },
  { name: "Dr. Maria Santos", spec: "Cardiology", color: "#6366f1", cases: 34, pct: 76 },
  { name: "Dr. Rosa Villanueva", spec: "Pediatrics", color: "#10b981", cases: 28, pct: 63 },
];

export function AdminReports() {
  return (
    <div className="page-enter">
      <div className="page-header"><div><div className="page-title">Reports & Analytics</div><div className="page-sub">Hospital performance data.</div></div><button className="btn btn-primary">⬇ Export PDF</button></div>
      <div className="report-stat-row">
        {[{ label: "Total Appointments", value: "??", icon: "📅" }, { label: "Avg. Daily Patients", value: "??", icon: "🧑‍🤝‍🧑" }, { label: "Cancellation Rate", value: "??", icon: "❌" }, { label: "Avg. Wait Time", value: "??", icon: "⏱" }].map(s => <div className="report-stat-card" key={s.label}><div className="rsc-icon">{s.icon}</div><div className="rsc-value">{s.value}</div><div className="rsc-label">{s.label}</div></div>)}
      </div>
      <div className="report-grid">
        <div className="card"><div className="card-header"><div className="card-title">Monthly Appointments (Demo)</div></div><div className="bar-chart">{monthlyData.map(d => <div className="bar-col" key={d.month}><div className="bar-value">{d.value}</div><div className="bar-wrap"><div className="bar-fill" style={{ height: `${(d.value / maxVal) * 100}%` }} /></div><div className="bar-label">{d.month}</div></div>)}</div></div>
        <div className="card"><div className="card-header"><div className="card-title">Top Doctors by Cases (Demo)</div></div><div className="top-doctors-list">{topDoctors.map((d,i) => <div className="top-doc-row" key={d.name}><div className="top-doc-rank">#{i+1}</div><div className="top-doc-avatar" style={{ background: d.color }}>{d.name.split(" ")[1][0]}{d.name.split(" ")[2]?.[0]}</div><div className="top-doc-info"><div className="top-doc-name">{d.name}</div><div className="top-doc-spec">{d.spec}</div></div><div className="top-doc-bar-wrap"><div className="top-doc-bar-track"><div className="top-doc-bar-fill" style={{ width: `${d.pct}%`, background: d.color }} /></div></div><div className="top-doc-count">{d.cases} cases</div></div>)}</div></div>
      </div>
    </div>
  );
}

// ========== Toggle Component ==========
function Toggle({ on, onChange }) {
  return <div className={`toggle ${on ? "on" : ""}`} onClick={() => onChange(!on)}><div className="toggle-knob" /></div>;
}

// ========== SETTINGS (UPDATED) ==========
export function AdminSettings() {
  const [tab, setTab] = useState("general");
  const [notifs, setNotifs] = useState({ appt: true, reminder: true, sms: false, email: true });
  const [autoConfirm, setAutoConfirm] = useState(false);
  const { showAlert, showConfirm } = useModal();
  const tabs = [
    { id: "general", icon: "🏥", label: "General" },
    { id: "notifications", icon: "🔔", label: "Notifications" },
    { id: "appointments", icon: "📅", label: "Appointments" },
    { id: "security", icon: "🔒", label: "Security" },
    { id: "demo", icon: "🧪", label: "Demo Data" }
  ];

  const handleResetDemo = async () => {
    const yes = await showConfirm(
      "This will remove all demo appointments and notifications. Real data will not be affected. Continue?",
      "Reset Demo Data"
    );
    if (!yes) return;

    const appts = getAppointments().filter(a => !a.id.startsWith("demo-"));
    saveAppointments(appts);
    saveNotifications([]);
    await showAlert("Demo data has been cleared.", "Success");
  };

  return (
    <div className="page-enter">
      <div className="page-header"><div><div className="page-title">System Settings</div><div className="page-sub">Configure system-wide preferences.</div></div><button className="btn btn-primary">Save Changes</button></div>
      <div className="settings-layout">
        <div className="settings-nav card">{tabs.map(t => <div key={t.id} className={`settings-nav-item ${tab === t.id ? "active" : ""}`} onClick={() => setTab(t.id)}><span>{t.icon}</span> {t.label}</div>)}</div>
        <div className="card">
          {tab === "general" && (<><div className="card-header"><div className="card-title">Hospital Information</div></div><div className="form-row"><div className="form-group"><label className="form-label">Hospital Name</label><input className="form-input" defaultValue="MediCare General Hospital" /></div><div className="form-group"><label className="form-label">Phone</label><input className="form-input" defaultValue="+63 2 8888 0000" /></div></div><div className="form-group"><label className="form-label">Email</label><input className="form-input" defaultValue="info@medicare.ph" /></div></>)}
          {tab === "notifications" && (<><div className="card-header"><div className="card-title">Notification Preferences</div></div><div className="toggle-list">{Object.entries(notifs).map(([k,v]) => <div className="toggle-row" key={k}><div><div className="toggle-label">{k}</div></div><Toggle on={v} onChange={val => setNotifs({...notifs, [k]:val})} /></div>)}</div></>)}
          {tab === "appointments" && (<><div className="card-header"><div className="card-title">Appointment Configuration</div></div><div className="toggle-row"><div><div className="toggle-label">Auto-confirm</div></div><Toggle on={autoConfirm} onChange={setAutoConfirm} /></div></>)}
          {tab === "security" && (<><div className="card-header"><div className="card-title">Security & Access</div></div><div className="form-group"><label className="form-label">New Password</label><input className="form-input" type="password" /></div><button className="btn btn-primary">Update Password</button></>)}
          {tab === "demo" && (<><div className="card-header"><div className="card-title">Demo Data</div></div><p style={{ marginBottom: 16, fontSize: 13, color: "var(--muted)" }}>Use this to reset all demo appointments and notifications. Real patient data remains untouched.</p><button className="btn btn-danger" onClick={handleResetDemo}>Reset Demo Data</button></>)}
        </div>
      </div>
    </div>
  );
}