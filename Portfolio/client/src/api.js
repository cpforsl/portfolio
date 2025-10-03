const BASE = 'http://localhost:4000';

let token = '';
export function setToken(t) { token = t; }

function authHeaders() {
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function fetchProfile() {
  const res = await fetch(`${BASE}/api/profile`);
  if (!res.ok) throw new Error('Failed to load profile');
  return res.json();
}

export async function login(username, password) {
  const res = await fetch(`${BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  if (!res.ok) throw new Error('Invalid credentials');
  const data = await res.json();
  setToken(data.token);
  return data;
}

export async function patchSummary(summary) {
  const res = await fetch(`${BASE}/api/profile/summary`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify({ summary })
  });
  if (!res.ok) throw new Error('Update failed');
  return res.json();
}

export async function patchTechnicalSkills(payload) {
  const res = await fetch(`${BASE}/api/profile/technical-skills`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Update failed');
  return res.json();
}

export async function patchProjects(idx, payload) {
  const res = await fetch(`${BASE}/api/profile/projects/${idx}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Update failed');
  return res.json();
}

export async function addProject(payload) {
  const res = await fetch(`${BASE}/api/profile/projects`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Create failed');
  return res.json();
}

export async function deleteProject(idx) {
  const res = await fetch(`${BASE}/api/profile/projects/${idx}`, {
    method: 'DELETE',
    headers: { ...authHeaders() }
  });
  if (!res.ok) throw new Error('Delete failed');
  return res.json();
}

export async function patchExperience(idx, payload) {
  const res = await fetch(`${BASE}/api/profile/experience/${idx}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Update failed');
  return res.json();
}

export async function patchEducation(idx, payload) {
  const res = await fetch(`${BASE}/api/profile/education/${idx}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Update failed');
  return res.json();
}

export async function patchAdditionalInfo(list) {
  const res = await fetch(`${BASE}/api/profile/additional-info`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', ...authHeaders() },
    body: JSON.stringify({ list })
  });
  if (!res.ok) throw new Error('Update failed');
  return res.json();
}
