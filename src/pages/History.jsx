import { useEffect, useState } from "react"

function History() {

  const [data, setData] = useState([])

  useEffect(() => {
    const historyData = JSON.parse(localStorage.getItem("history")) || []
    setData(historyData.reverse()) // latest first
  }, [])

  const clearHistory = () => {
    localStorage.removeItem("history")
    setData([])
  }

  return (

    <div style={{
      background:"#0f172a",
      minHeight:"100vh",
      padding:"40px",
      color:"white",
      fontFamily:"Arial"
    }}>

      <h1 style={{textAlign:"center"}}>Analysis History</h1>

      {/* Clear Button */}
      <div style={{textAlign:"center", marginTop:"20px"}}>
        <button
          onClick={clearHistory}
          style={{
            padding:"10px 20px",
            background:"#ef4444",
            border:"none",
            borderRadius:"6px",
            color:"white",
            cursor:"pointer"
          }}
        >
          Clear History
        </button>
      </div>

      {/* No Data */}
      {data.length === 0 && (
        <p style={{textAlign:"center", marginTop:"40px"}}>
          No history available
        </p>
      )}

      {/* Cards */}
      <div style={{
        marginTop:"40px",
        display:"grid",
        gap:"20px"
      }}>

        {data.map((item, index) => (

          <div key={index} style={{
            background:"#1e293b",
            padding:"20px",
            borderRadius:"10px"
          }}>

            <h3>{item.disease}</h3>

            <p><b>Confidence:</b> {item.confidence}%</p>

            {/* Severity */}
            <p>
              <b>Severity:</b>
              <span style={{
                marginLeft:"8px",
                color:
                  item.severity === "High" ? "#ef4444" :
                  item.severity === "Medium" ? "#facc15" :
                  "#22c55e"
              }}>
                {item.severity}
              </span>
            </p>

            {/* Date */}
            <p style={{fontSize:"12px", color:"#94a3b8"}}>
              {item.date}
            </p>

          </div>

        ))}

      </div>

    </div>
  )
}

export default History