import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [data, setdata] = useState([]);

  useEffect(() => {
    
    axios
      .get("http://localhost:5001/students", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        console.log(res.data)
        setdata(res.data)
      })
      .catch((err) => console.log(err));
  }, []);

  function deleteuser(id){
    axios.delete(`http://localhost:5001/students/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
    .then(() => {
        setdata(old => old.filter(s => s.id !== id))
    })
    .catch((err)=>console.log(err))
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-8">
          {data.length == 0 && (
            <div className="alert alert-danger">no data right now</div>
          )}
          <table className="table">
            <thead>
              <tr>
                <th scope="col">#id</th>
                <th scope="col">nom</th>
                <th scope="col">age</th>
                <th scope="col">filiere</th>
                <th scope="col">email</th>
                <th scope="col">action</th>
              </tr>
            </thead>
            <tbody className="table-group-divider">
              {data.length > 0 &&
                data.map((d,i) => {
                  return (
                    <tr key={i}>
                      <th scope="row">{d.id}</th>
                      <td>{d.nom}</td>
                      <td>{d.age}</td>
                      <td>{d.filiere}</td>
                      <td>{d.email}</td>
                      <td>
                        <Link to={`/modify/${d.id}`} type="button" className="btn btn-success">
                          modifier
                        </Link>
                        <button type="button" onClick={()=>deleteuser(d.id)} className="btn btn-danger m-2">
                          delete
                        </button>
                      </td>
                    </tr>
                  );
                })}

              
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
