import React from 'react'

import Signup from './Signup'
import Home from "./Home"
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Login from './Login'
import 'bootstrap/dist/css/bootstrap.min.css'
import Dashboard from './Dashboard'
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/register' element={<Signup/>}></Route>
        <Route path='/login' element={<Login/>}></Route>
        <Route path='/home' element={<Home/>}></Route>
        <Route path='/Dashboard' element={<Dashboard/>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App