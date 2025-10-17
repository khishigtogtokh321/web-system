import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loadData, saveData } from "../../shared/util/storage";

export default function NewUser(){
  const nav = useNavigate();
  const [f, setF] = useState({ name:"", email:"", password:"", image:"" });
  const [ok, setOk] = useState(true);

  const submit = (e) => {
    e.preventDefault();
    const users = loadData("users");

    // email давхардал шалгах
    if (users.find(u => u.email.trim().toLowerCase() === f.email.trim().toLowerCase())) {
      return alert("Энэ имэйл бүртгэлтэй байна.");
    }

    const newUser = { id: Date.now().toString(), ...f };
    users.push(newUser);
    saveData("users", users);
    nav("/");
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 560, margin: "0 auto" }}>
        <h3 className="h1">Шинэ хэрэглэгч</h3>
        <form className="form" onSubmit={submit}>
          <input className="input" placeholder="Нэр" required
                 value={f.name} onChange={e=>setF({...f, name:e.target.value})} />
          <input className="input" placeholder="Имэйл" type="email" required
                 value={f.email} onChange={e=>setF({...f, email:e.target.value})} />
          <input className="input" placeholder="Нууц үг" type="password" required
                 value={f.password} onChange={e=>setF({...f, password:e.target.value})} />
          <input className="input" placeholder="Зургийн URL (заавал биш)"
                 value={f.image} onChange={e=>{ setF({...f, image:e.target.value}); setOk(true); }} />
          {f.image && (
            <img
              src={f.image}
              alt="preview"
              onError={()=>setOk(false)}
              onLoad={()=>setOk(true)}
              style={{ width:"100%", height:180, objectFit:"cover", borderRadius:8 }}
            />
          )}
          {!ok && <div className="muted" style={{ color:"#b91c1c" }}>⚠️ Зургийн URL буруу байна.</div>}
          <div className="row">
            <button className="btn primary" type="submit">Хадгалах</button>
            <button className="btn" type="button" onClick={()=>nav(-1)}>Буцах</button>
          </div>
        </form>
      </div>
    </div>
  );
}
