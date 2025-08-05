import React from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

const NavContainer = styled.nav`
  background-color: #2c3e50;
  color: white;
  padding: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`

const NavLinks = styled.div`
  display: flex;
  gap: 1rem;

  a {
    color: white;
    text-decoration: none;
    font-size: 18px;
    transition: color 0.3s ease;

    &:hover {
      color: #3498db;
    }
  }
`

function Navigation() {
  return (
    <NavContainer>
      <h1>TechBuddy</h1>
      <NavLinks>
        <Link to="/">Home</Link>
        <Link to="/device-setup">Device Setup</Link>
        <Link to="/app-configuration">App Configuration</Link>
      </NavLinks>
    </NavContainer>
  )
}

export default Navigation