import React from 'react'
import { AppBar,Toolbar, styled } from '@mui/material'
import { NavLink } from 'react-router-dom'
//css change karna ky leya Jes par lagni hai uska name mention karna hai
const Header = styled(AppBar)`
background:#111111`

const Tabs = styled(NavLink)`
font-size:20px;
margin-right:30px;
color:inherit;
text-decoration: none;
`

const Navbar = () => {
  return (
    <Header position='static'>
        <Toolbar>
           <Tabs to='/'>Home</Tabs>
            <Tabs to='Alluser'>All Users</Tabs>
            <Tabs to='Add User'>Add User</Tabs>

        </Toolbar>
    </Header>
  )
}

export default Navbar
