import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { AppBar, Tabs, Tab, Toolbar, Container, Box } from "@mui/material";
import TransactionsPage from "./pages/TransactionsPage";
import StatsPage from "./pages/StatsPage";

function App() {
  return (
    <Router>
      <Box sx={{ width: "100%", minHeight: "100vh", bgcolor: "#1e3a8a", color: "#fff" }}>
        <NavBar />
        <Container maxWidth={false} disableGutters sx={{ mt: 3 }}>
          <Routes>
            <Route path="/" element={<TransactionsPage />} />
            <Route path="/stats" element={<StatsPage />} />
          </Routes>
        </Container>
      </Box>
    </Router>
  );
}

function NavBar() {
  const navigate = useNavigate();
  const location = useLocation();

  const tabIndex = location.pathname === "/stats" ? 1 : 0;

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    if (newValue === 0) navigate("/");
    else navigate("/stats");
  };

  return (
    <AppBar position="static" sx={{ bgcolor: "#1a2e63" }}>
      <Toolbar>
        <Box sx={{ flexGrow: 1 }}>
          <Tabs
            value={tabIndex}
            onChange={handleChange}
            textColor="inherit"
            indicatorColor="secondary"
            variant="scrollable"
            scrollButtons="auto"
          >
            <Tab label="Transactions" />
            <Tab label="Statistics" />
          </Tabs>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default App;
