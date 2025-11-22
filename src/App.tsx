import React from 'react';
import { Box, CssBaseline } from '@mui/material';
import Header from './components/header/Header';
import Footer from './components/footer/Footer';
import DashboardPage from './pages/dashboard-page/DashboardPage';

function App() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <CssBaseline /> {/* Normalizes styles across browsers */}
      <Header />
      <Box component="main" sx={{ flexGrow: 1 }}>
        <DashboardPage />
      </Box>
      <Footer />
    </Box>
  );
}

export default App;
