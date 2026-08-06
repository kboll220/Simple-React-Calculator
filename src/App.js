import React, { useState, useRef } from "react"; 
import "./App.css"; 
import { Container, Row, Col } from 'react-bootstrap';
 
function App() { 
  const inputRef = useRef(null); 
  const resultRef = useRef(null); 
  const [result, setResult] = useState(0); 
 
  function plus(e) { 
    e.preventDefault(); 
    const inputVal = inputRef.current.value; 
    const newResult = result + Number(inputVal); 
    setResult(newResult);
    inputRef.current.value = ''
  } 
 
  function minus(e) { 
    e.preventDefault(); 
    const inputVal = inputRef.current.value; 
    const newResult = result - Number(inputVal); 
    setResult(newResult);
    inputRef.current.value = ''
  } 
 
  function times(e) { 
    e.preventDefault(); 
    const inputVal = inputRef.current.value; 
    const newResult = result * Number(inputVal); 
    setResult(newResult); 
    inputRef.current.value = ''
  } 
 
  function divide(e) { 
    e.preventDefault(); 
    const inputVal = inputRef.current.value; 
    const newResult = result / Number(inputVal); 
    setResult(newResult); 
    inputRef.current.value = ''
  } 
 
  function resetInput(e) { 
    e.preventDefault(); 
    inputRef.current.value = ''; 
  } 
 
  function resetResult(e) { 
    e.preventDefault(); 
    setResult(0); 
  } 
 
  function insert1(e) {
    e.preventDefault();
    const inputVal = inputRef.current.value; 
    const newInputVal = inputVal + 1;
    inputRef.current.value = newInputVal 
  }

    function insert2(e) {
    e.preventDefault();
    const inputVal = inputRef.current.value; 
    const newInputVal = inputVal + 2;
    inputRef.current.value = newInputVal 
  }

    function insert3(e) {
    e.preventDefault();
    const inputVal = inputRef.current.value; 
    const newInputVal = inputVal + 3;
    inputRef.current.value = newInputVal 
  }

    function insert4(e) {
    e.preventDefault();
    const inputVal = inputRef.current.value; 
    const newInputVal = inputVal + 4;
    inputRef.current.value = newInputVal 
  }

    function insert5(e) {
    e.preventDefault();
    const inputVal = inputRef.current.value; 
    const newInputVal = inputVal + 5;
    inputRef.current.value = newInputVal 
  }

    function insert6(e) {
    e.preventDefault();
    const inputVal = inputRef.current.value; 
    const newInputVal = inputVal + 6;
    inputRef.current.value = newInputVal 
  }

    function insert7(e) {
    e.preventDefault();
    const inputVal = inputRef.current.value; 
    const newInputVal = inputVal + 7;
    inputRef.current.value = newInputVal 
  }

    function insert8(e) {
    e.preventDefault();
    const inputVal = inputRef.current.value; 
    const newInputVal = inputVal + 8;
    inputRef.current.value = newInputVal 
  }

    function insert9(e) {
    e.preventDefault();
    const inputVal = inputRef.current.value; 
    const newInputVal = inputVal + 9;
    inputRef.current.value = newInputVal 
  }

    function insert0(e) {
    e.preventDefault();
    const inputVal = inputRef.current.value; 
    const newInputVal = inputVal + 0;
    inputRef.current.value = newInputVal 
  }

  return ( 
    <div className="App"> 
      <div> 
        <h1>Simplest Working Calculator</h1> 
      </div> 
      <form> 
        <p ref={resultRef}>{result}</p> 
        <input 
          pattern="[0-9]" 
          ref={inputRef} 
          type="number" 
          placeholder="Type a number" 
        />
        <button onClick={plus}>add</button> 
        <button onClick={minus}>subtract</button> 
        <button onClick={times}>multiply</button> 
        <button onClick={divide}>divide</button> 
        <button onClick={resetInput}>reset input</button> 
        <button onClick={resetResult}>reset result</button> 
        <Container>
          <Row className="mb-3">
            <Col md={6}>
              <button onClick={insert7}>7</button>
              <button onClick={insert8}>8</button>
              <button onClick={insert9}>9</button>
            </Col>
            <Col md={6}>
              <button onClick={insert4}>4</button>
              <button onClick={insert5}>5</button>
              <button onClick={insert6}>6</button>
            </Col>
            <Col md={6}>
              <button onClick={insert1}>1</button>
              <button onClick={insert2}>2</button>
              <button onClick={insert3}>3</button>
            </Col>
            <Col md={1}>
              <button onClick={insert0}>0</button> 
            </Col>
          </Row>
        </Container>
      </form> 
    </div> 
  ); 
} 
 
export default App;