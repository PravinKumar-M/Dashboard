import Usestore from "./Usestore";
 import {useNavigate} from "react-router-dom"
 
const Dashboard = () => {
  const {name,theme,toggleTheme,pass}=Usestore();
const  navigate=useNavigate();
 function hlogout(){
  navigate("/");
 }
  
  return (

    <div>
<div className={`dashboard ${theme}`}>
    <h1>Welcome to Dashboard!</h1>
    <h1>Hi,{name}</h1>
    <button onClick={hlogout}>Logout</button>
     
    <button onClick={toggleTheme}>
            Switch to {theme === "light" ? "Dark" : "Light"} Mode
          </button>
  <div className="content">
        <h1>Welcome, {name} 👋</h1>
        <div className="cards">
          <div className="card">Card 1: Stats</div>
          <div className="card">Card 2: Tasks</div>
          <div className="card">Card 3: Messages</div>
        </div></div>
      </div>
    </div>
  )
}

export default Dashboard
