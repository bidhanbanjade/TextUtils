import React, {useState}from 'react'


export default function TextForm(props) {
    const handleUpClick = ()=>{
        // console.log("Uppercase was clicked" + text )
        let newtext = text.toUpperCase();
        setText(newtext)
    }

    const handleLoClick = ()=>{
        // console.log("Lowercase was clicked" + text )
        let newtext = text.toLowerCase();
        setText(newtext)
    }

    const handleClearClick = ()=>{
        // console.log("NoSpace was clicked" + text )
        let newtext =('');
        setText(newtext)
    }

    const handleCapital = () =>{
      const arr = text.split("myBox")
      for(var i =0;i<arr.length;i++){
        arr[i] = arr[i].charAt(0).toUpperCase() + arr[i].slice(1)
      }

      const newtet = arr.join(" ")
      setText(newtet)
    }

    // const handleCopy =()=>{
    //     console.log("I am copy");
    //     var text = document.getElementbyId("myBox");
    //     text.select();
    //     text.setSelectionRange(0,9999);
    //     navigator.clipboard.writeText(text.value);
    // }

    const handleOnChange = (event)=>{
        // console.log("On Change")
        setText(event.target.value);
    }
    const [text, setText] = useState('');
  return (
    <>
    <div className='container' style={{color: props.mode==='dark'?'white':'black'}}> 
        <div className="mb-3">
            <h1>{props.heading}</h1>
            <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor: props.mode==='dark'?'grey':'white', color:props.mode==='dark'?'white':'black'}} 
            id="myBox" rows="8"></textarea>
        </div>
        <button className="btn btn-primary mx-1" onClick={handleUpClick} >Convert to Uppercase</button>
        <button className="btn btn-primary mx-1" onClick={handleLoClick} >Convert to Lowercase</button>
        <button className="btn btn-primary mx-1" onClick={handleClearClick} >Clear</button>
        <button className="btn btn-primary mx-1" onClick={handleCapital} >Capital</button>
        {/* <button className="btn btn-primary mx-1" onClick={handleCopy} >Copy</button> */}
    </div>
    <div className="container my-2" style={{color: props.mode==='dark'?'white':'black'}}>
        <h1>Your text summary</h1>
        <p>{text.split(" ").length} words and {text.length} characters</p>
        <p>{0.008 * text.split(" ").length} Minutes Read</p>
        <h2>Preview</h2>
        <p>{text.length>0?text:'Enter something to preview'}</p>
    </div>
    </>
  )
}
