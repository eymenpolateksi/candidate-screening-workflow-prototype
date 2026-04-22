import React from "react";

export default function CandidateDecisionTool() {
  const [experience, setExperience] = React.useState(2);
  const [testScore, setTestScore] = React.useState(65);
  const [sql, setSql] = React.useState(true);
  const [python, setPython] = React.useState(false);
  const [communication, setCommunication] = React.useState(true);

  const skillsCount = [sql, python, communication].filter(Boolean).length;

  let experienceScore = 0;
  let testScoreContribution = testScore * 0.4;
  let skillsScore = skillsCount * 10;

  //Experience Score
  if (experience >=3){
    experienceScore = 40;
  } else if (experience >= 1){
    experienceScore = 20;
  }
  let score = experienceScore + testScoreContribution + skillsScore;
  

  let decision = "Review";
  let reason = "The profile shows moderate potential and should be reviewed manually.";

  if (score >=75){
    decision = "Accept";
    reason = "The candidate achieved a strong overall score across experience, test performance, and skills.";
  
  } else if (score <45){
    decision ="Reject";
    reason ="he overall candidate score is currently below the minimum threshold.";
  }
  
  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Candidate Screening Tool</h1>

      <div>
        <p>Experience: {experience}</p>
        <input
          type="range"
          min="0"
          max="10"
          value={experience}
          onChange={(e) => setExperience(Number(e.target.value))}
        />
      </div>

      <div>
        <p>Score: {testScore}</p>
        <input
          type="range"
          min="0"
          max="100"
          value={testScore}
          onChange={(e) => setTestScore(Number(e.target.value))}
        />
      </div>

      <div>
        <label>
          <input
            type="checkbox"
            checked={sql}
            onChange={() => setSql(!sql)}
          />
          SQL
        </label>

        <label style={{ marginLeft: "12px" }}>
          <input
            type="checkbox"
            checked={python}
            onChange={() => setPython(!python)}
          />
          Python
        </label>

        <label style={{ marginLeft: "12px" }}>
          <input
            type="checkbox"
            checked={communication}
            onChange={() => setCommunication(!communication)}
          />
          Communication
        </label>
      </div>

      <h2>Decision: {decision}</h2>
      <p>{reason}</p>
      <p><strong>Total score:</strong> {score}</p>
      <div
        style={{
          width: "300px",
          height: "16px",
          backgroundColor: "#e5e7eb",
          borderRadius: "999px",
          overflow: "hidden",
          marginTop: "8px",
          marginBottom: "16px",
  }}
>
      <div
        style={{
          width: `${score}%`,
          height: "100%",
          backgroundColor:
            score >= 75 ? "green" : score < 45 ? "red" : "orange",
        }}
      />
    </div>
      <p><strong>Breakdown:</strong></p>
      <p>Experience: {experienceScore}</p>
      <p>Test: {testScoreContribution}</p>
      <p>Skills: {skillsScore}</p>
      <p>Matched skills: {skillsCount}</p>
    </div>
  );
}