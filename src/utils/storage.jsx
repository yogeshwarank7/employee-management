// basic localStorage helpers used by the app

const LS_KEYS = {
  employees: "em_employees",
  attendance: "em_attendance",
  currentUser: "em_current_user",
};

export function bootstrap() {
  // seed employees
  if (!localStorage.getItem(LS_KEYS.employees)) {
    const seed = [
      { id: 1, name: "YOKI", email: "yoki@gmail.com" },
      { id: 2, name: "mikey", email: "mikey@gmail.com" },
      { id: 3, name: "zora", email: "zora@gmail.com" },
      { id: 4, name: "Loki", email: "Loki@gmail.com" },
    ];
    localStorage.setItem(LS_KEYS.employees, JSON.stringify(seed));
  }
  if (!localStorage.getItem(LS_KEYS.attendance)) {
    localStorage.setItem(LS_KEYS.attendance, JSON.stringify({})); // { "2025-08-14": { "1": "present" } }
  }
}

export function getEmployees() {
  return JSON.parse(localStorage.getItem(LS_KEYS.employees) || "[]");
}
export function addEmployee(emp) {
  const list = getEmployees();
  const id = Date.now();
  const newEmp = { id, ...emp };
  list.push(newEmp);
  localStorage.setItem(LS_KEYS.employees, JSON.stringify(list));
  return newEmp;
}
export function removeEmployee(id) {
  const list = getEmployees().filter((e) => e.id !== id);
  localStorage.setItem(LS_KEYS.employees, JSON.stringify(list));
}

export function getAttendance() {
  return JSON.parse(localStorage.getItem(LS_KEYS.attendance) || "{}");
}
export function setAttendance(obj) {
  localStorage.setItem(LS_KEYS.attendance, JSON.stringify(obj));
}
export function setStatus(date, empId, status) {
  const data = getAttendance();
  if (!data[date]) data[date] = {};
  data[date][empId] = status;
  setAttendance(data);
}
export function getStatus(date, empId) {
  const data = getAttendance();
  return data[date]?.[empId] ?? null;
}

export function getCurrentUser() {
  const raw = localStorage.getItem(LS_KEYS.currentUser);
  return raw ? JSON.parse(raw) : null;
}
export function setCurrentUser(u) {
  if (!u) return localStorage.removeItem(LS_KEYS.currentUser);
  localStorage.setItem(LS_KEYS.currentUser, JSON.stringify(u));
}

localStorage.clear();