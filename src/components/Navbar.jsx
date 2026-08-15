import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { asset } from "../lib/assetPath";

const links = [
  { to: "/", label: "ទំព័រដើម" },
  { to: "/tourism", label: "តំបន់" },
  { to: "/about", label: "អំពីយើង" },
  { to: "/contact", label: "ទំនាក់ទំនង" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, photoURL, signOut, firebaseEnabled } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    setUserMenuOpen(false);
    setOpen(false);
    await signOut();
    navigate("/");
  };

  return (
    <nav className="bg-[#0a2e1c] shadow-md sticky top-0 text-white z-[1000] overflow-visible freehand-regular">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <div className="freehand-regular flex justify-between items-center gap-3 text-white py-3">
            <img src={asset("assets/logo.png")} alt="Tourism Takeo logo" className="logo" />
            <span className="py-3">ទេសចរណ៍</span>
          </div>

          <button
            className="md:hidden cursor-pointer text-2xl select-none"
            aria-label="Toggle navigation menu"
            onClick={() => setOpen((v) => !v)}
          >
            ☰
          </button>

          <div
            className={`
              ${open ? "flex flex-col" : "hidden"}
              absolute top-full left-0 w-full bg-[#0a2e1c] pb-4 px-4 shadow-xl
              md:flex md:static md:flex-row md:items-center md:w-auto md:bg-transparent md:p-0 md:shadow-none md:gap-8
              text-sm
            `}
          >
            <ul className="md:flex md:items-center md:gap-8">
              {links.map((link) => (
                <li key={link.to} className="py-2 md:py-0 border-b border-green-800 md:border-none">
                  <NavLink
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `hover:bg-[#06733c] hover:text-yellow-300 transition block px-4 py-2 rounded-lg ${
                        isActive ? "bg-[#06733c] text-yellow-300" : ""
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            {firebaseEnabled &&
              (user ? (
                <div className="relative py-2 md:py-0">
                  <button
                    onClick={() => setUserMenuOpen((v) => !v)}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-[#06733c] transition w-full md:w-auto"
                  >
                    <img
                      src={photoURL || asset("assets/logo_icon.png")}
                      alt=""
                      className="w-6 h-6 rounded-full object-cover"
                    />
                    <span className="truncate max-w-[120px]">{user.displayName || user.email}</span>
                  </button>

                  <div
                    className={`${
                      userMenuOpen ? "flex" : "hidden"
                    } flex-col md:absolute md:top-full md:right-0 md:mt-2 md:w-44 bg-[#0a2e1c] md:shadow-xl rounded-lg overflow-hidden`}
                  >
                    <NavLink
                      to="/profile"
                      onClick={() => {
                        setOpen(false);
                        setUserMenuOpen(false);
                      }}
                      className="px-4 py-2 hover:bg-[#06733c] transition"
                    >
                      គណនីរបស់ខ្ញុំ
                    </NavLink>
                    <NavLink
                      to="/bookmarks"
                      onClick={() => {
                        setOpen(false);
                        setUserMenuOpen(false);
                      }}
                      className="px-4 py-2 hover:bg-[#06733c] transition"
                    >
                      ចំណាំរបស់ខ្ញុំ
                    </NavLink>
                    <button onClick={handleSignOut} className="px-4 py-2 text-left hover:bg-[#06733c] transition">
                      ចាកចេញ
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col md:flex-row gap-2 py-2 md:py-0">
                  <NavLink
                    to="/signin"
                    onClick={() => setOpen(false)}
                    className="px-4 py-2 rounded-lg hover:bg-[#06733c] transition text-center"
                  >
                    ចូលគណនី
                  </NavLink>
                  <NavLink
                    to="/signup"
                    onClick={() => setOpen(false)}
                    className="px-4 py-2 rounded-lg bg-yellow-600 hover:bg-yellow-500 transition text-center font-bold"
                  >
                    បង្កើតគណនី
                  </NavLink>
                </div>
              ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
