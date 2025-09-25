import React from "react";  

const Header = ({ titleText, color }) => {
    return (
        <h1 style={{testAlign:"center", color:"blue" }}>{titleText}</h1>
    );
}

export default Header;