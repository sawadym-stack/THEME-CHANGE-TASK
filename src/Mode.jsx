import { useState } from "react";


function Mode() {
    const [darkMode,setDarkMode] = useState(false)
    
    const Style = {
        backgroundColor: darkMode? "black" : "white",
        color: darkMode? "white" : "black",
        height: "100vh"
        
    };


    function onButton() {
        setDarkMode(!darkMode)
    }
return(
    <div className="stl" style={Style}>
        <button className="btnMd" onClick={onButton} >CHANGE MODE</button>
        <h3 style={{padding:"30px"}}>Welcome</h3>
    </div>
)
    
}
export default Mode