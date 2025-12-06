import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import MoviesDetail from './pages/MoviesDetail'
import PlayMovie from './pages/PlayMovie'
import Footer from './components/Footer'
import NewMovies from './pages/NewMovie'
import TrendingMovies from "./pages/TrendingMovies";
import Categories from "./pages/Categories";
import ActorProfile from './pages/ActorProfile'
import About from './pages/About'
import Login from './pages/Login';








function App() {
  return(
    <BrowserRouter>
       <Navbar /> 
       
    <Routes>

      <Route path="/trending" element={<TrendingMovies />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/actor/:name" element={<ActorProfile />} />
      <Route path='/' element={<Home />} />
      <Route path='/movie/:id' element={<MoviesDetail />} />
      <Route path="/new-movies" element={<NewMovies />} />
      <Route path="/play/:title" element={<PlayMovie />} />
      <Route path="/about" element={<About />} />
    <Route path="/login" element={<Login />} />
  {/* <Route path="/actor/:name" element={<ActorProfile />} /> */}
    {/* <Route path="/login" element={<Login />} /> */}

    </Routes>
    <Footer />
    </BrowserRouter>

  
  )
}

export default App
 