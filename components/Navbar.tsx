"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();
  const pathname = usePathname();

  const baseLinkStyle = {
    textDecoration: "none",
    fontWeight: "600",
    fontFamily: "Playfair Display, serif",
    letterSpacing: "1px",
    fontSize: "14px",
  };

  const activeColor = "rgb(131, 9, 57)";
  const normalColor = "#ffe6f2";

  const getLinkStyle = (href: string) => ({
    ...baseLinkStyle,
    color: pathname === href ? activeColor : normalColor,
  });

  return (
    <nav
      style={{
        padding: "10px 12px",
        background: "#ff4d94",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap", // supaya tidak kepotong di HP
      }}
    >
      {/* LOGO */}
      <Link href="/">
        <img
          src="/logo.jpg"
          alt="LIAÉ Beauty"
          style={{
            width: "42px",
            height: "42px",
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />
      </Link>

      {/* MENU */}
      <div
        style={{
          display: "flex",
          gap: "18px",
          alignItems: "center",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <Link href="/" style={getLinkStyle("/")}>
          HOME
        </Link>
        <Link href="/ssg" style={getLinkStyle("/ssg")}>
          CATALOG
        </Link>
        <Link href="/ssr" style={getLinkStyle("/ssr")}>
          ABOUT
        </Link>
        <Link href="/csr" style={getLinkStyle("/csr")}>
          PRODUCT
        </Link>
      </div>

      {/* CART */}
      <Link
        href="/checkout"
        style={{
          background: "white",
          color: "#ff4d94",
          padding: "6px 12px",
          borderRadius: "20px",
          textDecoration: "none",
          fontWeight: "600",
          fontSize: "13px",
          whiteSpace: "nowrap",
        }}
      >
        🛒 Cart ({cart.length})
      </Link>
    </nav>
  );
}
