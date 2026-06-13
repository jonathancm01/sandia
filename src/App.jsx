import { useCallback, useEffect, useMemo, useState } from "react";
import "./App.css";
import { AdminPanel } from "./components/AdminPanel";
import { GalleryGrid } from "./components/GalleryGrid";
import { Hero } from "./components/Hero";
import { NavBar } from "./components/NavBar";
import { fallbackDrawings } from "./data/fallbackDrawings";
import { client } from "./lib/appwrite";
import { getAdminSession, loginAdmin, logoutAdmin } from "./lib/auth";
import { createDrawing, listDrawings } from "./lib/drawings";

const pages = new Set(["inicio", "galeria", "admin"]);

function getHashPage() {
  const page = window.location.hash.slice(1) || "inicio";
  return pages.has(page) ? page : "inicio";
}

function getGalleryErrorMessage(error) {
  if (error?.message === "Failed to fetch") {
    return "No se pudo conectar con Appwrite. Se muestra la galeria local de muestra.";
  }

  return error?.message || "No se pudo cargar la galeria de Appwrite.";
}

function App() {
  const [activePage, setActivePage] = useState(getHashPage);
  const [remoteDrawings, setRemoteDrawings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [galleryError, setGalleryError] = useState("");
  const [appwriteStatus, setAppwriteStatus] = useState("checking");
  const [adminUser, setAdminUser] = useState(null);
  const [authStatus, setAuthStatus] = useState("checking");

  const drawings = useMemo(
    () => (remoteDrawings.length > 0 ? remoteDrawings : fallbackDrawings),
    [remoteDrawings],
  );

  const refreshDrawings = useCallback(async () => {
    setIsLoading(true);
    setGalleryError("");

    try {
      const nextDrawings = await listDrawings();
      setRemoteDrawings(nextDrawings);
    } catch (error) {
      setGalleryError(getGalleryErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const syncHash = () => setActivePage(getHashPage());
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    const scrollFrame = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    return () => window.cancelAnimationFrame(scrollFrame);
  }, [activePage]);

  useEffect(() => {
    client
      .ping()
      .then(() => setAppwriteStatus("online"))
      .catch(() => setAppwriteStatus("offline"));
  }, []);

  useEffect(() => {
    refreshDrawings();
  }, [refreshDrawings]);

  useEffect(() => {
    let isMounted = true;

    getAdminSession()
      .then((user) => {
        if (isMounted) setAdminUser(user);
      })
      .finally(() => {
        if (isMounted) setAuthStatus("ready");
      });

    return () => {
      isMounted = false;
    };
  }, []);

  async function handleAdminLogin(credentials) {
    const user = await loginAdmin(credentials);
    setAdminUser(user);
    return user;
  }

  async function handleAdminLogout() {
    await logoutAdmin();
    setAdminUser(null);
  }

  async function handleCreateDrawing(payload) {
    const drawing = await createDrawing(payload);
    setRemoteDrawings((current) => [drawing, ...current]);
    window.location.hash = "galeria";
  }

  function renderPage() {
    if (activePage === "galeria") {
      return (
        <GalleryGrid
          drawings={drawings}
          error={galleryError}
          isLoading={isLoading}
        />
      );
    }

    if (activePage === "admin") {
      return (
        <AdminPanel
          authStatus={authStatus}
          drawings={drawings}
          onCreateDrawing={handleCreateDrawing}
          onLogin={handleAdminLogin}
          onLogout={handleAdminLogout}
          user={adminUser}
        />
      );
    }

    return <Hero featuredDrawings={drawings} />;
  }

  return (
    <div className="app-shell">
      <NavBar activePage={activePage} appwriteStatus={appwriteStatus} />
      <main className={`page-main page-main--${activePage}`}>
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
