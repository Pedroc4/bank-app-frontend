import axios from "axios";

export interface CategoryDto {
  id: number;
  name: string;
}

const API_BASE_URL = "https://bank-app-9fbk.onrender.com/categories/";

export const getAllCategories = async (): Promise<CategoryDto[]> => {
  try {
    const response = await axios.get<CategoryDto[]>(API_BASE_URL);
    return response.data;
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
};
