import React from 'react'
import Header from './components/Header'
import Home from './components/Home'
import Details from './components/Details'
import { Route, Routes } from 'react-router'
import NotFound from './components/NotFound'

const App = () => {
  return (
    <div>
      <Header/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/home' element={<Home/>} />
        <Route path='/movies/details/:movieId' element={<Details />} />


        <Route path='*' element={<NotFound/>} />
        
      </Routes>
    </div>
  )
}

export default App