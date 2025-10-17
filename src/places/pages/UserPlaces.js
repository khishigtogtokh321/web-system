import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { loadData, removeById } from "../../shared/util/storage";
import PlaceItem from "../components/PlaceItem";

export default function UserPlaces() {
  const { uid } = useParams();
  const nav = useNavigate();
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    const all = loadData("places");
    setPlaces(all.filter(p => p.creator === uid));
  }, [uid]);

  const handleDelete = (pid) => {
    removeById("places", pid);
    setPlaces(prev => prev.filter(p => p.id !== pid));
  };

  return (
    <div className="container">
      <div className="row section">
        <h2 className="h1">Миний газрууд</h2>
        <div className="space" />
        <Link to="/places/new" className="btn primary">+ Шинэ</Link>
      </div>

      <div className="row" style={{ marginBottom: 10 }}>
        <button
          className="btn"
          onClick={() => nav("/", { state: { fromPlaces: true } })}
        >
          ← буцах
        </button>
      </div>

      {places.length === 0 && <div className="card muted">Одоогоор газар алга.</div>}

      {places.map(p => (
        <PlaceItem key={p.id} place={p} onDelete={handleDelete} />
      ))}
    </div>
  );
}
