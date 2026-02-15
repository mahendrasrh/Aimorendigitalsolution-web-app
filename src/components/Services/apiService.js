import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API;

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export const submitContactForm = async (formData) => {
  try {
    const response = await api.post("contactUs", formData);
    console.log("📬 Contact Form Response:", response.data);
    return response.data;
  } catch (error) {
    console.error(
      "❌ Error submitting contact form:",
      error.response?.data || error.message
    );
    throw error;
  }
};

export default api;
