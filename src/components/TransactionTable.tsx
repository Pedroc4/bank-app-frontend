import { useEffect, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import type { GridPaginationModel, GridColDef } from "@mui/x-data-grid/models";
import { getAllTransactions } from "../services/transactionService";
import type { TransactionOutputDto, TransactionPage } from "../services/transactionService";
import { getAllCategories, type CategoryDto } from "../services/categoryService";
import { FormControl, InputLabel, Select, MenuItem, Box } from "@mui/material";

export default function TransactionTable() {
  const [transactions, setTransactions] = useState<TransactionOutputDto[]>([]);
  const [rowCount, setRowCount] = useState(0);
  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: 5,
  });

  const [categories, setCategories] = useState<CategoryDto[]>([]);
  const [category, setCategory] = useState<string>("");

  const fetchData = async (page: number, size: number) => {
    const data: TransactionPage = await getAllTransactions(page, size, category);
    setTransactions(data.content);
    setRowCount(data.totalElements);
  };

  useEffect(() => {
    fetchData(paginationModel.page, paginationModel.pageSize);
  }, [paginationModel, category]);

  useEffect(() => {
    async function loadCategories() {
      const cats = await getAllCategories();
      setCategories(cats);
    }
    loadCategories();
  }, []);

  const columns: GridColDef[] = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "date", headerName: "Date", width: 150 },
    { field: "valueDate", headerName: "Value Date", width: 150 },
    { field: "description", headerName: "Description", width: 200 },
    { field: "category", headerName: "Category", width: 150 },
    { field: "amount", headerName: "Amount", width: 120 },
    { field: "balance", headerName: "Balance", width: 120 },
  ];

  return (
    <div style={{ width: "100%" }}>
      {/* Filtro de categoría */}
      <Box sx={{ marginBottom: 2, display: "flex", gap: 2, alignItems: "center" }}>
        <FormControl
          sx={{
            minWidth: 200,
            bgcolor: "#fff",
            borderRadius: 1,
            boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
          }}
          size="small"
        >
          <InputLabel id="category-label">Category</InputLabel>
          <Select
            labelId="category-label"
            value={category}
            label="Category"
            onChange={(e) => setCategory(e.target.value)}
          >
            <MenuItem value="">
              <em>All</em>
            </MenuItem>
            {categories.map((cat) => (
              <MenuItem key={cat.id} value={cat.name}>
                {cat.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* Tabla */}
      <div style={{ height: 500 }}>
        <DataGrid
          rows={transactions}
          columns={columns}
          pagination
          paginationMode="server"
          paginationModel={paginationModel}
          onPaginationModelChange={(model) => setPaginationModel(model)}
          rowCount={rowCount}
        />
      </div>
    </div>
  );
}
