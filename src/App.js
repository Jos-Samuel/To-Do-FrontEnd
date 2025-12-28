import log from './logo.svg';    
import './App.css';
import ChallengeList from './components/ChallengeList';
import { useEffect, useState } from 'react';
import axios from 'axios';
import AddChallenge from './components/AddChallenge';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [challenges, setChallenges] = useState([ ]);

  useEffect(()=>{
    fetchChallenges();
  },[]);

  const fetchChallenges = async ()=>{
    try{
      const response = await axios.get('https://to-do-backend-production-5b39.up.railway.app/challenges');
      setChallenges(response.data);
    }
    catch(error){
      console.error('Error fetching challenges:', error);
    }
  };

  const handleChallengeAdded = () => {
    fetchChallenges();
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center">Monthly Challenges</h1>
      <AddChallenge onChallengeAdded={handleChallengeAdded} />
      <ChallengeList challenges={challenges}/>
    </div>
  );
}

export default App;
