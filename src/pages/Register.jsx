import { Link } from "react-router-dom"

function Register() {
  return (
    <div style={{
      backgroundColor:"#0f172a",
      height:"100vh",
      display:"flex",
      justifyContent:"center",
      alignItems:"center",
      fontFamily:"Arial"
    }}>

      <div style={{
        backgroundColor:"#1e293b",
        padding:"40px",
        borderRadius:"10px",
        width:"350px",
        color:"white"
      }}>

        <h2 style={{textAlign:"center"}}>Register</h2>

        <input placeholder="Name" style={{width:"100%", padding:"10px", marginTop:"15px"}} />

        <input placeholder="Email" style={{width:"100%", padding:"10px", marginTop:"10px"}} />

        <input placeholder="Password" type="password" style={{width:"100%", padding:"10px", marginTop:"10px"}} />

        <button
          style={{
            width:"100%",
            padding:"10px",
            marginTop:"20px",
            background:"#2563eb",
            color:"white",
            border:"none"
          }}
        >
          Register
        </button>

        <p style={{marginTop:"15px", textAlign:"center"}}>
          Already have account? <Link to="/">Login</Link>
        </p>

      </div>
    </div>
  )
}

export default Register