import React from 'react'
export const Card = () =>{
    return (
        <div id="card">
            <h2>Welcome</h2>
            <p>
                This is a <span id="highlight">paragraph</span>with text
            </p>
            <button>Click me</button>
        </div>
    )
}

//Without JSX
export const CardWithoutJSX = () =>{
    return react.createElement(
        "div",
        {id: "card"},
        React.createElement("h2", null, "Welcome"),
        React.createElement(
            "p",
            null,
            "This is a",
            React.createElement("span", {id:"Highlight"}, "paragraph"),
            "with text"
        ),
        React.createElement("button",null,"click me")
    )
}