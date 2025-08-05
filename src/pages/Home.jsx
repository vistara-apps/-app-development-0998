import React from 'react'
import styled from 'styled-components'

const HomeContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  text-align: center;
`

const HeroSection = styled.section`
  background-color: #3498db;
  color: white;
  padding: 3rem;
  border-radius: 10px;
`

function Home() {
  return (
    <HomeContainer>
      <HeroSection>
        <h1>Welcome to TechBuddy</h1>
        <p>Your personal technology concierge, making senior-friendly tech a breeze</p>
      </HeroSection>
      
      <section>
        <h2>How We Help</h2>
        <div>
          <h3>Guided Device Setup</h3>
          <p>We provide step-by-step walkthroughs for setting up new smartphones, tablets, and computers.</p>
        </div>
        
        <div>
          <h3>App Configuration</h3>
          <p>Customize apps and settings for easier senior-friendly use, including larger text and simplified menus.</p>
        </div>
      </section>
    </HomeContainer>
  )
}

export default Home