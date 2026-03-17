function RiskMeter({score}){

 let percentage = Math.min(score, 100);
 let color = "#10b981";
 
 if(score > 60) color = "#ef4444";
 else if(score > 25) color = "#f59e0b";

 const radius = 45;
 const circumference = 2 * Math.PI * radius;
 const strokeDashoffset = circumference - (percentage / 100) * circumference;

 return(

  <div style={{display:"flex", flexDirection:"column", alignItems:"center", gap:"16px"}}>

    <h4 style={{fontSize:"16px", fontWeight:"700", color:"#0f172a", margin:"0 0 12px 0"}}>
      Risk Score Meter
    </h4>

    <div style={{position:"relative", width:"160px", height:"160px"}}>
      
      <svg width="160" height="160" style={{transform:"rotate(-90deg)"}}>
        {/* Background Circle */}
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="8"
        />
        
        {/* Progress Circle */}
        <circle
          cx="80"
          cy="80"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{
            transition: "stroke-dashoffset 0.5s ease, stroke 0.3s ease"
          }}
        />
      </svg>

      {/* Center Text */}
      <div style={{
        position:"absolute",
        top:"50%",
        left:"50%",
        transform:"translate(-50%, -50%)",
        textAlign:"center"
      }}>
        <div style={{fontSize:"36px", fontWeight:"800", color:"#0f172a"}}>
          {Math.round(percentage)}
        </div>
        <div style={{fontSize:"12px", color:"#64748b", fontWeight:"600"}}>
          out of 100
        </div>
      </div>

    </div>

    <div style={{
      background:"#f8fafc",
      border:"1px solid #e2e8f0",
      borderRadius:"8px",
      padding:"12px 16px",
      textAlign:"center",
      fontSize:"13px",
      color:"#475569",
      fontWeight:"600",
      minWidth:"140px"
    }}>
      <span style={{color: color, fontWeight:"700"}}>
        {score > 60 ? "High Risk" : score > 25 ? "Medium Risk" : "Low Risk"}
      </span>
    </div>

  </div>

 );

}

export default RiskMeter;