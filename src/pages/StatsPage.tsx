import React, { useEffect, useState } from "react";
import { getMonthlyStats } from "../services/StatsService";
import CategoryBarChart from "../components/CategoryBarChart";
import {
  Container,
  Typography,
  Box,
  TextField,
  MenuItem,
  Paper,
} from "@mui/material";

const StatsPage: React.FC = () => {
  const [data, setData] = useState([]);
  const [month, setMonth] = useState<number>(new Date().getMonth() + 1);
  const [year, setYear] = useState<number>(new Date().getFullYear());

  useEffect(() => {
    async function fetchData() {
      const stats = await getMonthlyStats(month, year);
      setData(stats);
    }
    fetchData();
  }, [month, year]);

  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Monthly Expenses by Category
      </Typography>

      {/* filtros */}
      <Paper sx={{ p: 2, mb: 3, display: "flex", gap: 2 }}>
        <TextField
          select
          label="Month"
          value={month}
          onChange={(e) => setMonth(Number(e.target.value))}
          sx={{ minWidth: 120 }}
        >
          {[...Array(12)].map((_, i) => (
            <MenuItem key={i + 1} value={i + 1}>
              {new Date(0, i).toLocaleString("default", { month: "long" })}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          label="Year"
          type="number"
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          sx={{ minWidth: 120 }}
        />
      </Paper>

      {/* gráfico */}
      <Box sx={{ height: 400 }}>
        <CategoryBarChart data={data} />
      </Box>
    </Container>
  );
};

export default StatsPage;
