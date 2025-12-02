import React from 'react'
import Header from './components/Header'
import Welcom from './components/Welcom'
import Major from './components/Major'
import Meditation from './components/Meditation'
import OurTeam from './components/OurTeam'
import Gallery from './components/Gallery'
import Number from './components/Number'
import Feature from './components/Feature'
import Member from './components/Member'
import NewFewture from './components/NewFewture'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import AddBox from './components/AddBox'

const App = () => {
  return (
    <div>
      < Navbar/>
      <Header />
      <Welcom />
      <Major />
      <Meditation />
      <OurTeam />
      <Gallery />
      <Number/>
      <Feature />
      <Member />
      <NewFewture />
      <AddBox />
      <Footer />
    </div>
  )
}

export default App
