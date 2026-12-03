
import React from "react";

class UserClass extends React.Component {
    constructor(props) {
        super(props);
 this.state={
    users:{
        name:"mansi",
        location:"pune",
    },
 };
    }
async componentDidMount() {
  const data = await fetch("https://api.github.com/users");
  const json = await data.json();
  console.log(json);

  // Store it in state to trigger a re-render with the fetched data
  this.setState({
    users: json,
  });
}
    render() {
        const{name,location}=this.state.users;

        return (
            <div className="user-card">

                <h1>name:{name}</h1>
                <h2>Location: {location}</h2>
                <h2>Contact: @manasikaka123@gmail.com</h2>
            </div>
        );
    }
}

export default UserClass;
