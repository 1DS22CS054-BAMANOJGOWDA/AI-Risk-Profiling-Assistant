function generateEmbedding(profile) {

  const vector = [

    Number(profile.age) / 100,
    Number(profile.bmi) / 50,
    profile.smoker ? 1 : 0,
    Number(profile.bloodPressure || 120) / 200,
    Number(profile.cholesterol || 200) / 300,
    profile.diabetes ? 1 : 0,
    profile.physicalActivity === "low" ? 1 : 0,
    profile.gender === "male" ? 1 : 0

  ];

  return vector;

}

module.exports = { generateEmbedding };