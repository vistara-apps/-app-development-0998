import React from 'react'
import styled from 'styled-components'

const FooterContainer = styled.footer`
  background-color: #34495e;
  color: white;
  text-align: center;
  padding: 1rem;
  position: fixed;
  bottom: 0;
  width: 100%;
`

function Footer() {
  return (
    <FooterContainer>
      <p>© 2024 TechBuddy - Making Technology Accessible</p>
    </FooterContainer>
  )
}

export default Footer