import {HEADER_LOGO} from "../utils/constants"

const Header=()=>{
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
                </ul>
        </div>
    )
}
export default Header;