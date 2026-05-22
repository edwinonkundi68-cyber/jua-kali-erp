import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Workshop from './pages/Workshop'
import Inventory from './pages/Inventory'
import Orders from './pages/Orders'
import Members from './pages/Members'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Workshop />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/members" element={<Members />} />
      </Routes>
    </Layout> 
  )
}

export default App