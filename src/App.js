import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import NaivePage from "./pages/NaivePage";
import RabinPage from "./pages/RabinPage";
import KmpPage from "./pages/KmpPage";

export default function App() {

  return (

    <BrowserRouter>

      <div style={styles.container}>

        <h1 style={styles.title}>Pattern Matching Visualizer</h1>

        <div style={styles.nav}>

          <Link style={styles.link} to="/">Naive</Link>
          <Link style={styles.link} to="/rabin">Rabin-Karp</Link>
          <Link style={styles.link} to="/kmp">KMP</Link>

        </div>

        <Routes>

          <Route path="/" element={<NaivePage />} />
          <Route path="/rabin" element={<RabinPage />} />
          <Route path="/kmp" element={<KmpPage />} />

        </Routes>

      </div>

    </BrowserRouter>

  )

}

const styles = {

  container: {
    fontFamily: "Segoe UI",
    padding: "40px",
    background: "#0f172a",
    minHeight: "100vh",
    color: "white"
  },

  title: {
    fontSize: "32px",
    marginBottom: "20px"
  },

  nav: {
    marginBottom: "30px"
  },

  link: {
    marginRight: "20px",
    color: "#38bdf8",
    fontSize: "18px",
    textDecoration: "none"
  }

}