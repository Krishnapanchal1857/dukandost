import { Routes, Route, Navigate } from 'react-router-dom'; import Layout from './layouts/Layout';
import Welcome from './pages/Welcome'; import Dashboard from './pages/Dashboard'; import Voice from './pages/Voice'; import History from './pages/History'; import Customers from './pages/Customers';
import Inventory from './pages/Inventory'; import Expenses from './pages/Expenses'; import Suppliers from './pages/Suppliers'; import Reports from './pages/Reports'; import Settings from './pages/Settings';
export default function App() {
    return <Routes><Route path="/" element={<Welcome />} /><Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} /><Route path="/voice" element={<Voice />} /><Route path="/history" element={<History />} /><Route path="/customers" element={<Customers />} /><Route path="/customers/:id" element={<Customers />} />
        <Route path="/inventory" element={<Inventory />} /><Route path="/expenses" element={<Expenses />} /><Route path="/suppliers" element={<Suppliers />} /><Route path="/reports" element={<Reports />} /><Route path="/settings" element={<Settings />} /></Route><Route path="*" element={<Navigate to="/" />} /></Routes>
}
