import './AssistantComposer.css'

const QUICK_REPLIES = ['Delivery', 'Returns', 'Find a product', 'My orders']

function AssistantComposer({ showQuickReplies, typing, input, inputRef, onInputChange, onSendMessage }) {
  function handleSubmit(event) {
    event.preventDefault()
    onSendMessage(input)
  }

  return (
    <>
      {showQuickReplies && (
        <div className="assistant-panel__quick-replies" aria-label="Quick questions">
          {QUICK_REPLIES.map((quickReply) => (
            <button
              type="button"
              key={quickReply}
              disabled={typing}
              onClick={() => onSendMessage(quickReply)}
            >
              {quickReply}
            </button>
          ))}
        </div>
      )}

      <form className="assistant-panel__form" onSubmit={handleSubmit}>
        <label className="assistant-panel__visually-hidden" htmlFor="assistant-message">
          Message the Eco Life assistant
        </label>
        <input
          id="assistant-message"
          ref={inputRef}
          value={input}
          onChange={(event) => onInputChange(event.target.value)}
          placeholder="Ask a question"
          autoComplete="off"
        />
        <button type="submit" disabled={typing || !input.trim()}>Send</button>
      </form>
    </>
  )
}

export default AssistantComposer
