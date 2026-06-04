import { Card, CardContent, Typography, Box } from '@mui/material';

const stats = [
  { title: 'Total Sales', value: '450', color: '#7b1fa2' },
  { title: 'Revenue', value: '$21,500', color: '#1976d2' },
  { title: 'Active Users', value: '1,250', color: '#2e7d32' },
  { title: 'Growth', value: '+12%', color: '#ed6c02' },
];

export default function DashboardCard() {
  return (
    <>
      {stats.map((stat, index) => (
        <Card key={index} sx={{ marginBottom: 2, backgroundColor: '#f5f5f5' }}>
          <CardContent>
            <Box sx={{ borderLeft: `4px solid ${stat.color}`, paddingLeft: 2 }}>
              <Typography color="textSecondary" gutterBottom>
                {stat.title}
              </Typography>
              <Typography variant="h5" sx={{ color: stat.color, fontWeight: 'bold' }}>
                {stat.value}
              </Typography>
            </Box>
          </CardContent>
        </Card>
      ))}
    </>
  );
}