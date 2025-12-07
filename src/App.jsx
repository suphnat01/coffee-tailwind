import React from 'react'
import StoreName from './Component/StoreName'
import MenuList from './Component/MenuList'
import ContactSection from './Component/ContactSection'
import Promo from './Component/promo'

const App = () => {
  return (
    <div>
      <StoreName />
      <Promo/>  
      <MenuList />
      <hr />
      <ContactSection />

    </div>
  )
}

export default App