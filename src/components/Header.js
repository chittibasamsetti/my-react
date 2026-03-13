import {HEADER_LOGO} from "../utils/constants";
import {useState} from "react";

const Header=()=>{
   
    const [loginUpdate,setLoginUpdate]=useState("login");
    console.log("header renderd");
    return(
        <div className="header-container">
            <div>
                <img src={HEADER_LOGO}></img>
            </div>
                <ul className="nav-items">
                    <li>Home</li>
                    <li>About</li>
                    <li>Contact</li>
                    <li>Cart</li>
                    <button className="loginBtn" onClick={()=>{loginUpdate==="login"?setLoginUpdate("logout"):setLoginUpdate("login")}}>{loginUpdate}</button>
                </ul>
        </div>
    )
}
export default Header;