import React, { useState } from 'react'
import styled from 'styled-components'

const DeviceSetupContainer = styled.div`
  max-width: 600px;
  margin: 0 auto;
  padding: 2rem;
`

const DeviceType = styled.button`
  background-color: #2ecc71;
  color: white;
  border: none;
  padding: 1rem;
  margin: 0.5rem;
  border-radius: 5px;
  cursor: pointer;

  &:hover {
    background-color: #27ae60;
  }
`

function DeviceSetup() {
  const [selectedDevice, setSelectedDevice] = useState(null)

  const devices = [
    'Smartphone', 
    'Tablet', 
    'Computer', 
    'Smart TV',
    'Wireless Printer'
  ]

  return (
    <DeviceSetupContainer>
      <h1>Device Setup Wizard</h1>
      <p>Select the device you need help setting up:</p>
      
      {devices.map(device => (
        <DeviceType 
          key={device} 
          onClick={() => setSelectedDevice(device)}
        >
          {device}
        </DeviceType>
      ))}

      {selectedDevice && (
        <div>
          <h2>Setting up {selectedDevice}</h2>
          {/* Future: Implement step-by-step setup guide */}
        </div>
      )}
    </DeviceSetupContainer>
  )
}

export default DeviceSetup