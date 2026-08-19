import {createBrowserRouter, Outlet, RouterProvider} from "react-router";
import Home from "./Pages/Home";
import Login from "./Pages/Login.jsx";
import Signup from "./Pages/Signup.jsx";
import ProductDetails from "./Pages/ProductDetails.jsx";
import AddProduct from "./admin/AddProduct.jsx";
import EditProduct from "./admin/EditProduct.jsx";
import ProductList from "./admin/ProductList.jsx";
import Navbar from "./Components/Navbar.jsx";
import Cart from "./Pages/Cart.jsx";
import CheckoutAddress from "./Pages/CheckoutAddress.jsx";
import Checkout from "./Pages/Checkout.jsx";
import OrderSuccess from "./Pages/OrderSuccess.jsx";

function Layout(){
  return (
    <>
      <Navbar/>
      <Outlet/>
    </>
  )
}

const router = createBrowserRouter([
  {
    element: <Layout/>,
    children: [
      {
    path: "/",
    element: <Home/>
  },
  {
    path: "/login",
    element: <Login/>
  },
  {
    path: "/signup",
    element: <Signup/>
  },
  {
    path: "/product/:id",
    element: <ProductDetails/>
  },
  {
    path: "/admin/products/",
    element: <ProductList/>
  },
  {
    path: "/admin/products/add",
    element: <AddProduct/>
  },
  {
    path: "/admin/products/edit/:id",
    element: <EditProduct/>
  },
  {
    path: "/cart",
    element: <Cart />
  },
  {
    path: "/checkout-address",
    element: <CheckoutAddress/>
  },
  {
    path: "/checkout",
    element: <Checkout/>
  },
  {
    path: "/order-success/:id",
    element: <OrderSuccess/>
  }
]}
  
]);

export default function App() {
  return (
    <RouterProvider router={router} />
  );
}