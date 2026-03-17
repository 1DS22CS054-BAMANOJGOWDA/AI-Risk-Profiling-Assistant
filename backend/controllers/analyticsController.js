const db = require("../config/db");

exports.getDashboardAnalytics = (req,res)=>{

 const query = `
 SELECT
 COUNT(*) AS totalProfiles,
 SUM(CASE WHEN risk_level='Low' THEN 1 ELSE 0 END) AS lowRiskCount,
 SUM(CASE WHEN risk_level='Medium' THEN 1 ELSE 0 END) AS mediumRiskCount,
 SUM(CASE WHEN risk_level='High' THEN 1 ELSE 0 END) AS highRiskCount
 FROM risk_profiles
 `;

 db.query(query,(err,result)=>{

  if(err){
   return res.status(500).json({error:"Database error"});
  }

  res.json(result[0]);

 });

};