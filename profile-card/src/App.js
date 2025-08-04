import React from 'react';
import './App.css';
import ProfileCard from './components/ProfileCard';

function App() {
  const userData = {
    name: 'Boithuto Kabi',
    title: 'Software Developer',
    imageUrl: '/profile.jpg',
    bio: 'I’m a passionate developer with a love for learning and solving real-world problems through code.',
  };

  return (
    <div className="App">
      <h1>Profile Card</h1>
      <ProfileCard 
        name={userData.name}
        title={userData.title}
        imageUrl={userData.imageUrl}
        bio={userData.bio}
      />
    </div>
  );
}

export default App;
