import { Container, Grid, Typography, Box } from '@mui/material';
import './App.css';
import BarChart from './components/BarChart';
import LineChart from './components/LineChart';
import PieChart from './components/PieChart';
import DashboardCard from './DashboardCard';

function App() {
  return (
    <Container maxWidth="lg" sx={{ paddingY: 4 }}>
      <Box sx={{ marginBottom: 4 }}>
        <Typography variant="h3" sx={{ fontWeight: 'bold', marginBottom: 1 }}>
          Dashboard
        </Typography>
        <Typography variant="body1" color="textSecondary">
          Welcome to your analytics dashboard
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Stats Cards */}
        <Grid size={{ xs: 12, md: 3 }}>
          <DashboardCard />
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <DashboardCard />
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <DashboardCard />
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <DashboardCard />
        </Grid>

        {/* Charts */}
        <Grid size={{ xs: 12 }}>
          <LineChart />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <BarChart />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <PieChart />
        </Grid>
      </Grid>
    </Container>
  );
}

export default App
