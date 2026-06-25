const APPOINTMENTS_KEY = 'medicare_appointments';
const CONTACT_MESSAGES_KEY = 'medicare_contact_messages';

export const storage = {
  // Appointments
  getAppointments: () => {
    const data = localStorage.getItem(APPOINTMENTS_KEY);
    return data ? JSON.parse(data) : [];
  },
  
  saveAppointment: (appointment) => {
    const appointments = storage.getAppointments();
    const newAppointment = {
      ...appointment,
      id: Date.now(),
      created_at: new Date().toISOString(),
      status: 'pending'
    };
    appointments.push(newAppointment);
    localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments));
    return newAppointment;
  },
  
  updateAppointment: (id, updates) => {
    const appointments = storage.getAppointments();
    const index = appointments.findIndex(a => a.id === id);
    if (index !== -1) {
      appointments[index] = { ...appointments[index], ...updates };
      localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments));
      return appointments[index];
    }
    return null;
  },
  
  cancelAppointment: (id) => {
    return storage.updateAppointment(id, { status: 'cancelled' });
  },
  
  getAppointmentById: (id) => {
    const appointments = storage.getAppointments();
    return appointments.find(a => a.id === id) || null;
  },

  // Contact Messages
  getContactMessages: () => {
    const data = localStorage.getItem(CONTACT_MESSAGES_KEY);
    return data ? JSON.parse(data) : [];
  },
  
  saveContactMessage: (message) => {
    const messages = storage.getContactMessages();
    const newMessage = {
      ...message,
      id: Date.now(),
      created_at: new Date().toISOString(),
      is_read: false
    };
    messages.push(newMessage);
    localStorage.setItem(CONTACT_MESSAGES_KEY, JSON.stringify(messages));
    return newMessage;
  }
};