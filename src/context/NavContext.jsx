import React, { createContext, useState } from 'react'

export const NavBarContext = createContext()

const NavContext = (props) => {

    const [navOpen, setNavOpen] = useState(false)

  return (
    <div>
      <NavBarContext.Provider value={[navOpen, setNavOpen]}>
            {props.children}
      </NavBarContext.Provider>
    </div>
  )
}

export default NavContext
