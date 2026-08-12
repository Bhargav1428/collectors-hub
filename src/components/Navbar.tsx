import {
  Link,
  useLocation,
} from "react-router-dom";

import {
  Store,
  Users,
  Library,
  Moon,
  Sun,
} from "lucide-react";

import { useEffect, useState } from "react";

export default function Navbar() {

  const location = useLocation();

  const [darkMode, setDarkMode] =
    useState(() => {
      return (
        localStorage.getItem(
          "collector-theme"
        ) === "dark"
      );
    });

  const links = [
    {
      path: "/marketplace",
      label: "Marketplace",
      icon: Store,
    },
    {
      path: "/community",
      label: "Community",
      icon: Users,
    },
    {
      path: "/collection",
      label: "My Collection",
      icon: Library,
    },
  ];

  useEffect(() => {

    document.body.classList.toggle(
      "dark-mode",
      darkMode
    );

    localStorage.setItem(
      "collector-theme",
      darkMode
        ? "dark"
        : "light"
    );

  }, [darkMode]);

  return (
    <header className="navbar">

      <Link
        to="/marketplace"
        className="logo"
      >
        <div className="logo-icon">
          C
        </div>

        <span>
          Collector's Hub
        </span>
      </Link>

      <nav className="nav-links">

        {links.map((link) => {

          const Icon = link.icon;

          const active =
            location.pathname.startsWith(
              link.path
            );

          return (
            <Link
              key={link.path}
              to={link.path}
              className={
                active
                  ? "nav-link active"
                  : "nav-link"
              }
            >
              <Icon size={18} />

              {link.label}
            </Link>
          );

        })}

        <button
          className="theme-button"
          onClick={() =>
            setDarkMode(
              (current) => !current
            )
          }
          title={
            darkMode
              ? "Switch to light mode"
              : "Switch to dark mode"
          }
        >
          {darkMode ? (
            <Sun size={18} />
          ) : (
            <Moon size={18} />
          )}
        </button>

      </nav>

    </header>
  );
}