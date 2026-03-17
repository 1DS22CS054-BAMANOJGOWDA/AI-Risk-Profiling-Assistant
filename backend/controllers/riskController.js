const db = require("../config/db");

const { generateEmbedding } = require("../services/embeddingService");
const { searchSimilar, storeVector } = require("../services/vectorService");
const { generateAIRecommendation } = require("../services/llmService");


/* ---------------- RISK BREAKDOWN ---------------- */

function getRiskBreakdown(profile){

 return {

  ageRisk: profile.age > 50 ? 15 : 5,

  bmiRisk: profile.bmi > 30 ? 20 : 5,

  smokingRisk: profile.smoker ? 25 : 0,

  bloodPressureRisk: profile.bloodPressure > 140 ? 10 : 5,

  cholesterolRisk: profile.cholesterol > 240 ? 10 : 5,

  activityRisk: profile.physicalActivity === "low" ? 10 : 0

 };

}


/* ---------------- RISK SCORE ---------------- */

function calculateRiskScore(profile){

 let score = 0;

 score += profile.age > 50 ? 15 : 5;

 score += profile.bmi > 30 ? 20 : 5;

 score += profile.smoker ? 25 : 0;

 score += profile.bloodPressure > 140 ? 10 : 5;

 score += profile.cholesterol > 240 ? 10 : 5;

 score += profile.physicalActivity === "low" ? 10 : 0;

 return Math.min(score,100);

}


/* ---------------- RISK LEVEL ---------------- */

function getRiskLevel(score){

 if(score <= 25) return "Low";
 if(score <= 60) return "Medium";

 return "High";

}


/* ---------------- PREMIUM ---------------- */

function calculatePremium(riskLevel,income){

 let basePremium = 100;

 let riskAdjustment = 0;

 if(riskLevel === "Medium") riskAdjustment = 0.1;
 if(riskLevel === "High") riskAdjustment = 0.25;

 let premium = basePremium + basePremium * riskAdjustment;

 let incomeAdjustment = 0;

 if(income < 30000) incomeAdjustment = -0.2;
 if(income > 70000) incomeAdjustment = 0.1;

 premium = premium + premium * incomeAdjustment;

 return {
  basePremium,
  riskAdjustment: `${riskAdjustment*100}%`,
  incomeAdjustment: `${incomeAdjustment*100}%`,
  finalPremium: Math.round(premium)
 };

}


/* ---------------- ANALYZE ---------------- */

exports.analyzeRisk = async (req,res)=>{

 try{

  const {
   client_name,
   age,
   gender,
   bmi,
   bloodPressure,
   cholesterol,
   physicalActivity,
   smokingStatus,
   healthCondition,
   income
  } = req.body;


  const profile = {

   client_name,
   age:Number(age),
   gender,
   bmi:Number(bmi),
   smoker: smokingStatus === "current-smoker",
   bloodPressure:Number(bloodPressure),
   cholesterol:Number(cholesterol),
   physicalActivity,
   diabetes: healthCondition === "diabetes",
   income:Number(income)

  };


  /* BREAKDOWN */

  const riskBreakdown = getRiskBreakdown(profile);


  /* SCORE */

  const riskScore = calculateRiskScore(profile);

  const riskLevel = getRiskLevel(riskScore);


  /* VECTOR */

  const vector = generateEmbedding(profile);

  const similarProfiles = searchSimilar(vector,3);

  storeVector(vector,{...profile,riskScore,riskLevel});


  /* AI */

  const recommendations = await generateAIRecommendation(
   profile,
   similarProfiles,
   riskScore,
   riskLevel
  );


  /* PREMIUM */

  const premium = calculatePremium(riskLevel,profile.income);


  /* SAVE */

  const query = `
  INSERT INTO risk_profiles
  (client_name,age,gender,bmi,smoker,blood_pressure,cholesterol,physical_activity,income_per_year,risk_score,risk_level)
  VALUES (?,?,?,?,?,?,?,?,?,?,?)
  `;

  db.query(query,[
   profile.client_name,
   profile.age,
   profile.gender,
   profile.bmi,
   profile.smoker,
   profile.bloodPressure,
   profile.cholesterol,
   profile.physicalActivity,
   profile.income,
   riskScore,
   riskLevel
  ]);


  /* RESPONSE */

  res.json({

   clientName: profile.client_name,
   riskScore,
   riskLevel,
   premium,
   recommendations,
   similarProfiles,
   riskBreakdown   // ✅ NEW

  });


 }catch(error){

  console.error(error);

  res.status(500).json({
   error:"Risk analysis failed"
  });

 }

};


/* ---------------- HISTORY ---------------- */

exports.getRiskHistory = (req,res)=>{

 db.query(
  "SELECT * FROM risk_profiles ORDER BY created_at DESC",
  (err,results)=>{

   if(err){
    return res.status(500).json({error:"DB error"});
   }

   res.json(results);

  }
 );

};


/* ---------------- CHAT ---------------- */

exports.chatWithRiskAI = async (req,res)=>{

 try{

  const { message, clientProfile } = req.body;

  const reply = `
Client Age: ${clientProfile.age}
BMI: ${clientProfile.bmi}
Smoking: ${clientProfile.smokingStatus}

Answer:
Risk depends on health, lifestyle and medical indicators.
`;

  res.json({ reply });

 }catch(error){

  res.status(500).json({error:"Chat failed"});

 }

};