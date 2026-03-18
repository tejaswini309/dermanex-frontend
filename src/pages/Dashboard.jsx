import { useState } from "react"
import { jsPDF } from "jspdf"

function Dashboard() {

  const [image, setImage] = useState(null)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleImage = (e) => {
    const file = e.target.files[0]
    if(file){
      setImage(URL.createObjectURL(file))
      setResult(null)
    }
  }

  const analyzeImage = () => {

    if(!image){
      alert("Please upload an image first")
      return
    }

    setLoading(true)

    setTimeout(() => {

      const confidence = 84

      let severity = ""
      if(confidence < 40) severity = "Low"
      else if(confidence < 70) severity = "Medium"
      else severity = "High"

      const newResult = {
        disease: "Melanoma",
        confidence: confidence,
        advice: "Consult a dermatologist for professional medical examination.",
        severity: severity,
        date: new Date().toLocaleString()
      }

      setResult(newResult)

      // Save history
      let history = JSON.parse(localStorage.getItem("history")) || []
      history.push(newResult)
      localStorage.setItem("history", JSON.stringify(history))

      setLoading(false)

    }, 2000)
  }

  // DOWNLOAD PDF
  const downloadReport = () => {

    if(!result){
      alert("No result to download")
      return
    }

    const doc = new jsPDF()

    doc.setFontSize(18)
    doc.text("DermaNex AI Report", 20, 20)

    doc.setFontSize(12)
    doc.text(`Disease: ${result.disease}`, 20, 40)
    doc.text(`Confidence: ${result.confidence}%`, 20, 50)
    doc.text(`Severity: ${result.severity}`, 20, 60)
    doc.text(`Date: ${result.date}`, 20, 70)

    doc.text("Advice:", 20, 90)
    doc.text(result.advice, 20, 100)

    doc.save("Skin_Report.pdf")
  }

  const resetAll = () => {
    setImage(null)
    setResult(null)
  }

  return (
    <div style={{
      background:"#0f172a",
      minHeight:"100vh",
      display:"flex",
      justifyContent:"center",
      alignItems:"center",
      fontFamily:"Arial"
    }}>

      <div style={{
        background:"#1e293b",
        padding:"40px",
        borderRadius:"12px",
        width:"500px",
        color:"white",
        textAlign:"center"
      }}>

        <h1>DermaNex</h1>
        <p>AI Skin Disease Detection</p>

        {/* Upload */}
        <input type="file" onChange={handleImage} style={{marginTop:"20px"}} />

        {/* Preview */}
        {image && (
          <img
            src={image}
            alt="preview"
            style={{width:"100%", marginTop:"20px", borderRadius:"10px"}}
          />
        )}

        {/* Analyze */}
        <button
          onClick={analyzeImage}
          style={{
            width:"100%",
            padding:"12px",
            marginTop:"20px",
            background:"#2563eb",
            color:"white",
            border:"none",
            borderRadius:"8px",
            cursor:"pointer"
          }}
        >
          Analyze Image
        </button>

        {/* Loading */}
        {loading && <p style={{marginTop:"15px"}}>Analyzing...</p>}

        {/* RESULT */}
        {result && (

          <div style={{
            marginTop:"25px",
            background:"#334155",
            padding:"20px",
            borderRadius:"10px"
          }}>

            <h3>Prediction Result</h3>

            <p><b>Disease:</b> {result.disease}</p>
            <p><b>Confidence:</b> {result.confidence}%</p>

            {/* Confidence Bar */}
            <div style={{
              width:"100%",
              background:"#475569",
              height:"10px",
              borderRadius:"5px",
              marginTop:"10px"
            }}>
              <div style={{
                width: result.confidence + "%",
                background:"#22c55e",
                height:"10px",
                borderRadius:"5px"
              }}></div>
            </div>

            {/* Severity */}
            <p style={{marginTop:"15px"}}>
              <b>Severity:</b>
              <span style={{
                marginLeft:"8px",
                fontWeight:"bold",
                color:
                  result.severity === "High" ? "#ef4444" :
                  result.severity === "Medium" ? "#facc15" :
                  "#22c55e"
              }}>
                {result.severity}
              </span>
            </p>

            {/* 🔥 Risk Level */}
            <p>
              <b>Risk Level:</b>
              <span style={{
                marginLeft:"8px",
                fontWeight:"bold",
                color:
                  result.severity === "High" ? "#ef4444" :
                  result.severity === "Medium" ? "#facc15" :
                  "#22c55e"
              }}>
                {
                  result.severity === "High" ? "Dangerous" :
                  result.severity === "Medium" ? "Moderate" :
                  "Safe"
                }
              </span>
            </p>

            {/* Advice */}
            <p><b>Advice:</b> {result.advice}</p>

            {/* 🔥 Doctor Recommendation */}
            <div style={{
              marginTop:"15px",
              background:"#020617",
              padding:"15px",
              borderRadius:"8px"
            }}>
              <p style={{fontWeight:"bold"}}>Doctor Recommendation</p>
              <p style={{fontSize:"14px", color:"#94a3b8"}}>
                {
                  result.severity === "High"
                  ? "Immediate consultation with a dermatologist is strongly recommended."
                  : result.severity === "Medium"
                  ? "Consider consulting a doctor if symptoms persist."
                  : "No immediate concern, maintain good skin care."
                }
              </p>
            </div>

            {/* Date */}
            <p style={{fontSize:"12px", color:"#94a3b8"}}>
              {result.date}
            </p>

            {/* Buttons */}
            <div style={{display:"flex", gap:"10px", marginTop:"20px"}}>

              <button
                onClick={downloadReport}
                style={{
                  flex:1,
                  padding:"10px",
                  background:"#2563eb",
                  border:"none",
                  borderRadius:"6px",
                  color:"white",
                  cursor:"pointer"
                }}
              >
                Download Report
              </button>

              <button
                onClick={resetAll}
                style={{
                  flex:1,
                  padding:"10px",
                  background:"#ef4444",
                  border:"none",
                  borderRadius:"6px",
                  color:"white",
                  cursor:"pointer"
                }}
              >
                Reset
              </button>

            </div>

          </div>

        )}

      </div>

    </div>
  )
}

export default Dashboard