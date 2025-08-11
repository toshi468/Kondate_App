import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Header from './components/Header'

export default function App() {
  return(
    <BrowserRouter>
    <Header />
      <Routes>
        <Route index element={<Home/>} />
        <Route path="/about" element={"div"} />
      </Routes>
    </BrowserRouter>
    )
}
