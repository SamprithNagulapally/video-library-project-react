import axios from "axios";
import { useFormik } from "formik";
import { useCookies } from "react-cookie";
import { Link, useNavigate } from "react-router-dom";


export function UserLogin() {

    const [ , setCookie, ] = useCookies(['userid']);

    let navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
            user_id: '',
            password: ''
        },
        onSubmit: (user) => {
            axios.get(`http://127.0.0.1:5050/get-users`)
                .then(response => {
                    let result = response.data.find((item: any) => item.user_id === user.user_id);

                    if (result) {
                        if (result.password === user.password) {
                            setCookie('userid', user.user_id);
                            navigate('/user-dashboard');
                        } else {
                            alert('Invalid password');
                        }

                    }
                    else {
                        alert(`user Doesn't Exist`);
                    }
                })

        }

    })




    return (
        <div>
            <h2>User Login</h2>
            <form onSubmit={formik.handleSubmit}>
                <dl>
                    <dt>User ID</dt>
                    <dd><input type="text" name='user_id' onChange={formik.handleChange} /></dd>

                    <dt>Password</dt>
                    <dd><input type="password" name='password' onChange={formik.handleChange} /></dd>

                </dl>
                <button type="submit" className="btn btn-warning">Login</button>
            </form>
            <Link to="/user-register">Create a New Account? </Link>
        </div>
    )
}
