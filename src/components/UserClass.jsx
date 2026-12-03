
import React from "react";

class UserClass extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            count: 0,
            count2:2,
        };
    }
componentDidMount(){
    console.log("it is called");
}
    render() {
        const { count } = this.state;

        return (
            <div className="user-card">
                <h2>Count: {count}</h2>
                <button onClick={()=>{
this.setState({
    count:this.state.count+1,
     count:this.state.count+1,
});

                }}>count increse</button>
                <h2>Location: Pune</h2>
                <h2>Contact: @manasikaka123@gmail.com</h2>
            </div>
        );
    }
}

export default UserClass;
