import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import OrderStatus from "./pages/OrderStatus";

function App() {

  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Menu />} />

        <Route path="/cart" element={<Cart />} />

        <Route path="/order/:id" element={<OrderStatus />} />

      </Routes>

    </BrowserRouter>

  );

}

export default App;