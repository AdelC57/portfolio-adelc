import React, { useState, useEffect } from 'react';
import './App.css';

// Composant pour afficher le profil GitHub
function GitHubProfile({ userData }) {
  return (
    <div className="profile-card">
      <img 
        src={userData.avatar_url} 
        alt={userData.name || userData.login} 
        className="profile-avatar"
      />
      <h2>{userData.name || userData.login}</h2>
      {userData.bio && <p className="bio">{userData.bio}</p>}
      
      <div className="stats">
        <div className="stat-item">
          <span className="stat-value">{userData.public_repos}</span>
          <span className="stat-label">Repositories</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">{userData.followers}</span>
          <span className="stat-label">Followers</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">{userData.following}</span>
          <span className="stat-label">Following</span>
        </div>
      </div>
      
      {userData.location && (
        <p className="info-item">
          <span className="icon">📍</span> {userData.location}
        </p>
      )}
      
      {userData.blog && (
        <p className="info-item">
          <span className="icon">🔗</span> 
          <a href={userData.blog} target="_blank" rel="noopener noreferrer">
            {userData.blog}
          </a>
        </p>
      )}
      
      {userData.company && (
        <p className="info-item">
          <span className="icon">🏢</span> {userData.company}
        </p>
      )}
      
      <a 
        href={userData.html_url} 
        target="_blank" 
        rel="noopener noreferrer"
        className="github-link"
      >
        Voir sur GitHub →
      </a>
    </div>
  );
}

// Composant principal avec hooks
function App() {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fonction pour récupérer les données GitHub
    const fetchGitHubProfile = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://api.github.com/users/github-john-doe');
        
        if (!response.ok) {
          throw new Error('Erreur lors de la récupération du profil');
        }
        
        const data = await response.json();
        setProfileData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubProfile();
  }, []); // Le tableau vide signifie que l'effet s'exécute une seule fois

  // Affichage conditionnel selon l'état
  if (loading) {
    return (
      <div className="App">
        <div className="loading">
          <div className="spinner"></div>
          <p>Chargement du profil GitHub...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="App">
        <div className="error">
          <h2>Oops! Une erreur est survenue</h2>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>Mon Profil GitHub</h1>
      </header>
      <main>
        {profileData && <GitHubProfile userData={profileData} />}
      </main>
      <footer>
        <p>Développé avec React.js | Utilisation des Hooks et Composants Fonctionnels</p>
      </footer>
    </div>
  );
}

export default App;