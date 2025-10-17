import { Link } from "react-router-dom";
import { loadData } from "../../shared/util/storage";

export default function UsersList(){
  const users = loadData("users");

  return (
    <div className="container">
      <div className="section">
        <h2 className="h1">Хэрэглэгчид</h2>
        <p className="muted">{users.length || 0} хэрэглэгч</p>
      </div>

      {users.length === 0 && (
        <div className="card">Одоогоор хэрэглэгч алга. <Link to="/authenticate" className="link">Бүртгүүлэх</Link></div>
      )}

      {users.map(u=>(
        <div key={u.id} className="item">
          <img src={ "https://reasonable-jade-pwki9rvbbo.edgeone.app/dog.jpg"} alt="" />
          <div style={{flex:1}}>
            <div>{u.name}</div>
            <div className="muted" style={{fontSize:12}}>{u.email}</div>
          </div>
          <Link to={`/${u.id}/places`} className="btn primary">Газрууд</Link>
        </div>
      ))}
    </div>
  );
}
