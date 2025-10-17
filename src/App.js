import { useState, useCallback } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthContext } from "./context/AuthContext";

import Navigation from "./shared/components/Navigation";

// PLACE pages
import UsersList from "./users/pages/UsersList";
import UserPlaces from "./places/pages/UserPlaces";
import NewPlace from "./places/pages/NewPlace";
import UpdatePlace from "./places/pages/UpdatePlace";

// AUTH (одоогийн танай хуудсыг үргэлжлүүлэн ашигла)
import AuthPage from "./users/pages/AuthPage";

// NEW: User CRUD pages
import NewUser from "./users/pages/NewUser";
import UpdateUser from "./users/pages/UpdateUser";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userId, setUserId] = useState(null);

  const login = useCallback((uid) => { setIsLoggedIn(true); setUserId(uid); }, []);
  const logout = useCallback(() => { setIsLoggedIn(false); setUserId(null); }, []);

  return (
    <AuthContext.Provider value={{ isLoggedIn, userId, login, logout }}>
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" element={<UsersList />} />
          <Route path="/users/new" element={<NewUser />} />
          <Route path="/users/:uid/edit" element={<UpdateUser />} />

          <Route path="/:uid/places" element={<UserPlaces />} />
          {!isLoggedIn && <Route path="/authenticate" element={<AuthPage />} />}
          {isLoggedIn && <Route path="/places/new" element={<NewPlace />} />}
          {isLoggedIn && <Route path="/places/:pid" element={<UpdatePlace />} />}

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthContext.Provider>
  );
}
export default App;
