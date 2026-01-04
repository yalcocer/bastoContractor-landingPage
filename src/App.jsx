import React from 'react'

import Header from './components/Header'
import About from './components/About'
import Projects from './components/Projects'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import { ToastContainer} from 'react-toastify';
import Footer from './components/Footer'
import Prices from './components/Prices'
import Gallery from './components/Gallery.jsx';
import After from './components/After.jsx'; 
import Alccommunity from './components/Alccommunity.jsx';

const App = () => {
  return (
    <div className='w-full overflow-hidden'>
      <ToastContainer />
      <Header />
      <Projects />
      <About />
      <Gallery />
      <After />
      <Contact />
      <Footer />
      <Alccommunity />
    </div>
  )
}

export default App
