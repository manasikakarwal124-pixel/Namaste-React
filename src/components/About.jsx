import User from "./User";
import UserClass from "./UserClass";
import React from "react";

class About extends React.component{
    constructor(props){
        super(props);
    }
    render(){
        return(
            <div>
            <h1>About</h1>
             <UserClass/>

            </div>
            
        );
    }
}

export default About;