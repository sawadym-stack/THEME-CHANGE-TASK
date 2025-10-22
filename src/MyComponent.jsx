import { useState } from "react";

function MyComponent() {
    const [name, setName] = useState("fill here");
    const [age, setAge] = useState(0);
    const [isPlayer,setIsPlayer] = useState(false);


    const updateName = () => {
        setName("Neymar Jr");
      
    }
    const updateAge = () => {
        setAge(age+1);
    }
    const updateIsPlayer = () =>{
        setIsPlayer(!isPlayer);
    }


    return (
        <div>
            <p>Name:{name}</p>
            <button onClick={updateName}>Update Name</button>

            <p>Age:{age}</p>
            <button onClick={updateAge}>Update Age</button>

            <p>Is Player:{isPlayer ? "Yes" : "No"}</p>
            <button onClick={updateIsPlayer}>Is Player</button>
        </div>

    )
}
export default MyComponent