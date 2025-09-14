import TransactionTable from "../components/TransactionTable";
import { Container, Typography } from "@mui/material";

export default function TransactionsPage() {
  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Transactions
      </Typography>
      <TransactionTable />
    </Container>
  );
}
