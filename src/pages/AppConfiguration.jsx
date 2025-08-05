import React, { useState } from 'react'
import styled from 'styled-components'

const ConfigContainer = styled.div`
  max-width: 600px;
  margin: 0 auto;
  padding: 2rem;
`

const ConfigOption = styled.div`
  background-color: #ecf0f1;
  padding: 1rem;
  margin: 0.5rem 0;
  border-radius: 5px;
`

function AppConfiguration() {
  const [settings, setSettings] = useState({
    textSize: 'normal',
    contrast: 'standard',
    voiceAssist: false
  })

  const updateSetting = (key, value) => {
    setSettings(prev => ({...prev, [key]: value}))
  }

  return (
    <ConfigContainer>
      <h1>App Configuration</h1>
      
      <ConfigOption>
        <h3>Text Size</h3>
        <select 
          value={settings.textSize}
          onChange={(e) => updateSetting('textSize', e.target.value)}
        >
          <option value="small">Small</option>
          <option value="normal">Normal</option>
          <option value="large">Large</option>
          <option value="extra-large">Extra Large</option>
        </select>
      </ConfigOption>

      <ConfigOption>
        <h3>Contrast</h3>
        <select 
          value={settings.contrast}
          onChange={(e) => updateSetting('contrast', e.target.value)}
        >
          <option value="standard">Standard</option>
          <option value="high">High Contrast</option>
        </select>
      </ConfigOption>

      <ConfigOption>
        <h3>Voice Assistant</h3>
        <input 
          type="checkbox" 
          checked={settings.voiceAssist}
          onChange={(e) => updateSetting('voiceAssist', e.target.checked)}
        />
        Enable Voice Guidance
      </ConfigOption>
    </ConfigContainer>
  )
}

export default AppConfiguration