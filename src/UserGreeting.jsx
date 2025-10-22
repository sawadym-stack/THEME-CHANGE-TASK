

function UserGreeting(props) {

    const welcome=  <h2>Welcome {props.username} </h2> 
    const logout=   <h2>please login to continue</h2>

    return (props.isLoggedIn ?welcome:logout )

}

export default UserGreeting