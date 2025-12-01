import { Link } from "react-router-dom";

export function UserLoginError(){
    return(
        <div className="container-fluid text-danger">

            <h2> Invalid User Id (or) Password</h2>
            <Link to="/user-login">Try Again</Link>

        </div>


    )
}