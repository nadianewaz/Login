import React from 'react';
import Navbar from "@/components/Navbar";

const Reports = () => {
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
                    This is Report Page
                </h1>
            </div>
        </>
    );
};

export default Reports;