import { useNavigate } from "react-router-dom"

function Hero(){

const navigate = useNavigate()

return(

<div style={{

height:"85vh",
display:"flex",
flexDirection:"column",
justifyContent:"center",
alignItems:"center",
textAlign:"center",

background:"linear-gradient(180deg,#e8f1ff,#f8fbff)"

}}>

<p style={{
background:"#e0edff",
padding:"8px 18px",
borderRadius:"20px",
color:"#2563eb",
fontWeight:"500"
}}>
⚡ AI-Powered Skin Analysis
</p>

<h1 style={{
fontSize:"56px",
marginTop:"20px",
fontWeight:"700",
color:"#0f172a"
}}>

Next Gen Skin Disease
<br/>

Detection <span style={{color:"#3b82f6"}}>Using AI</span>

</h1>

<p style={{
marginTop:"20px",
fontSize:"18px",
color:"#64748b",
maxWidth:"600px"
}}>
Upload a photo and get instant AI-powered analysis of skin conditions with confidence scores and expert recommendations.
</p>

<div style={{marginTop:"35px"}}>

<button
onClick={()=>navigate("/login")}
style={{

background:"#3b82f6",
border:"none",
padding:"14px 28px",
color:"white",
borderRadius:"10px",
fontSize:"16px",
marginRight:"15px",
cursor:"pointer"

}}
>

Start Analysis

</button>

<button style={{

background:"#ffffff",
border:"1px solid #e2e8f0",
padding:"14px 28px",
borderRadius:"10px",
fontSize:"16px",
cursor:"pointer"

}}>

Learn More

</button>

</div>

</div>

)

}

export default Hero