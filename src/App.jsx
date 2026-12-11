import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import NavBar from "./components/NavBar";
import SideBar from "./components/Sidebar";
import Footer from "./components/Footer";
import About from "./pages/About";
import BlogOverview from "./pages/BlogOverview";
import ProjectOverview from "./pages/ProjectsOverview";
import ProjectOverview from "./pages/ProjectOverview";


function getFilenames() {
  // this array should have three fields for each file (id (unique identifier for key), name (for 
  // displaying), path (for serverside navigation of markdown files))
  return {

  }
}

export default function App() {

  return (
    <BrowserRouter>

      <NavBar />
      <SideBar />
      <Footer />

      <Routes>
        <Route path="/" element={<About />} />
        <Route path="/blog" element={<BlogOverview />} />
        <Route path="/projects" element={<ProjectsOverview />} />
      </Routes>

    </BrowserRouter>
  );
}