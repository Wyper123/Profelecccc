// Storage keys
const STORAGE_KEYS = {
  PATIENTS: 'hospital_patients',
  APPOINTMENTS: 'hospital_appointments',
  NOTIFICATIONS: 'hospital_notifications'
};

// ----- PATIENTS -----
export function getPatients() {
  const data = localStorage.getItem(STORAGE_KEYS.PATIENTS);
  return data ? JSON.parse(data) : [];
}

export function savePatients(patients) {
  localStorage.setItem(STORAGE_KEYS.PATIENTS, JSON.stringify(patients));
}

export function getPatientByEmail(email) {
  const patients = getPatients();
  return patients.find(p => p.email === email);
}

export function updatePatient(email, updatedData) {
  const patients = getPatients();
  const index = patients.findIndex(p => p.email === email);
  if (index !== -1) {
    patients[index] = { ...patients[index], ...updatedData };
    savePatients(patients);
    return true;
  }
  return false;
}

// ----- APPOINTMENTS -----
export function getAppointments() {
  const data = localStorage.getItem(STORAGE_KEYS.APPOINTMENTS);
  return data ? JSON.parse(data) : [];
}

export function saveAppointments(appointments) {
  localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(appointments));
}

export function addAppointment(appointment) {
  const appointments = getAppointments();
  const newId = 'APT-' + Date.now() + '-' + Math.floor(Math.random() * 10000);
  const newAppt = {
    ...appointment,
    id: newId,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  appointments.push(newAppt);
  saveAppointments(appointments);

  // Notification
  addNotification({
    icon: '📅',
    bg: '#dbeafe',
    text: `New appointment booked by`,
    bold: appointment.patientName,
    time: 'just now',
    createdAt: new Date().toISOString()
  });

  return newId;
}

export function updateAppointmentStatus(id, status) {
  const appointments = getAppointments();
  const index = appointments.findIndex(a => a.id === id);
  if (index !== -1) {
    const appt = appointments[index];
    appointments[index].status = status;
    saveAppointments(appointments);

    // Notification
    const action = status === 'confirmed' ? 'Confirmed' : 'Cancelled';
    addNotification({
      icon: status === 'confirmed' ? '✅' : '❌',
      bg: status === 'confirmed' ? '#dcfce7' : '#fee2e2',
      text: `Appointment ${action} for`,
      bold: appt.patientName,
      time: 'just now',
      createdAt: new Date().toISOString()
    });

    return true;
  }
  return false;
}

export function getAppointmentsByPatient(patientEmail) {
  return getAppointments().filter(a => a.patientEmail === patientEmail);
}

export function getPendingAppointments() {
  return getAppointments().filter(a => a.status === 'pending');
}

export function getConfirmedAppointments() {
  return getAppointments().filter(a => a.status === 'confirmed');
}

// ----- NOTIFICATIONS -----
export function getNotifications() {
  const data = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
  return data ? JSON.parse(data) : [];
}

export function saveNotifications(notifications) {
  localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
}

export function addNotification(notification) {
  const notifications = getNotifications();
  notifications.unshift(notification); // newest first
  // Keep only last 20
  if (notifications.length > 20) notifications.pop();
  saveNotifications(notifications);
}