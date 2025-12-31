import './App.css';
import data from "./data/arabic_alphabet.json"

import { useState } from 'react';
import { useRef } from "react";


function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function getRandomLetter () {

  let alphabet = data.data;

  const len = alphabet.length;
  const random_index = getRandomInt(len);

  return alphabet[random_index];

}


function LetterView ( { color,  letter } ) {

  return (
    <div className='View'>
      <div className={ color }>
        <h1>{ letter }</h1>
      </div>
    </div>
  );
}


function TextInput ({ answer,  generator, set_color }) {

  const inputRef = useRef(null);  

  const handleClick = () => {

    let v = inputRef.current.value;



    if (v === answer) {

      inputRef.current.value = "";
      inputRef.current.focus();

      set_color("LetterBox");

      generator();


    } else {
      set_color("LetterBox_red");
    }

  }


  return (
    <div className='Input'>
      <div>
        <input ref={ inputRef } onKeyDown={(e) => {if (e.key === "Enter") {handleClick();}} } type='text' />
      </div>
      <div>
        <button onClick={ handleClick }>&#x27FE;</button>
      </div>
    </div>
  );
}


function App() {

  let start = getRandomLetter();

  const [letter, setLetter] = useState(start[0]);
  const [answer, setAnswer] = useState(start[1]);
  const [color, setColor] = useState("LetterBox");


  const generate_new_letter = () => {

    let new_pair = getRandomLetter();

    let new_letter = new_pair[0];
    let new_answer = new_pair[1];

    setLetter(new_letter);
    setAnswer(new_answer);
  };


  return (
    <div className='App'>
        <LetterView color={color} letter={ letter }/>
        <TextInput answer={ answer } generator={ generate_new_letter } set_color = { setColor } />
        <button onClick={() => {alert(answer);}}>Lösung</button>
    </div>
  );
}

export default App;
