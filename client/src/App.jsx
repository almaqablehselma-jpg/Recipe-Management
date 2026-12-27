

import { useCallback, useEffect, useState } from "react";

import HomePage from "./pages/HomePage";

import Login from "./pages/login";

import Register from "./pages/register";

import About from "./pages/about";

import Navbar from "./components/navbar";

import { apiRequest } from "./api";

import "./pages/page.css";

function App() {

  const [page, setPage] = useState(window.location.hash || "#/");

  const [user, setUser] = useState(null);

  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {

    const handleNavigation = () =>

      setPage(window.location.hash || "#/");

    window.addEventListener("hashchange", handleNavigation);

    return () =>

      window.removeEventListener("hashchange", handleNavigation);

  }, []);

  const refreshUser = useCallback(async () => {

    try {

      const currentUser = await apiRequest("/api/auth/me");

      setUser(currentUser);

      return currentUser;

    } catch {

      setUser(null);

      return null;

    } finally {

      setAuthLoading(false);

    }

  }, []);

  useEffect(() => {

    refreshUser();

  }, [refreshUser]);

  async function handleLogout() {

    try {

      await apiRequest("/api/auth/logout", {

        method: "POST",

      });

      setUser(null);

      window.location.hash = "#/";

    } catch (error) {

      alert(error.message);

    }

  }

  function handleAuthenticated(authenticatedUser) {

    setUser(authenticatedUser);

    window.location.hash = "#/";

  }

  return (

    <>

      <Navbar

        user={user}

        authLoading={authLoading}

        onLogout={handleLogout}

      />

      {page === "#/login" ? (

        <Login onAuthenticated={handleAuthenticated} />

      ) : page === "#/register" ? (

        <Register onAuthenticated={handleAuthenticated} />

      ) : page === "#/about" ? (

        <About />

      ) : (

        <HomePage user={user} authLoading={authLoading} />

      )}

    </>

  );

}

export default App;
