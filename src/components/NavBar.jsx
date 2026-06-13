import { BrandMark } from "./BrandMark";

const navItems = [
  { id: "inicio", label: "Inicio" },
  { id: "galeria", label: "Galeria" },
  { id: "admin", label: "Admin" },
];

export function NavBar({ activePage, appwriteStatus }) {
  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Navegacion principal">
        <BrandMark />
        <div className="nav-links">
          {navItems.map((item) => (
            <a
              className={`nav-link ${activePage === item.id ? "is-active" : ""}`}
              href={`#${item.id}`}
              key={item.id}
            >
              {item.label}
            </a>
          ))}
        </div>
        <span className={`connection-dot is-${appwriteStatus}`}>
          {appwriteStatus === "online" ? "Appwrite listo" : "Appwrite ping"}
        </span>
      </nav>
    </header>
  );
}
