import React from 'react'

import Homepage from './pages/Homepage';
import { BrowserRouter,Link,Routes,Route } from 'react-router-dom';
import AddProduct from './pages/AddProduct'

export default function App() {

  return (
    <div>

     <Routes>
    <Route path="/" element={<Homepage />} />
        <Route path="/add-products-page" element={<AddProduct />} />
     </Routes>
   
      
  
  
      
    </div>
  )
}
