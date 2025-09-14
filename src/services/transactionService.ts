// DTO de una transacción
export interface TransactionOutputDto {
  id: number;
  date: string;
  valueDate: string;
  description: string;
  category: string;
  amount: number;
  balance: number;
}

// Estructura de página devuelta por Spring Data
export interface TransactionPage {
  content: TransactionOutputDto[];
  totalPages: number;
  totalElements: number;
  number: number; // página actual
  size: number;
}

import axios from "axios";

// URL base del backend
const API_BASE_URL = "https://bank-app-9fbk.onrender.com/transactions";

// Función para obtener transacciones paginadas y filtradas
export const getAllTransactions = async (
  page = 0,
  size = 100,
  category?: string
): Promise<TransactionPage> => {
  try {
    const params = new URLSearchParams();
    params.append("page", page.toString());
    params.append("size", size.toString());

    if (category && category.trim() !== "") {
      params.append("category", category.trim());
    }

    const response = await axios.get<TransactionPage>(
      `${API_BASE_URL}/?${params.toString()}`
    );

    // Si la lista viene vacía, autogenerar con POST y volver a intentar GET
    if (response.data.content.length === 0) {
      console.log("No transactions found, generating data...");
      await axios.post(`${API_BASE_URL}/`);
      // Reintento del GET
      const retryResponse = await axios.get<TransactionPage>(
        `${API_BASE_URL}/?${params.toString()}`
      );
      return retryResponse.data;
    }

    return response.data;
  } catch (error) {
    console.error("Error fetching transactions:", error);
    // Retornar página vacía en caso de error
    return {
      content: [],
      totalPages: 0,
      totalElements: 0,
      number: 0,
      size,
    };
  }
};
