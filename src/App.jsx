import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import ScrollToTop from './components/ScrollToTop';
import Checkout from './pages/Checkout';
import ProductPage from "./pages/ProductPage"
import Address from './pages/Address';
import Payment from './pages/Payment';

function App() {

  return (
    <div style={{ maxWidth: '480px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <ScrollToTop/>
      <Routes>
        <Route path="/" element={<Home  />}></Route>
      <Route path='/product/:id' element={<ProductPage/>}></Route>
      <Route path='/checkout' element={<Checkout/>}></Route>
      <Route path='/address' element={<Address/>}></Route>
      <Route path='/payments' element={<Payment/>}></Route>


 
      </Routes>
    </div>
  );
}

export default App;
