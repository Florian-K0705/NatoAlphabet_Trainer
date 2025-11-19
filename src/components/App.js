import './App.css';

import { useState } from 'react';
import { useRef } from "react";


function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

function getRandomLetter () {

  let alphabet = [
    ["a" , "alpha"], 
    ["b" , "bravo"],
    ["c" , "charlie"],
    ["d" , "delta"],
    ["e" , "echo"],
    ["f" , "foxtrot"],
    ["g" , "golf"],
    ["h" , "hotel"],
    ["i" , "india"],
    ["j" , "juliett"],
    ["k" , "kilo"],
    ["l" , "lima"],
    ["m" , "mike"],
    ["n" , "november"],
    ["o" , "oscar"],
    ["p" , "papa"],
    ["q" , "quebec"],
    ["r" , "romeo"],
    ["s" , "sierra"],
    ["t" , "tango"],
    ["u" , "uniform"],
    ["v" , "victor"],
    ["w" , "whiskey"],
    ["x" , "x-ray"],
    ["y" , "yankee"],
    ["z" , "zulu"],
  ]

  const len = alphabet.length;
  const random_index = getRandomInt(len);

  return alphabet[random_index];

}


function LetterView ( {letter} ) {
  return (
    <div className='View'>
      <div className='LetterBox'>
        <h1>{ letter }</h1>
      </div>
    </div>
  );
}

function TextInput ({ answer,  generator }) {

  const inputRef = useRef(null);  

  const handleClick = () => {

    let v = inputRef.current.value;

    console.log("Eingabe: ", v);


    if (v === answer) {
      console.log("Ja richtig!");

      inputRef.current.value = "";
      inputRef.current.focus();

      generator();

    } else {
      console.log("Nein, das war falsch!");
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


  const generate_new_letter = () => {

    let new_pair = getRandomLetter();

    let new_letter = new_pair[0];
    let new_answer = new_pair[1];

    console.log(new_answer);

    setLetter(new_letter);
    setAnswer(new_answer);
  };


  return (
    <div className='App'>
      <LetterView letter={ letter }/>
      <TextInput answer={ answer } generator={ generate_new_letter }/>
    </div>
);
}

export default App;
