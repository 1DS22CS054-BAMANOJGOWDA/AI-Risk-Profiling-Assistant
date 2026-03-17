const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function generateAIRecommendation(profile, similarProfiles, riskScore, riskLevel){

 try{

  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash"
  });

  const prompt = `
You are a professional insurance underwriting analyst.

STRICT RULES:
- Use ONLY given data
- Do NOT assume anything
- Do NOT repeat generic statements
- Make response DIFFERENT for each client

CLIENT DATA:
Age: ${profile.age}
BMI: ${profile.bmi}
Smoking: ${profile.smoker ? "Yes" : "No"}
Blood Pressure: ${profile.bloodPressure}
Cholesterol: ${profile.cholesterol}
Activity: ${profile.physicalActivity}
Income: ${profile.income}

SYSTEM RESULT:
Risk Score: ${riskScore}
Risk Level: ${riskLevel}

TASK:
Generate a detailed underwriting report.

FORMAT:

Client Health Summary:
(Explain based on real values like BMI, smoking, BP)

Risk Interpretation:
(Explain WHY this risk level based on actual numbers)

Key Risk Indicators:
(ONLY include real factors like smoking, high BMI etc)

Underwriting Decision:
(Explain premium decision based on risk level)

Premium Justification:
(Explain WHY premium is high/low)

Risk Reduction Suggestions:
(Give SPECIFIC improvements like reduce BMI, stop smoking)

IMPORTANT:
- If smoker = No → DO NOT mention smoking risk
- If BMI normal → DO NOT say high BMI
- Use real data in explanation
`;

  const result = await model.generateContent(prompt);
  const response = await result.response;

  return response.text();

 }catch(error){

  console.log("LLM Error:", error);

  /* 🔥 SMART FALLBACK (VERY IMPORTANT) */

  let summary = "";
  let riskReason = "";
  let suggestions = [];

  if(profile.bmi > 30){
    riskReason += "High BMI contributes to increased health risk. ";
    suggestions.push("Reduce BMI through diet and exercise");
  }

  if(profile.smoker){
    riskReason += "Smoking significantly increases insurance risk. ";
    suggestions.push("Quit smoking to reduce long-term risk");
  }

  if(profile.bloodPressure > 140){
    riskReason += "Elevated blood pressure increases cardiovascular risk. ";
    suggestions.push("Control blood pressure with lifestyle changes");
  }

  if(profile.cholesterol > 240){
    riskReason += "High cholesterol impacts heart health. ";
    suggestions.push("Reduce cholesterol with proper diet");
  }

  if(!riskReason){
    riskReason = "Client shows stable health indicators with minimal risk factors.";
  }

  summary = `Client health profile shows BMI ${profile.bmi}, blood pressure ${profile.bloodPressure}, and cholesterol ${profile.cholesterol}.`;

  return `
Client Health Summary
${summary}

Risk Interpretation
${riskReason}

Key Risk Indicators
• BMI: ${profile.bmi}
• Blood Pressure: ${profile.bloodPressure}
• Cholesterol: ${profile.cholesterol}

Underwriting Decision
Client falls under ${riskLevel} risk category.

Premium Justification
Premium is adjusted based on risk level and health factors.

Risk Reduction Suggestions
${suggestions.length ? suggestions.map(s => "• " + s).join("\n") : "• Maintain healthy lifestyle"}
`;
 }

}

module.exports = {
 generateAIRecommendation
};