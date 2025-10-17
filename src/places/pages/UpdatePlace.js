import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { loadData, updateById } from "../../shared/util/storage";

export default function UpdatePlace() {
  const { pid } = useParams();
  const navigate = useNavigate();

  const allPlaces = useMemo(() => loadData("places"), []);
  const current = allPlaces.find(p => p.id === pid);

  const [f, setF] = useState(() => current ? {
    title: current.title || "",
    description: current.description || "",
    tag: current.tag || "",
    location: current.location || "",
    image: current.image || "",
  } : { title: "", description: "", tag: "", location: "", image: "" });

  useEffect(() => {
    // Хэрэв буруу/олдсонгүй id байвал буцаая
    if (!current) navigate("/", { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pid]);

  if (!current) return null;

  const submit = (e) => {
    e.preventDefault();
    updateById("places", pid, { ...f });
    // creator-руу нь буцаана
    navigate(`/${current.creator}/places`);
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 720, margin: "0 auto" }}>
        <h3 className="h1">Газар засах</h3>
        <form className="form" onSubmit={submit}>
          <div className="grid2">
            <input className="input" value={f.title} onChange={e=>setF({...f, title:e.target.value})} placeholder="Гарчиг" required />
            <input className="input" value={f.tag} onChange={e=>setF({...f, tag:e.target.value})} placeholder="Tag" />
          </div>
          <textarea className="textarea" value={f.description} onChange={e=>setF({...f, description:e.target.value})} placeholder="Тайлбар" />
          <div className="grid2">
            <input className="input" value={f.location} onChange={e=>setF({...f, location:e.target.value})} placeholder="Байршил (lat,lng)" />
            <input className="input" value={f.image} onChange={e=>setF({...f, image:e.target.value})} placeholder="Зургийн URL" />
          </div>
          <div className="row">
            <button className="btn primary" type="submit">Хадгалах</button>
            <button type="button" className="btn" onClick={() => navigate(-1)}>Буцах</button>
          </div>
        </form>
      </div>
    </div>
  );
}
