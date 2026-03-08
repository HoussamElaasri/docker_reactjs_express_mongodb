import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom"

export default function Login() {
    
    const [email,setEmail] = useState("")
    const [password,setpass] = useState("")
    const [err,seterr] = useState("")
    const navigate = useNavigate();
    function sb(e){
        e.preventDefault()
        const data ={
            email,
            mot_de_passe :password
        }
        axios.post('http://localhost:5001/students/login/',data)
        .then((res)=>{
            const token = res.data.token
            localStorage.setItem('token', token)
            console.log(token);
            navigate("/");
        })
        .catch((err)=>seterr(err.response?.data.error || 'Login failed'))
    }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-6 col-lg-4">
            {err && <div className="alert alert-danger">{err}</div>}
          <form onSubmit={sb}>
            <div className="mb-3">
              <label htmlFor="exampleInputEmail1" className="form-label">
                Email address
              </label>
              <input
                type="email"
                className="form-control"
                id="exampleInputEmail1"
                onChange={(e)=>setEmail(e.target.value)}
                aria-describedby="emailHelp"
              />
              <div id="emailHelp" className="form-text">
                We'll never share your email with anyone else.
              </div>
            </div>
            <div className="mb-3">
              <label htmlFor="exampleInputPassword1" className="form-label">
                Password
              </label>
              <input
                type="password"
                className="form-control"
                id="exampleInputPassword1"
                onChange={(e)=>setpass(e.target.value)

                }

              />
            </div>
            <Link to={"/register"}>click here to sign up</Link>
<br />
<br />

            <button type="submit" className="btn btn-primary">
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
