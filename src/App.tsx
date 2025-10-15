import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { PropertiesProvider } from './contexts/PropertiesContext';
import { ReminderSettingsProvider } from './contexts/ReminderSettingsContext';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard';
import Properties from './pages/Properties';
import ReminderSettings from './pages/ReminderSettings';

function App() {
  return (
    <PropertiesProvider>
      <ReminderSettingsProvider>
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/properties" element={<Properties />} />
              <Route path="/reminders" element={<ReminderSettings />} />
            </Routes>
          </Layout>
        </Router>
      </ReminderSettingsProvider>
    </PropertiesProvider>
  );
}

export default App;