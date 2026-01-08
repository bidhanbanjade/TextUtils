
import { useState } from 'react';
import './App.css';
// import About from './components/About';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Alert from './components/Alert';
// import { BrowserRouter, Route, Routes } from "react-router-dom";


function App() {
  const [Mode, setMode] = useState('light');// Whether dark is enable or not
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type)=>{
    setAlert({
      msg: message,
      type: type
    })
    setTimeout(() => {
      setAlert(null);
    }, 3000);
  }
  const toggleMode = ()=>{
    if(Mode === 'light'){
      setMode('dark')
      document.body.style.backgroundColor = 'grey'
      showAlert("Dark mode has been enabled", "sucess")
      document.title = "TextUtils - Dark Mode"
      // setInterval(() => {
      //   document.title = "TextUtils is Amazing Mode"
      // }, 2000);
      // setInterval(() => {
      //   document.title = "Install TextUtils Now"
      // }, 1000);
    }
    else{
      setMode('light')
      document.body.style.backgroundColor = 'white'
      showAlert("Light mode has been enabled", "sucess")
      document.title = "TextUtils - Light Mode"
    }
  }
  

  return (
    <>
    <Navbar title ='TextUtils2' mode= {Mode} abouttext = 'About TextUtils' toggleMode={toggleMode}/>
    <Alert alert={alert}/>
    {/* <BrowserRouter>
    <Navbar title ='TextUtils2' mode= {Mode} abouttext = 'About TextUtils' toggleMode={toggleMode}/>
    <Alert alert={alert}/>
      <Routes>
        <Route exact path='/' element={<TextForm heading = 'Enter the text to analyze' mode= {Mode}/>}/> 
        <Route exact path="/about" element={<About />}></Route>	
      </Routes>
    </BrowserRouter> */}
    <div className="container my-3">
      <TextForm heading = 'Enter the text to analyze' mode= {Mode}/>
    </div>
    </>
  );
}

export default App;
