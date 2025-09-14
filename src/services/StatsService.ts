import axios from "axios";

const API_BASE_URL = "https://bank-app-9fbk.onrender.com/transactions";

export const getMonthlyStats = async (month: number, year: number) => {
  try {
    const response = await axios.get(`${API_BASE_URL}/stats/monthly?month=${month}&year=${year}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching stats:", error);
    return [];
  }
};
