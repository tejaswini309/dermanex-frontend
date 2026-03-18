import { useState } from "react"
import { jsPDF } from "jspdf"

function Analyze(){

const [image,setImage] = useState(null)
const [result,setResult] = useState(null)

const handleImage = (e)=>{
const file = e.target.files[0]

if(file){
setImage(URL.createObjectURL(file))
setResult(null)
}
}

const analyzeImage = () => {

const confidence = 84

let severity = ""

if(confidence < 40) severity = "Low"
else if(confidence < 70) severity = "Medium"
else severity = "High"

setResult({
disease:"Melanoma",
confidence,
advice:"Consult a dermatologist for further examination.",
severity
})

}

const downloadReport = () => {

if(!result){
alert("No result available")
return
}

const doc = new jsPDF()

doc.text("DermaNex Report",20,20)
doc.text(`Disease: ${result.disease}`,20,40)
doc.text(`Confidence: ${result.confidence}%`,20,50)
doc.text(`Severity: ${result.severity}`,20,60)
doc.text(`Advice: ${result.advice}`,20,80)

doc.save("report.pdf")

}

return(

<div style={{padding:"20px"}}>

<h2>Analyze</h2>

<input type="file" onChange={handleImage} />

<br/><br/>

<button onClick={analyzeImage}>
Analyze Image
</button>

<br/><br/>

{image && <img src={image} width="200" />}

{result && (

<div style={{marginTop:"20px",border:"1px solid black",padding:"10px"}}>

<p>Disease: {result.disease}</p>
<p>Confidence: {result.confidence}%</p>
<p>Severity: {result.severity}</p>
<p>Advice: {result.advice}</p>

<button onClick={downloadReport}>
Download Report
</button>

</div>

)}

</div>

)

}

export default Analyze 