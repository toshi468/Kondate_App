import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './pages/Home.tsx'
import Layout from './layouts/Layout.tsx'

export default function App() {
  return(
    <BrowserRouter>
    <Layout>
      <Routes>
        <Route index element={<Home/>} />
        <Route path="/about" element={"div"} />
      </Routes>
    </Layout>
    </BrowserRouter>
    )
}
