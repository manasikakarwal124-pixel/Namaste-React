//how react life cycle work in class based component
import User from "./User";
import UserClass from "./UserClass";
import React from "react";

class About extends React.Component {
    constructor(props) {
        super(props);
        console.log("constructor");
    }


componentDidMount(){
    console.log("it is called");
}
    render() {
        console.log("render");

        return (
           <div>
    <h1>About</h1>
    <UserClass name={'first'} location={'pune class'} />
</div>
        );
    }
}

export default About;
