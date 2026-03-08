import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Link } from "react-router-dom"

export default function Signup() {
        const [nom,setnom] = useState("")
        const [age,setage] = useState("")
        const [filiere,setfiliere] = useState("")
        const [email,setEmail] = useState("")
        const [mot_de_passe,setmot_de_passe] = useState("")
        
        const [error,seterror] = useState("")

        const navigate = useNavigate()

    function handleSubmit(e){
        e.preventDefault()
        const data = {
            nom,age,filiere,email,mot_de_passe
        }
        axios.post("http://localhost:5001/students",data)
        .then(()=>{
            navigate("/login")
        })
        .catch((err)=>seterror(err.response?.data.error || 'signup failed'))

    }
  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h3 className="mb-4 text-center">new Student</h3>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">Nom</label>
            <input
              type="text"
              name="nom"
              value={nom}
              onChange={(e)=>setnom(e.target.value)}
              className="form-control"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">age</label>
            <input
              type="text"
              name="nom"
              value={age}
              onChange={(e)=>setage(e.target.value)}
              className="form-control"
            />
          </div>
          <div className="mb-3">
            <label className="form-label">filiere</label>
            <input
              type="text"
              name="nom"
              value={filiere}
              onChange={(e)=>setfiliere(e.target.value)}
              className="form-control"
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}

              className="form-control"
            />
          </div>
          
          <div className="mb-3">
            <label className="form-label">mot de  passe</label>
            <input
              type="text"
              name="mot_de_passe"
              value={mot_de_passe}
              onChange={(e)=>setmot_de_passe(e.target.value)}
              className="form-control"
            />
          </div>
            <Link to={"/login"}>click here to login</Link>
<br />
<br />

          <button type="submit" className="btn btn-primary w-100">
            signup
          </button>

        </form>
      </div>
    </div>
  )
}
