import { Link } from "react-router-dom";

export default function UserItem({ user, onDelete }) {
  const fallback = "https://reasonable-jade-pwki9rvbbo.edgeone.app/dog.jpg";
  return (
    <div className="item">
      <img
        src="src/assets/dog.png"
        alt={user.name}
        onError={(e) => (e.currentTarget.src = fallback)}
      />
      <div style={{ flex: 1 }}>
        <div><strong>{user.name}</strong></div>
        <div className="muted" style={{ fontSize: 12 }}>{user.email}</div>
      </div>
      <Link to={`/users/${user.id}/edit`} className="btn">Засах</Link>
      <button className="btn danger" onClick={() => onDelete?.(user.id)}>Устгах</button>
    </div>
  );
}
