import React, { useState } from 'react';

export default function TextForms(props) {
  const [text, setText] = useState('');

  const handleUpClick = () => setText(text.toUpperCase());
  const handleLowClick = () => setText(text.toLowerCase());
  const handleClear = () => setText('');
  const handleOnChange = (event) => setText(event.target.value);

  return (
    <>
      <div className="container my-3">
        <h1>{props.heading}</h1>
        <textarea
          id="myBox"
          rows="8"
          className="form-control"
          style={{
            backgroundColor: props.darkMode ? '#333' : 'white',
            color: props.darkMode ? 'white' : 'black'
          }}
          value={text}
          onChange={handleOnChange}
        ></textarea>

        <button className="btn btn-primary my-3 mx-2" onClick={handleUpClick}>Convert to UpperCase</button>
        <button className="btn btn-primary my-3 mx-2" onClick={handleLowClick}>Convert to LowerCase</button>
        <button className="btn btn-primary my-3" onClick={handleClear}>Clear Text</button>
      </div>

      <div className="container my-3">
        <h2>Your Text Summary</h2>
        <p>{text.split(" ").filter((word) => word.length !== 0).length} words and {text.length} characters</p>
      </div>

      <h3>Preview</h3>
      <p>{text.length > 0 ? text : "Enter text above to preview it here"}</p>
    </>
  );
}
