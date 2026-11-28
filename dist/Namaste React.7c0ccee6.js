const parent = React.createElement("div", {
    id: "parent"
}, [
    React.createElement("div", {
        id: "child"
    }, [
        React.createElement("h1", {}, "hi i am an h1 tag"),
        React.createElement("h2", {}, "hi i am an h2 tag")
    ]),
    React.createElement("div", {
        id: "child2"
    }, [
        React.createElement("h1", {}, "hi i am an h1 tag"),
        React.createElement("h2", {}, "hi i am an h2 tag")
    ])
]);
console.log(parent);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent); //this will create root

//# sourceMappingURL=Namaste React.7c0ccee6.js.map
