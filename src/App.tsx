import { Routes, Route } from "react-router-dom";
import { useState } from 'react'

import './App.css'
import Home from "./pages/home";

function App() {
    return (
        <>
            <main className='app'>
                <Routes>
                    <Route path="/" element={<Home />} />
                </Routes>
            </main>
        </>
    )
}

export default App