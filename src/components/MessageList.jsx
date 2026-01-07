import { useEffect, useRef, useState } from 'react'
import TypingEffect from './TypingEffect'
import './MessageList.css'

const MessageList = ({ messages, isLoading }) => {
  const messagesEndRef = useRef(null)
  const [completedMessages, setCompletedMessages] = useState(new Set())

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, completedMessages])

  const handleTypingComplete = (index) => {
    setCompletedMessages(prev => new Set([...prev, index]))
  }

  const getMessagePrefix = (type) => {
    switch (type) {
      case 'user':
        return '> '
      case 'bot':
        return '[SYSTEM] '
      case 'system':
        return '[INIT] '
      case 'error':
        return '[ERROR] '
      default:
        return ''
    }
  }

  return (
    <div className="message-list">
      {messages.map((message, index) => {
        const isLastBotMessage = message.type === 'bot' && index === messages.length - 1
        const shouldAnimate = isLastBotMessage && !completedMessages.has(index)

        return (
          <div key={index} className={`message message-${message.type}`}>
            <span className="message-prefix">{getMessagePrefix(message.type)}</span>
            {shouldAnimate ? (
              <TypingEffect
                text={message.text}
                speed={25}
                onComplete={() => handleTypingComplete(index)}
              />
            ) : (
              <span className="message-text">{message.text}</span>
            )}
          </div>
        )
      })}
      {isLoading && (
        <div className="message message-loading">
          <span className="message-prefix">[SYSTEM] </span>
          <span className="loading-dots">
            <span>.</span><span>.</span><span>.</span>
          </span>
        </div>
      )}
      <div ref={messagesEndRef} />
    </div>
  )
}

export default MessageList
