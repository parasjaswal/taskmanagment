import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Task APIs
export const createTask = async (taskData) => {
  const response = await axios.post(`${API}/tasks`, taskData);
  return response.data;
};

export const getTasks = async () => {
  const response = await axios.get(`${API}/tasks`);
  return response.data;
};

export const getTask = async (taskId) => {
  const response = await axios.get(`${API}/tasks/${taskId}`);
  return response.data;
};

export const updateTask = async (taskId, taskData) => {
  const response = await axios.put(`${API}/tasks/${taskId}`, taskData);
  return response.data;
};

export const deleteTask = async (taskId) => {
  const response = await axios.delete(`${API}/tasks/${taskId}`);
  return response.data;
};

// Team APIs
export const createTeamMember = async (memberData) => {
  const response = await axios.post(`${API}/team`, memberData);
  return response.data;
};

export const getTeamMembers = async () => {
  const response = await axios.get(`${API}/team`);
  return response.data;
};

export const getTeamMember = async (memberId) => {
  const response = await axios.get(`${API}/team/${memberId}`);
  return response.data;
};

export const updateTeamMember = async (memberId, memberData) => {
  const response = await axios.put(`${API}/team/${memberId}`, memberData);
  return response.data;
};

export const deleteTeamMember = async (memberId) => {
  const response = await axios.delete(`${API}/team/${memberId}`);
  return response.data;
};

// Report APIs
export const getStats = async () => {
  const response = await axios.get(`${API}/reports/stats`);
  return response.data;
};

export const getWeeklyReport = async () => {
  const response = await axios.get(`${API}/reports/weekly`);
  return response.data;
};

export const getMonthlyReport = async () => {
  const response = await axios.get(`${API}/reports/monthly`);
  return response.data;
};
