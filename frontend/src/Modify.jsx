import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useParams } from 'react-router-dom';

export default function Modify() {
    const [data, setdata] = useState({});
    const [error,seterror] = useState("");
    
    const { id } = useParams();

    const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem("token")
    axios
      .get(`http://localhost:5001/students/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => setdata(res.data))
      .catch((err) => {
        console.log(err)
        navigate("/")
    });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newdata={
        nom:data.nom,
        age:data.age,
        email:data.email,
        filiere:data.filiere,
    }
    const token = localStorage.getItem("token")
    axios.put(`http://localhost:5001/students/${id}`,newdata, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
    .then(() => {
        navigate('/')
    })
    .catch((err)=>seterror(err.response?.data.error || err))

  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h3 className="mb-4 text-center">Modify Student</h3>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">Nom</label>
            <input
              type="text"
              name="nom"
              value={data.nom}
              onChange={(e)=>setdata({...data, nom: e.target.value})}
              className="form-control"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              value={data.email}
              onChange={(e)=>setdata({...data, email: e.target.value})}

              className="form-control"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Age</label>
            <input
              type="number"
              name="age"
              value={data.age}
              onChange={(e)=>setdata({...data, age: e.target.value})}

              className="form-control"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Filiere</label>
            <input
              type="text"
              name="filiere"
              className="form-control"
              onChange={(e)=>setdata({...data, filiere: e.target.value})}
              value={data.filiere}
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Modify
          </button>

        </form>
      </div>
    </div>
  );
}

