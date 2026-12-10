import Navbar from "@/components/Navbar";

export default function Home() {
    return (
        <>
            <Navbar></Navbar>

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
                Welcome to Business Intel!
            </h1>
        </div>
        </>
    );
}
