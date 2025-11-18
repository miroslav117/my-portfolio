import React from "react";
import { skills } from "../data/skills";


export default function Skills() {
return (
    <section id="skills" className="py-5 bg-light">
        <div className="container">
            <h2 className="text-center mb-4">Compétences</h2>
            <div className="row text-center">
                {skills.map((skill, index) => (
                    <div key={index} className="col-6 col-md-3 mb-3">
                        <div className="p-3 border rounded shadow-sm bg-white">{skill}</div>
                    </div>
                ))}
            </div>
        </div>
    </section>
    );
}