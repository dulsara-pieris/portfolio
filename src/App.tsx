import { Routes, Route } from "react-router-dom";
import { useState } from 'react'

import './App.css'
import Home from "./pages/home";
import Projects from "./pages/Projects"
import About from "./pages/About"

function App() {
    return (
        <>
            <main className='app'>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/About" element={<About />}/>
                </Routes>
            </main>
        </>
    )
}

export default App