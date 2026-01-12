import { Navbar } from './components/navbar/Navbar'
import { Home } from './pages/Home/Home'
import { Route, Routes } from "react-router-dom"
import { Card } from './pages/Card/card'
import { PlaceOrder } from './pages/PlaceOrder/PlaceOrder'
import { Footer } from './components/footer/footer'


const App = () => {
  return (
    <>
      <div className='app'>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/card" element={<Card />} />
          <Route path="/order" element={<PlaceOrder />} />
        </Routes>
      </div>
      <Footer />
    </>

  )
}

export default App
