//how react life cycle work in class based component
import User from "./User";
import UserClass from "./UserClass";
import React from "react";

class About extends React.Component {
    constructor(props) {
        super(props);
        console.log("constructor");
    }

    render() {
        console.log("render");

        return (
            <div>
                <h1>About</h1>
                <UserClass />
            </div>
        );
    }
}

export default About;
