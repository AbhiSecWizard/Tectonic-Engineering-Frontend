import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { FaChevronDown } from "react-icons/fa";

/*
  Props (same as in Navbar.jsx):
    label       text shown in the menu
    path        section path, for example "/about" (used to highlight the menu)
    to          where the label itself goes when clicked, for example "/about/about-introduction"
    items       [{ name, path }] submenu links
    mode        "desktop" (opens on hover or keyboard focus) or "mobile" (tap to expand)
    onNavigate  called after a link is tapped, so the mobile menu can close

  On a phone the label opens its page, and the arrow on the right opens the submenu.
  When there is no `to` or `path` (for example Services), the whole row opens the submenu.
*/
const DropdownMenu = ({ label, path, to, items = [], mode = "desktop", onNavigate }) => {
  const { pathname } = useLocation();

  const target = to ?? path;
  const isActive =
    Boolean(path && pathname.startsWith(path)) ||
    items.some((item) => pathname === item.path);

  /* ------------------------------ Mobile ------------------------------ */
  const [open, setOpen] = useState(isActive);

  if (mode === "mobile") {
    const submenuId = `submenu-${label.toLowerCase().replace(/\s+/g, "-")}`;
    const labelClass = `flex-1 px-3 py-3 text-left text-sm font-medium transition-colors ${
      isActive ? "text-primary" : "text-slate-700 hover:text-primary"
    }`;

    return (
      <div className="border-b border-slate-100">
        <div
          className={`flex items-stretch ${
            isActive ? "border-l-4 border-l-primary bg-slate-50" : ""
          }`}
        >
          {target ? (
            <NavLink to={target} onClick={onNavigate} className={labelClass}>
              {label}
            </NavLink>
          ) : (
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls={submenuId}
              className={labelClass}
            >
              {label}
            </button>
          )}

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={`${open ? "Hide" : "Show"} ${label} submenu`}
            aria-expanded={open}
            aria-controls={submenuId}
            className="flex w-12 items-center justify-center border-l border-slate-100 text-slate-500 transition-colors hover:text-primary"
          >
            <FaChevronDown
              size={12}
              className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
          </button>
        </div>

        {open && (
          <ul id={submenuId} className="bg-slate-50/60">
            {items.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  onClick={onNavigate}
                  className={({ isActive: linkActive }) =>
                    `block border-t border-slate-100 py-2.5 pl-8 pr-3 text-sm transition-colors ${
                      linkActive
                        ? "font-semibold text-primary"
                        : "text-slate-600 hover:text-primary"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  /* ------------------------------ Desktop ----------------------------- */
  const triggerClass = `flex items-center gap-1.5 border-b-4 px-2 py-6 text-sm font-semibold uppercase transition-colors xl:px-3 ${
    isActive
      ? "border-primary text-primary"
      : "border-transparent text-slate-800 hover:border-primary hover:text-primary"
  }`;

  return (
    <div className="group relative">
      {target ? (
        <NavLink to={target} className={triggerClass}>
          {label}
          <FaChevronDown size={10} aria-hidden="true" />
        </NavLink>
      ) : (
        <button type="button" className={triggerClass}>
          {label}
          <FaChevronDown size={10} aria-hidden="true" />
        </button>
      )}

      {/* Opens on hover or when a link inside has keyboard focus */}
      <ul className="invisible absolute left-0 top-full z-50 min-w-64 border border-slate-200 bg-white opacity-0 shadow-lg transition duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
        {items.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              className={({ isActive: linkActive }) =>
                `block border-b border-slate-100 px-4 py-3 text-sm transition-colors last:border-b-0 ${
                  linkActive
                    ? "bg-slate-50 font-semibold text-primary"
                    : "text-slate-700 hover:bg-slate-50 hover:text-primary"
                }`
              }
            >
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DropdownMenu;