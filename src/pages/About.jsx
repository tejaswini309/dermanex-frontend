function About() {

  return (

    <div style={{
      padding: "80px 10%",
      background: "#f8fafc",
      minHeight: "100vh",
      fontFamily: "Arial"
    }}>

      {/* Page Title */}

      <h1 style={{
        fontSize: "40px",
        marginBottom: "20px",
        color: "#1e293b"
      }}>
        About DermaNex
      </h1>

      <p style={{
        fontSize: "18px",
        color: "#475569",
        maxWidth: "900px",
        lineHeight: "1.6"
      }}>
        DermaNex is an AI-powered platform designed to assist users in identifying potential skin diseases
        through image analysis. By leveraging advanced deep learning models trained on dermatology datasets,
        DermaNex provides quick insights into possible skin conditions and encourages users to seek medical advice when necessary.
      </p>


      {/* Mission Section */}

      <div style={{marginTop:"50px"}}>

        <h2 style={{color:"#2563eb"}}>Our Mission</h2>

        <p style={{color:"#475569",maxWidth:"800px"}}>
          Our mission is to make early skin disease detection accessible to everyone using artificial intelligence.
          Early diagnosis can significantly improve treatment outcomes and help individuals take better care of their skin health.
        </p>

      </div>


      {/* Feature Cards */}

      <div style={{
        display:"grid",
        gridTemplateColumns:"repeat(3,1fr)",
        gap:"30px",
        marginTop:"50px"
      }}>

        {/* AI Technology */}

        <div style={{
          background:"#ffffff",
          padding:"30px",
          borderRadius:"12px",
          boxShadow:"0 5px 15px rgba(0,0,0,0.05)"
        }}>

          <h3 style={{color:"#2563eb"}}>AI Technology</h3>

          <p style={{marginTop:"10px",color:"#475569"}}>
            DermaNex uses deep learning convolutional neural networks trained on dermatology image datasets
            such as HAM10000 to detect patterns and classify skin diseases.
          </p>

        </div>


        {/* Fast Results */}

        <div style={{
          background:"#ffffff",
          padding:"30px",
          borderRadius:"12px",
          boxShadow:"0 5px 15px rgba(0,0,0,0.05)"
        }}>

          <h3 style={{color:"#2563eb"}}>Fast Results</h3>

          <p style={{marginTop:"10px",color:"#475569"}}>
            Upload a skin image and receive AI-based analysis within seconds,
            including predicted disease type and confidence score.
          </p>

        </div>


        {/* Secure & Private */}

        <div style={{
          background:"#ffffff",
          padding:"30px",
          borderRadius:"12px",
          boxShadow:"0 5px 15px rgba(0,0,0,0.05)"
        }}>

          <h3 style={{color:"#2563eb"}}>Secure & Private</h3>

          <p style={{marginTop:"10px",color:"#475569"}}>
            We prioritize user privacy. Images are processed securely and are not stored permanently without user consent.
          </p>

        </div>

      </div>


      {/* Disclaimer */}

      <div style={{marginTop:"60px"}}>

        <h2 style={{color:"#1e293b"}}>Medical Disclaimer</h2>

        <p style={{color:"#64748b",maxWidth:"900px"}}>
          DermaNex provides AI-based predictions for informational purposes only.
          It is not a substitute for professional medical diagnosis or treatment.
          Always consult a qualified dermatologist for accurate medical advice.
        </p>

      </div>


      {/* Contact Section */}

      <div style={{marginTop:"40px"}}>

        <h2 style={{color:"#1e293b"}}>Contact</h2>

        <p style={{color:"#64748b"}}>
          Email: support@dermanex.ai
        </p>

        <p style={{color:"#64748b"}}>
          Phone: +91-XXXXXXXXXX
        </p>

      </div>

    </div>

  )

}

export default About