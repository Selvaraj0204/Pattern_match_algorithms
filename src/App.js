import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import NaivePage from "./pages/NaivePage";
import RabinPage from "./pages/RabinPage";
import KmpPage from "./pages/KmpPage";

export default function App() {

  return (

    <BrowserRouter>

      <div style={styles.page}>

        {/* HEADER */}

        <div style={styles.header}>

          <h1 style={styles.title}>
            Pattern Matching Algorithm Visualizer
          </h1>

          <p style={styles.subtitle}>
            Interactive Visualization of String Searching Algorithms
          </p>

        </div>

        {/* NAVIGATION */}

        <div style={styles.navBar}>

          <NavLink
            to="/"
            style={({ isActive }) =>
              isActive ? { ...styles.navButton, ...styles.active } : styles.navButton
            }
          >
            Naive Search
          </NavLink>

          <NavLink
            to="/rabin"
            style={({ isActive }) =>
              isActive ? { ...styles.navButton, ...styles.active } : styles.navButton
            }
          >
            Rabin-Karp
          </NavLink>

          <NavLink
            to="/kmp"
            style={({ isActive }) =>
              isActive ? { ...styles.navButton, ...styles.active } : styles.navButton
            }
          >
            KMP Algorithm
          </NavLink>

        </div>

        {/* CONTENT */}

        <div style={styles.content}>

          <Routes>

            <Route path="/" element={<NaivePage />} />
            <Route path="/rabin" element={<RabinPage />} />
            <Route path="/kmp" element={<KmpPage />} />

          </Routes>

        </div>

      </div>

    </BrowserRouter>

  )

}

const styles = {

  page: {
    background: "linear-gradient(135deg,#0f172a,#1e293b)",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    fontFamily: "Segoe UI",
    color: "white",
    padding: "20px"
  },

  header: {
    textAlign: "center",
    marginBottom: "20px",
    padding: "10px"
  },

  title: {
    fontSize: "clamp(24px,4vw,40px)",
    marginBottom: "8px",
    fontWeight: "bold"
  },

  subtitle: {
    color: "#cbd5f5",
    fontSize: "clamp(14px,2vw,18px)"
  },

  navBar: {
    display: "flex",
    gap: "15px",
    marginBottom: "25px",
    flexWrap: "wrap",
    justifyContent: "center"
  },

  navButton: {
    background: "#2563eb",
    padding: "10px 20px",
    borderRadius: "8px",
    color: "white",
    textDecoration: "none",
    fontSize: "clamp(14px,2vw,16px)",
    fontWeight: "500",
    boxShadow: "0 4px 10px rgba(0,0,0,0.4)",
    transition: "all 0.2s ease"
  },

  active: {
    background: "#22c55e"
  },

  content: {
    width: "100%",
    maxWidth: "1200px",
    display: "flex",
    justifyContent: "center"
  }

};