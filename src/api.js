import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4000", // backend URL
});

export const saveProject = (project) => api.post("/projects", project);
export const loadProject = (projectId) => api.get(`/projects/${projectId}`);
