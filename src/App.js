import React, { useState } from 'react';
import './App.css';

function App() {
  const [username, setUsername] = useState('');
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!username.trim()) {
      setError('Please enter a username');
      return;
    }
    
    setLoading(true);
    setError(null);
    setUserData(null);
    
    try {
      const response = await fetch(`https://api.github.com/users/${username}`);
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('User not found');
        }
        throw new Error('Something went wrong');
      }
      
      const data = await response.json();
      setUserData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <h1>GitHub User Search</h1>
      
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter GitHub username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button type="submit">Search</button>
        <button 
          type="button" 
          onClick={() => {
            setUsername('');
            setUserData(null);
            setError(null);
          }}
        >
          Clear
        </button>
      </form>
      
      {loading && <p>Loading...</p>}
      
      {error && (
        <div className="error">
          <p>Error: {error}</p>
        </div>
      )}
      
      {userData && (
        <div className="user-card">
          <h2>{userData.login}</h2>
          <img 
            src={userData.avatar_url} 
            alt={`${userData.login}'s avatar`}
            width="150"
          />
          <p>
            <a 
              href={userData.html_url} 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Visit GitHub Profile
            </a>
          </p>
        </div>
      )}
    </div>
  );
}

export default App;