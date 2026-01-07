import { useState, useRef, useEffect } from 'react'
import './MessageInput.css'

const MessageInput = ({ onSendMessage, isLoading }) => {
  const [input, setInput] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (input.trim() && !isLoading) {
      onSendMessage(input.trim())
      setInput('')
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <form className="message-input-container" onSubmit={handleSubmit}>
      <div className="input-wrapper">
        <span className="input-prompt">&gt;</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={isLoading ? 'Awaiting response...' : 'Enter command...'}
          disabled={isLoading}
          className="message-input"
          autoComplete="off"
          spellCheck="false"
        />
        <span className={`input-cursor ${isLoading ? 'hidden' : ''}`}></span>
      </div>
      <button
        type="submit"
        className="send-button"
        disabled={isLoading || !input.trim()}
      >
        [SEND]
      </button>
    </form>
  )
}

export default MessageInput
