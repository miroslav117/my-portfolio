/* eslint-disable jsx-a11y/anchor-is-valid */
import React from "react";


export default function Navbar() {
return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-secondary fixed-top">
        <div className="container">
            <a className="navbar-brand" href="">Albert Emmanuel</a>
            <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarNav"
                >
                <span className="navbar-toggler-icon"></span>
            </button>


            <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav ms-auto">
                    <li className="nav-item"><a className="nav-link" href="#hero">Accueil</a></li>
                    <li className="nav-item"><a className="nav-link" href="#about">À propos</a></li>
                    <li className="nav-item"><a className="nav-link" href="#skills">Compétences</a></li>
                    <li className="nav-item"><a className="nav-link" href="#projects">Projets</a></li>
                    <li className="nav-item"><a className="nav-link" href="#services">Services</a></li>
                    <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
                </ul>
            </div>
        </div>
    </nav>
    );
}