import { Link } from "react-router-dom"

function Navbar() {

  return (

    <div style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "18px 60px",
      background: "#ffffff",
      boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
    }}>

      <h2 style={{
        color:"#2563eb",
        fontWeight:"700"
      }}>
        DermaNex
      </h2>

      <div>

        <Link
          to="/about"
          style={{
            marginRight:"30px",
            textDecoration:"none",
            color:"#1e293b",
            fontWeight:"500"
          }}
        >
          About
        </Link>

        <Link to="/login">

          <button
            style={{
              background:"#3b82f6",
              border:"none",
              padding:"10px 22px",
              color:"white",
              borderRadius:"8px",
              fontWeight:"500",
              cursor:"pointer"
            }}
          >
            Get Started
          </button>

        </Link>

      </div>

    </div>

  )

}

export default Navbar