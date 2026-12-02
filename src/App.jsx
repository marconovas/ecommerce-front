import { useEffect, useState } from "react";
import NavBar from "./components/NavBar.jsx";
import Cart from "./components/Cart";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Products from "./pages/Products.jsx";
import Login from "./pages/Login.jsx";
import apiFetch from "./services/api.js";

const API_URL = "http://localhost:3000/products";

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartInitialized, setIsCartInitialized] = useState(false);

  useEffect(() => {
    
    async function loadCart() {
      try{

        const cartItems = localStorage.getItem("cart");
      
        if(cartItems === null) {
          setIsCartInitialized(true);
          return;
        }
      
        const items = JSON.parse(cartItems);
  
        if(items.length === 0) {
  
          setIsCartInitialized(true);
          return;
  
        }

        const response = await apiFetch({
          url: API_URL,
          request: {
          method: "GET"
          }
        });

        const products = response.data;

        const newCart = items.map(item => {
          const product = products.find(product => product.id === item.id);

          if(!product) {
            return null;
          }

          if(item.quantity > product.stock){
            return {
              ...product,
              quantity: item.quantity,
              stockConflict: true
            }
          }

          return {
            ...product,
            quantity: item.quantity,
            stockConflict: false
          }
          
        }).filter(item => item !== null);
        
        setCartItems(newCart);
        setIsCartInitialized(true);

      } catch(error) {
        console.error("Error loading cart: ", error);
      }
    }

    loadCart();

  }, [])

  useEffect(() => {
      localStorage.setItem("cart", JSON.stringify(cartItems.map(item => ({
        id: item.id,
        quantity: item.quantity
      }))
    ));
  }, [cartItems, isCartInitialized])

  return (
    <>
      <NavBar
        title="Mi E-commerce"
        cartItems={cartItems}
      />

      <Routes>
        <Route path="/" element={<Home />}/>

        <Route 
          path="/products" 
          element={
            <Products
              cartItems={cartItems}
              setCartItems={setCartItems}
            />
          }
        />

        <Route 
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              setCartItems={setCartItems} 
            />
          }
        />

        <Route 
          path="/login"
          element={
            <Login
            />
          }
        />
      </Routes>
     
    </>
  )
}

export default App;