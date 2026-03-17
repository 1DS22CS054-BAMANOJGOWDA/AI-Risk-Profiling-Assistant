function RiskExplanation({profile}){

 const reasons = [];

 if(profile.age > 50){
  reasons.push("Age above 50 increases health risk");
 }

 if(profile.bmi > 30){
  reasons.push("BMI indicates obesity risk");
 }

 if(profile.smoker){
  reasons.push("Smoking increases cardiovascular risk");
 }

 if(profile.bloodPressure > 140){
  reasons.push("High blood pressure detected");
 }

 if(profile.cholesterol > 240){
  reasons.push("High cholesterol level detected");
 }

 if(profile.diabetes){
  reasons.push("Diabetes increases long-term medical risk");
 }

 if(profile.physicalActivity === "low"){
  reasons.push("Low physical activity increases lifestyle risk");
 }

 return(

  <div style={{marginTop:"20px"}}>

   <h4>AI Risk Explanation</h4>

   <ul>

    {reasons.map((reason,index)=>(
      <li key={index}>{reason}</li>
    ))}

   </ul>

  </div>

 );

}

export default RiskExplanation;