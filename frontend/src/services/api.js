import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const resumeService = {
  uploadResumes: async (files) => {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append('files', file);
    });
    const response = await api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  analyzeResumes: async (jdText, fileInfos) => {
    const filePaths = fileInfos.map(f => f.path).join(',');
    const formData = new FormData();
    formData.append('jd_text', jdText);
    formData.append('file_paths', filePaths);
    
    const response = await api.post('/analyze', formData);
    return response.data;
  },

  getResults: async (sessionId) => {
    const response = await api.get(`/results/${sessionId}`);
    return response.data;
  }
};

export default api;
