import React from 'react';
import Navbar from "@/components/Navbar";

const About = () => {
    return (
        <>
            <Navbar />
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                background: "#f4f6fb",
            }}
        >
            <h1 style={{ color: "#2563eb", fontSize: "32px" }}>
                This is About Page
            </h1>
        </div>
        </>

    );
};

export default About;