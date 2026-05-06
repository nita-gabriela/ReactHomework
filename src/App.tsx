import {useState} from 'react';
import { FaHandRock } from 'react-icons/fa';
import {FaHandPaper} from 'react-icons/fa';
import {FaHandScissors} from 'react-icons/fa';

const paper = 1;
const rock = 2;
const scissors = 3;
export function App({initialMessage= 'Press a button to start'}){
  const [message, setMessage] = useState(initialMessage);

  function handleClick(choice = 0){
    const randomChoice = Math.floor(Math.random() * 3 + 1);
    console.log(randomChoice);
    if(randomChoice === choice ){
      setMessage('It\'s a draw');
    }
    else if(randomChoice === paper && choice === rock){
      setMessage('Sorry, you lose! Paper beats rock');
    }
    else if(randomChoice === paper && choice === scissors){
      setMessage('Congratulations, you won! Scissors beat paper');
    }
     else if(randomChoice === rock && choice === paper){
      setMessage('Congratulations, you won! Paper beats rock');
    }
    else if(randomChoice === rock && choice === scissors){
      setMessage('Sorry, you lose! Rock beats scissors');
    }
     else if(randomChoice === scissors && choice === paper){
      setMessage('Sorry, you lose! Scissors beat paper');
    }
    else if(randomChoice === scissors && choice === rock){
      setMessage('Congratulations, you won! Rock beats scissors');
    }
    
  }
  return(
      <div>
        <div>
        <button onClick = {() => handleClick(1)}><FaHandPaper/>  Paper</button>
        <button onClick = {() => handleClick(2)}><FaHandRock/> Rock</button>
        <button onClick = {() => handleClick(3)}><FaHandScissors/> Scissors</button>
        
      </div>
        <output>{message}</output>
      </div>
  );
}