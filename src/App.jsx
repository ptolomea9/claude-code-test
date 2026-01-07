import { useState } from 'react'
import MatrixRain from './components/MatrixRain'
import Terminal from './components/Terminal'

// Webhook URL from environment variable (falls back to localhost for development)
const WEBHOOK_URL = import.meta.env.VITE_WEBHOOK_URL || 'http://localhost:3001'

function App() {
  const [messages, setMessages] = useState([
    { type: 'system', text: 'MATRIX TERMINAL v1.0 - Connection Established' },
    { type: 'system', text: 'Type your message and press Enter to communicate...' }
  ])
  const [isLoading, setIsLoading] = useState(false)

  const sendMessage = async (userMessage) => {
    setMessages(prev => [...prev, { type: 'user', text: userMessage }])
    setIsLoading(true)

    try {
      // Send message to webhook via GET request with query parameter
      const url = `${WEBHOOK_URL}?message=${encodeURIComponent(userMessage)}`
      const response = await fetch(url, { method: 'GET' })

      const data = await response.json()

      // Handle various response formats from n8n
      let botResponse = ''
      if (typeof data === 'string') {
        botResponse = data
      } else if (data.message) {
        botResponse = data.message
      } else if (data.response) {
        botResponse = data.response
      } else if (data.output) {
        botResponse = data.output
      } else if (data.text) {
        botResponse = data.text
      } else {
        botResponse = JSON.stringify(data)
      }

      setMessages(prev => [...prev, { type: 'bot', text: botResponse }])
    } catch (error) {
      setMessages(prev => [...prev, {
        type: 'error',
        text: 'CONNECTION ERROR: Unable to reach the server. Please try again.'
      }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="app">
      <MatrixRain />
      <div className="crt-overlay"></div>
      <Terminal
        messages={messages}
        onSendMessage={sendMessage}
        isLoading={isLoading}
      />
    </div>
  )
}

export default App
