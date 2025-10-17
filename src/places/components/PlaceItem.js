import { Link } from "react-router-dom";

/**
 * @param {{place: {
 *   id:string, title:string, description?:string, tag?:string,
 *   image?:string, creator:string
 * }, onDelete?: (id:string)=>void}} props
 */
export default function PlaceItem({ place, onDelete }) {
  const fallback =
    "https://images.unsplash.com/photo-1520975916090-3105956dac38?w=800&q=60";

  return (
    <div
      className="card"
      style={{
        display: "flex",
        gap: "16px",
        alignItems: "flex-start",
        flexWrap: "wrap",
      }}
    >
      {/* --- Зураг зүүн талд --- */}
      <div style={{ flex: "0 0 40%", minWidth: 220 }}>
        <img
          src={place.image || fallback}
          alt={place.title}
          onError={(e) => (e.currentTarget.src = fallback)}
          style={{
            width: "100%",
            height: 160,
            objectFit: "cover",
            borderRadius: 8,
          }}
        />
      </div>

      {/* --- Текст баруун талд --- */}
      <div style={{ flex: "1 1 auto", minWidth: 200 }}>
        <strong style={{ display: "block", fontSize: 16 }}>
          {place.title}
        </strong>
        {place.tag && (
          <div className="muted" style={{ marginTop: 4 }}>
            {place.tag}
          </div>
        )}
        {place.description && (
          <div className="muted" style={{ marginTop: 6 }}>
            {place.description}
          </div>
        )}
       <div
          className="row"
          style={{
            marginTop: 12,
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 6,
          }}
        >
          <Link to={`/places/${place.id}`} className="btn">
            Засах
          </Link>
          <button
            className="btn danger"
            onClick={() => onDelete?.(place.id)}
          >
            Устгах
          </button>
        </div>
      </div>
    </div>
  );
}
