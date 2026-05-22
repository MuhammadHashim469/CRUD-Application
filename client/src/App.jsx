import React from 'react'
import Navbar from './components/Navbar'
import Adduser from './components/Adduser'
import Testuser from './components/Testuser'
import Alluser from './components/Alluser'
import Edituser from './components/Edituser'
import { BrowserRouter,Route,Routes } from 'react-router-dom'


const App = () => {
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
      <Route path='/' element={<Testuser/>}/>
      <Route path='/Alluser' element={<Alluser/>}/>
      <Route path='/Add User' element={<Adduser/>}/>
      <Route path='/edit/:id'element={<Edituser/>}/>


      </Routes>
    </BrowserRouter>
  )
}

export default App
