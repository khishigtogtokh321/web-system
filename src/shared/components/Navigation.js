import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

export default function Navigation(){
  const auth = useContext(AuthContext);
  return (
    <header className="nav">
      <div className="inner">
        <Link to="/" className="brand link">Places</Link>
        <Link to="/" className="link">Хэрэглэгчид</Link>
        {auth.isLoggedIn && <Link to={`/${auth.userId}/places`} className="link">Миний газрууд</Link>}
        {auth.isLoggedIn && <Link to="/places/new" className="link">Шинэ газар</Link>}
        <div className="space" />
        {!auth.isLoggedIn
          ? <Link to="/authenticate" className="btn">Нэвтрэх</Link>
          : <button onClick={auth.logout} className="btn">Гарах</button>}
      </div>
    </header>
  );
}
