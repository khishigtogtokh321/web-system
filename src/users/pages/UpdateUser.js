import { useMemo, useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { loadData, updateById } from "../../shared/util/storage";

export default function UpdateUser(){
  const { uid } = useParams();
  const nav = useNavigate();

  const all = useMemo(() => loadData("users"), []);
  const found = all.find(u => u.id === uid);

  const [f, setF] = useState(() => found ? {
    name: found.name || "",
    email: found.email || "",
    password: found.password || "",
    image: found.image || "",
  } : { name:"", email:"", password:"", image:"" });

  const [ok, setOk] = useState(true);

  useEffect(() => {
    if (!found) nav("/", { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uid]);

  if (!found) return null;

  const submit = (e) => {
    e.preventDefault();

    // Email-ээ өөрчилж байгаа бол давхардал шалгах
    const others = loadData("users").filter(u => u.id !== uid);
    if (others.find(u => u.email.trim().toLowerCase() === f.email.trim().toLowerCase())) {
      return alert("Энэ имэйл аль хэдийн бүртгэлтэй байна.");
    }

    updateById("users", uid, { ...f });
    nav("/");
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 560, margin: "0 auto" }}>
        <h3 className="h1">Хэрэглэгч засах</h3>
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
