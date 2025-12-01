
import { useFormik } from 'formik'
import * as yup from 'yup'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'

export function UserRegister() {

  const navigate = useNavigate()

  const formik = useFormik({
    initialValues: {
      user_id: '',
      user_name: '',
      password: '',
      email: '',
      mobile: '',
    },
    validationSchema: yup.object({
      user_id: yup.string().required('User ID is required'),
      user_name: yup.string().required('User Name is required').min(4, 'Name is too short'),
      password:yup.string().required('Password is required'),
        // .matches(/[!@#$%^&*():;{}]/, 'Must include a special character')
        // .min(8, 'Must be at least  characters')
        // .matches(/[0-9]/, 'Must include a number'),
      email: yup.string().email('Invalid Email').required('Email is required'),
      mobile: yup.string().required('Mobile is required').matches(/\+91\d{10}/, 'Invalid Mobile'),
    }),
    onSubmit: (user) => {
      axios
        .post('http://127.0.0.1:5050/register-user', user)
        .then(() => {
          alert('Registered successfully')
          navigate('/user-login')
        })
        .catch((err) => {
          alert('Registration failed: ' + err.message)
        })
    },
  })


  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-center align-items-center mt-5 bg-light">
        <div
          className="border border-2 border-primary p-4 rounded rounded-5 shadow bg-white"
          style={{ width: '300px' }}
        >
          <h2 className='text-center'>Register User</h2>
          <form onSubmit={formik.handleSubmit}>
            {/* <div className="d-flex justify-content-center"> */}
            <dl>
              <dt>User Id</dt>
              <dd>
                <input type="text" {...formik.getFieldProps('user_id')} />
              </dd>

              <dd className="text-danger">{formik.touched.user_id && formik.errors.user_id}</dd>

              <dt>User Name</dt>
              <dd>
                <input type="text" {...formik.getFieldProps('user_name')} />
              </dd>
              <dd className="text-danger">{formik.touched.user_name && formik.errors.user_name}</dd>

              <dt>Password</dt>
              <dd>
                <input type="password" {...formik.getFieldProps('password')} />
              </dd>
              <dd className="text-danger">{formik.touched.password && formik.errors.password}</dd>

              <dt>Email</dt>
              <dd>
                <input type="email" {...formik.getFieldProps('email')} />
              </dd>
              <dd className="text-danger">{formik.touched.email && formik.errors.email}</dd>

              <dt>Mobile</dt>
              <dd>
                <input type="text" {...formik.getFieldProps('mobile')} />
              </dd>
              <dd className="text-danger">{formik.touched.mobile && formik.errors.mobile}</dd>
            </dl>
            {/* </div> */}



            <button type="submit" className="btn btn-primary" disabled={!formik.isValid || !formik.dirty}>
              Register
            </button>



            <div className="mt-3">
              <Link to="/user-login">Existing User?</Link>
            </div>

          </form>
        </div>
      </div>
    </div>
  )
}


