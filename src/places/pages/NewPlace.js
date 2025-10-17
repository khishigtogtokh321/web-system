import { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { loadData, saveData } from "../../shared/util/storage";
import { useNavigate } from "react-router-dom";

export default function NewPlace(){
  const auth = useContext(AuthContext);
  const [f,setF] = useState({title:"",description:"",tag:"",location:"",image:""});
  const nav = useNavigate();

  const submit = e => {
    e.preventDefault();
    const places = loadData("places");
    places.push({ id: Date.now().toString(), ...f, creator: auth.userId });
    saveData("places", places);
    nav(`/${auth.userId}/places`);
  };

  return (
    <div className="container">
      <div className="card">
        <h3 className="h1">Шинэ газар</h3>
        <form className="form" onSubmit={submit}>
          <div className="grid2">
            <input className="input" placeholder="Гарчиг" onChange={e=>setF({...f,title:e.target.value})} required />
          </div>
          <textarea className="textarea" placeholder="Тайлбар" onChange={e=>setF({...f,description:e.target.value})}/>
          <div className="grid2">
            <input className="input" placeholder="Байршил (lat,lng)" onChange={e=>setF({...f,location:e.target.value})}/>
            <input className="input" placeholder="Зургийн URL" onChange={e=>setF({...f,image:e.target.value})}/>
          </div>
          <div className="row">
            <button className="btn primary">Хадгалах</button>
            <button type="button" className="btn" onClick={()=>nav(-1)}>Буцах</button>
          </div>
        </form>
      </div>
    </div>
  );
}
