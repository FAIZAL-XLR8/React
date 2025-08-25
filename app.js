const element = React.createElement("h1", {id : "faiz", className : "ali", style:{backgroundColor : "pink", color: "green"}}, "Hello Faizal");

const root = ReactDOM.createRoot(document.getElementById("root"));

//the above can be treated as object
root.render (element);