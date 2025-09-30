// rfc คีย์ลัดสร้ง finction component

import Home from "./pages/home";
import About from "./pages/about";
import Portfolio from "./pages/Portfolio";
import Contact from "./pages/Contact";
import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import { Link } from "react-router-dom"


export default function App() {
  return (
    <BrowserRouter>
      <h1 className="text-shadow-fuchsia-200 text-6xl font-bold">
        <Navbar/>
      </h1>
    </BrowserRouter>
  );
}
