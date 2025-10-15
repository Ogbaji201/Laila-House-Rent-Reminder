const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const apiRoutes = require('./src/routes');

const app = express();
const PORT = process.env.PORT || 3003;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Basic routes
app.get('/', (req, res) => {
  res.json({ 
    message: '🏠 Rent Reminder API is running!',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    status: 'Using mock data',
    port: PORT,
    endpoints: {
      properties: '/api/properties',
      units: '/api/units',
      dashboard: '/api/dashboard/stats'
    }
  });
});

// Health (root)
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    database: 'Not connected (using mock data)', 
    timestamp: new Date().toISOString(),
    port: PORT
  });
});

// ✅ Health (under /api) so the frontend check /api/health works
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    database: 'Not connected (using mock data)', 
    timestamp: new Date().toISOString(),
    port: PORT
  });
});

// API Routes
app.use('/api', apiRoutes);

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handling
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
const server = app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 Homepage: http://localhost:${PORT}/`);
  console.log(`📊 API: http://localhost:${PORT}/api`);
  console.log(`📈 Dashboard: http://localhost:${PORT}/api/dashboard/stats`);
  console.log('💡 Using mock data - PostgreSQL not connected');
});

// Handle server errors
server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`❌ Port ${PORT} is already in use.`);
  } else {
    console.error('❌ Server error:', error);
  }
  process.exit(1);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down server gracefully...');
  server.close(() => {
    console.log('✅ Server closed');
    process.exit(0);
  });
});
