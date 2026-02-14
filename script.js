function analyzeText() {
  const text = document.getElementById("textInput").value.toLowerCase();

  let score = 100;
  let risks = [];

  const emotionalWords = ["shocking", "unbelievable", "must see", "breaking"];
  const urgentWords = ["share now", "act fast", "before it's too late"];
  const sourceWords = ["according to", "reported by", "source"];

  emotionalWords.forEach(word => {
    if (text.includes(word)) {
      score -= 15;
      risks.push("Emotional language detected");
    }
  });

  urgentWords.forEach(word => {
    if (text.includes(word)) {
      score -= 15;
      risks.push("Urgency manipulation detected");
    }
  });

  let hasSource = sourceWords.some(word => text.includes(word));
  if (!hasSource) {
    score -= 20;
    risks.push("No credible source mentioned");
  }

  if (score < 0) score = 0;

  let category = score > 70 ? "Mostly Reliable" : score > 40 ? "Potentially Misleading" : "High Risk Content";

  document.getElementById("result").innerHTML = `
    <strong>Trust Score:</strong> ${score}/100 <br>
    <strong>Category:</strong> ${category} <br>
    <strong>Risk Factors:</strong>
    <ul>${risks.map(r => `<li>${r}</li>`).join("")}</ul>
  `;
}
