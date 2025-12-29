import React, { useState } from 'react'
import { createAndSubmitToken, queryToken } from './helloWorldToken'

export default function App() {
  // State management
  const [message, setMessage] = useState('Hello Blockchain!')
  const [status, setStatus] = useState('')
  const [queryResult, setQueryResult] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  /**
   * Handles creating and submitting a token
   */
  const handleCreateAndSubmit = async () => {
    try {
      // TODO: Set loading state and status
      setIsLoading(true)
      setStatus('Creating and submitting token...')
      
      // Call the token creation function
      await createAndSubmitToken(message)
      
      // Success!
      setStatus('Token submitted successfully!')
    } catch (error) {
      // Handle errors
      console.error('Token creation error:', error)
      setStatus('Failed to create and submit token.')
    } finally {
      // Always reset loading state
      setIsLoading(false)
    }
  }

  /**
   * Handles querying for a token
   */
  const handleQuery = async () => {
    try {
      setIsLoading(true)
      setStatus('Querying token...')
      
      // Call the query function
      const result = await queryToken(message)
      
      // Display the result
      setQueryResult(`Found token with message: ${result}`)
      setStatus('Token query successful!')
    } catch (error) {
      console.error('Token query error:', error)
      setStatus('Failed to query token.')
    } finally {
      setIsLoading(false)
    }
  }

  // TODO: Add loading indicator
  if (isLoading) {
    return (
      <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
        <h1>Lab L-4: Submitting and Querying Tokens with Overlay Services</h1>
        <p style={{ fontSize: '1.2rem', color: '#666' }}>Loading...</p>
      </div>
    )
  }

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h1>Lab L-4: Submitting and Querying Tokens with Overlay Services</h1>

      {/* Message Input */}
      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="messageInput">
          <strong>Message:</strong>
        </label>
        <br />
        <input
          id="messageInput"
          type="text"
          value={message}
          onChange={e => setMessage(e.target.value)}
          style={{ 
            width: '100%', 
            padding: '0.5rem',
            fontSize: '1rem',
            borderRadius: '4px',
            border: '1px solid #ccc'
          }}
        />
      </div>

      {/* Action Buttons */}
      <div style={{ marginBottom: '1rem' }}>
        <button 
          onClick={handleCreateAndSubmit} 
          style={{ 
            marginRight: '1rem',
            padding: '0.75rem 1.5rem',
            fontSize: '1rem',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Create and Submit Token
        </button>
        <button 
          onClick={handleQuery}
          style={{ 
            padding: '0.75rem 1.5rem',
            fontSize: '1rem',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Query Token
        </button>
      </div>

      {/* Status Display */}
      <div style={{ 
        marginBottom: '1rem', 
        color: 'gray',
        fontSize: '1rem',
        fontStyle: 'italic'
      }}>
        {status}
      </div>

      {/* Query Result Display */}
      {queryResult && (
        <div style={{
          marginTop: '2rem',
          padding: '1rem',
          backgroundColor: '#e7f3ff',
          borderLeft: '4px solid #007bff',
          borderRadius: '4px'
        }}>
          <h3 style={{ marginTop: 0 }}>Queried Token Message:</h3>
          <pre style={{ 
            backgroundColor: '#f5f5f5',
            padding: '1rem',
            borderRadius: '4px',
            overflow: 'auto'
          }}>
            {queryResult}
          </pre>
        </div>
      )}
    </div>
  )
}