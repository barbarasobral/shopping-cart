import { BrowserRouter, Routes, Route } from 'react-router-dom';
import React, {useState} from 'react';  

import Navbar from './pages/Navbar/Navbar';
import Home from './pages/Home/Home';
import Cart from './pages/Cart/Cart';
import Provider from './components/Provider';

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearchTerm = (e) => {
    setSearchTerm(e.target.value);
  }
  return (
    
      <Provider>
        <BrowserRouter>
        <Navbar searchValue={searchTerm} onSearchChange={handleSearchTerm} />
          <Routes>
            <Route path="/" element={<Home searchTerm={searchTerm} />} />
            <Route path="/cart" element={<Cart/>} />
          </Routes>
        </BrowserRouter>
      </Provider>
    
  );
}

export default App;
