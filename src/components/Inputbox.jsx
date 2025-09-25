import React from "react";
import { useState } from "react";

const Inputbox = ({setTodoList, addTodoText, defaultText = "" }) => {
    const [text, setText] = useState(defaultText);         
  
    const actionClick = () => {
            addTodoText(text);
            setText(""); 
        };

    return (
    <div>
        <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
        />

        <button type="submit" onClick={actionClick}
        >Add</button>
    </div>
    );
};

export default Inputbox;
