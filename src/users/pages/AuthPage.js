import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { loadData, saveData } from "../../shared/util/storage";

export default function AuthPage(){
  const auth = useContext(AuthContext);
  const nav = useNavigate();

  // true = Login, false = Signup
  const [isLogin, setIsLogin] = useState(true);

  const [f, setF] = useState({ name:"", email:"", password:"", image:"" });
  const [pwVisible, setPwVisible] = useState(false);
  const [imgOk, setImgOk] = useState(true);

  const onChange = (key) => (e) => setF(prev => ({ ...prev, [key]: e.target.value }));

  const resetForm = () => {
    setF({ name:"", email:"", password:"", image:"" });
    setImgOk(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = loadData("users");

    if (isLogin) {
      // LOGIN
      const found = users.find(
        u => u.email.trim().toLowerCase() === f.email.trim().toLowerCase()
          && u.password === f.password
      );
      if (!found) return alert("Имэйл эсвэл нууц үг буруу байна.");
      auth.login(found.id);
      resetForm();
      nav("/"); // нүүр рүү
    } else {
      // SIGNUP
      if (!f.name || !f.email || !f.password) {
        return alert("Нэр, имэйл, нууц үг заавал бөглөнө.");
      }
      const dup = users.find(u => u.email.trim().toLowerCase() === f.email.trim().toLowerCase());
      if (dup) return alert("Энэ имэйл аль хэдийн бүртгэлтэй байна.");

      const newUser = { id: Date.now().toString(), ...f };
      users.push(newUser);
      saveData("users", users);
      auth.login(newUser.id);
      resetForm();
      nav("/"); // нүүр рүү
    }
  };

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 560, margin: "0 auto" }}>
        <div className="row" style={{ marginBottom: 8 }}>
          <h3 className="h1" style={{ margin: 0 }}>{isLogin ? "Нэвтрэх" : "Бүртгүүлэх"}</h3>
          <div className="space" />
          <button
            type="button"
            className="btn"
            onClick={() => { setIsLogin(v => !v); resetForm(); }}
            title={isLogin ? "Шинээр бүртгүүлэх" : "Нэвтрэх горим"}
          >
            {isLogin ? "Бүртгүүлэх" : "Нэвтрэх"}
          </button>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              className="input"
              placeholder="Нэр"
              value={f.name}
              onChange={onChange("name")}
              required={!isLogin ? true : false}
            />
          )}

          <input
            className="input"
            type="email"
            placeholder="Имэйл"
            value={f.email}
            onChange={onChange("email")}
            required
          />

          <div className="row">
            <input
              className="input"
              type={pwVisible ? "text" : "password"}
              placeholder="Нууц үг"
              value={f.password}
              onChange={onChange("password")}
              required
            />
            <button
              type="button"
              className="btn"
              onClick={() => setPwVisible(s => !s)}
              title={pwVisible ? "Нуух" : "Харах"}
            >
              {pwVisible ? "Hide" : "Show"}
            </button>
          </div>

          {!isLogin && (
            <>
              <input
                className="input"
                placeholder="Зургийн URL (заавал биш)"
                value={f.image}
                onChange={(e)=>{ setF({...f, image:e.target.value.trim()}); setImgOk(true); }}
              />
              {f.image && (
                <img
                  src={f.image}
                  alt="preview"
                  onError={()=>setImgOk(false)}
                  onLoad={()=>setImgOk(true)}
                  style={{ width:"100%", height:180, objectFit:"cover", borderRadius:8 }}
                />
              )}
              {!imgOk && <div className="muted" style={{ color:"#b91c1c" }}>⚠️ Зургийн URL буруу байна.</div>}
            </>
          )}

          <div className="row">
            <button className="btn primary" type="submit">
              {isLogin ? "Нэвтрэх" : "Бүртгүүлэх"}
            </button>
           
          </div>

          <p className="muted" style={{ fontSize: 12, marginTop: 6 }}>
          
          </p>
        </form>
      </div>
    </div>
  );
}
