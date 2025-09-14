// src/components/CategoryBarChart.tsx
import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

interface CategoryStat {
  category: string;
  totalAmount: number;
}

interface Props {
  data: CategoryStat[];
}

const CategoryBarChart: React.FC<Props> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart
        layout="vertical"
        data={data}
        margin={{ top: 20, right: 30, left: 100, bottom: 20 }}
      >
        <XAxis type="number" />
        <YAxis type="category" dataKey="category" />
        <Tooltip formatter={(value: number) => value.toFixed(2)} />
        <Bar dataKey="totalAmount">
          {data.map((entry, index) => (
            <Cell
              key={index}
              fill={entry.totalAmount >= 0 ? "#4caf50" : "#f44336"} // verde para positivo, rojo para negativo
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default CategoryBarChart;
