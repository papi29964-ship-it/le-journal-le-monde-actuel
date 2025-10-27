import React from "react";
import { Link } from "wouter";

export default function Menu() {
    return (
        <nav style={{ padding: "1rem", background: "#f5f5f5" }}>
            <ul style={{ display: "flex", listStyle: "none", gap: "1rem" }}>
                <li><Link href="/">Accueil</Link></li>
                <li><Link href="/categories">Catégories</Link></li>
                <li><Link href="/actualites">Actualités</Link></li>
                <li><Link href="/about">À propos</Link></li>
                <li><Link href="/contact">Contact</Link></li>
            </ul>
        </nav>
    );
}