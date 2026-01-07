import MessageList from './MessageList'
import MessageInput from './MessageInput'
import './Terminal.css'

const Terminal = ({ messages, onSendMessage, isLoading }) => {
  return (
    <div className="terminal glow-box">
      <div className="terminal-header">
        <div className="terminal-buttons">
          <span className="terminal-button red"></span>
          <span className="terminal-button yellow"></span>
          <span className="terminal-button green"></span>
        </div>
        <div className="terminal-title">MATRIX_TERMINAL://connected</div>
        <div className="terminal-status">
          <span className={`status-indicator ${isLoading ? 'loading' : 'ready'}`}></span>
          {isLoading ? 'TRANSMITTING...' : 'READY'}
        </div>
      </div>
      <div className="terminal-body">
        <MessageList messages={messages} isLoading={isLoading} />
        <MessageInput onSendMessage={onSendMessage} isLoading={isLoading} />
      </div>
    </div>
  )
}

export default Terminal
