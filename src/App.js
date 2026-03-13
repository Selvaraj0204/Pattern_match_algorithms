import { BrowserRouter, Routes, Route, NavLink, useLocation } from "react-router-dom";
import NaivePage from "./pages/NaivePage";
import RabinPage from "./pages/RabinPage";
import KmpPage from "./pages/KmpPage";
import BoyerMoorePage from "./pages/BoyerMoorePage";
import ManacherPage from "./pages/ManacherPage";

function Layout(){

  const location = useLocation();

  const title =
    location.pathname === "/manacher"
      ? "Longest Palindromic Substring Visualizer"
      : "Pattern Matching Visualizer";

  return (

    <div style={styles.page}>

      <header style={styles.header}>

        <div style={styles.headerContent}>

          <h1 style={styles.title}>
            {title}
          </h1>

          <nav style={styles.navBar}>

            <NavLink
              to="/"
              style={({isActive}) =>
                isActive ? {...styles.navButton,...styles.active} : styles.navButton
              }>
              Naive
            </NavLink>

            <NavLink
              to="/rabin"
              style={({isActive}) =>
                isActive ? {...styles.navButton,...styles.active} : styles.navButton
              }>
              Rabin-Karp
            </NavLink>

            <NavLink
              to="/kmp"
              style={({isActive}) =>
                isActive ? {...styles.navButton,...styles.active} : styles.navButton
              }>
              KMP
            </NavLink>

            <NavLink
              to="/boyer-moore"
              style={({isActive}) =>
                isActive ? {...styles.navButton,...styles.active} : styles.navButton
              }>
              Boyer-Moore
            </NavLink>

            <NavLink
              to="/manacher"
              style={({isActive}) =>
                isActive ? {...styles.navButton,...styles.active} : styles.navButton
              }>
              Manacher
            </NavLink>

          </nav>

        </div>

      </header>

      <main style={styles.main}>

        <div style={styles.visualizerContainer}>

          <Routes>

            <Route path="/" element={<NaivePage />} />
            <Route path="/rabin" element={<RabinPage />} />
            <Route path="/kmp" element={<KmpPage />} />
            <Route path="/boyer-moore" element={<BoyerMoorePage />} />
            <Route path="/manacher" element={<ManacherPage />} />

          </Routes>

        </div>

      </main>

    </div>

  )

}

export default function App(){

  return(

    <BrowserRouter>
      <Layout/>
    </BrowserRouter>

  )

}

const styles = {
  page:{
    background:"linear-gradient(135deg,#0f172a,#1e293b)",
    minHeight:"100vh",
    width:"100%",
    fontFamily:"Segoe UI",
    color:"white",
    display:"flex",
    flexDirection:"column"
  },

  header:{
    position:"sticky",
    top:0,
    width:"100%",
    background:"#020617",
    borderBottom:"1px solid #334155",
    zIndex:100
  },

  headerContent:{
    maxWidth:"1200px",
    margin:"auto",
    padding:"12px 20px",
    display:"flex",
    flexWrap:"wrap",
    alignItems:"center",
    justifyContent:"space-between"
  },

  title:{
    fontSize:"clamp(18px,3vw,28px)",
    fontWeight:"700"
  },

  navBar:{
    display:"flex",
    gap:"10px",
    flexWrap:"wrap"
  },

  navButton:{
    background:"#2563eb",
    padding:"6px 14px",
    borderRadius:"6px",
    color:"white",
    textDecoration:"none",
    fontSize:"14px",
    fontWeight:"500"
  },

  active:{
    background:"#22c55e"
  },

  main:{
    flex:1,
    width:"100%",
    display:"flex",
    justifyContent:"center",
    padding:"20px"
  },

  visualizerContainer:{
    width:"100%",
    maxWidth:"1200px"
  }
};
