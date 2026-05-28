import React from "react";

export default function CandidateDecisionTool() {
  const [experience, setExperience] = React.useState(2);
  const [testScore, setTestScore] = React.useState(65);
  const [sql, setSql] = React.useState(true);
  const [python, setPython] = React.useState(false);
  const [communication, setCommunication] = React.useState(true);
  const [notes, setNotes] = React.useState("");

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

  let aiConfidence = Math.min(95, Math.round(score));
  

  let decision = "Review";
  let reason = "The profile shows moderate potential and should be reviewed manually.";

  if (score >=75){
    decision = "Accept";
    reason = "The candidate achieved a strong overall score across experience, test performance, and skills.";
  
  } else if (score <45){
    decision ="Reject";
    reason ="The overall candidate score is currently below the minimum threshold.";
  }

  let workflowStage = "Screening";

  if (score >= 75) {
    workflowStage = "Interview";
  } else if (score < 45) {
    workflowStage = "Rejected";
  }

  let aiSummary =
    "Candidate shows promising analytical and communication skills.";

  if (score >= 75) {
    aiSummary =
      "Strong profile detected. Recommended to proceed to interview stage.";
  } else if (score < 45) {
    aiSummary =
      "Profile currently does not meet the minimum evaluation threshold.";
  }

  let riskLevel = "Medium Risk";

  if (score >= 75) {
    riskLevel = "Low Risk";
  } else if (score < 45) {
    riskLevel = "High Risk";
  }
  
  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Candidate Screening Tool</h1>
      <div
        style={{
          display: "flex",
          gap: "16px",
          marginTop: "20px",
          marginBottom: "24px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            padding: "16px",
            border: "1px solid #ddd",
            borderRadius: "12px",
            minWidth: "140px",
          }}
        >
          <h4>Total Score</h4>
          <p>{score}</p>
        </div>

        <div
          style={{
            padding: "16px",
            border: "1px solid #ddd",
            borderRadius: "12px",
            minWidth: "140px",
          }}
        >
          <h4>AI Confidence</h4>
          <p>{aiConfidence}%</p>
        </div>

        <div
          style={{
            padding: "16px",
            border: "1px solid #ddd",
            borderRadius: "12px",
            minWidth: "140px",
          }}
        >
          <h4>Matched Skills</h4>
          <p>{skillsCount}</p>
        </div>

        <div
          style={{
            padding: "16px",
            border: "1px solid #ddd",
            borderRadius: "12px",
            minWidth: "140px",
          }}
        >
          <h4>Workflow Stage</h4>
          <p>{workflowStage}</p>
        </div>

        <div
          style={{
            padding: "16px",
            border: "1px solid #ddd",
            borderRadius: "12px",
            minWidth: "140px",
          }}
        >
          <h4>Decision</h4>
          <p>{decision}</p>
        </div>
        <div
        style={{
          padding: "16px",
          border: "1px solid #ddd",
          borderRadius: "12px",
          minWidth: "140px",
        }}
      >
        <h4>Risk Level</h4>
        <p>{riskLevel}</p>
      </div>
      </div>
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

      <div style={{ marginBottom: "16px" }}>
        <p>Candidate Name</p>
        <input
          type="text"
          placeholder="Enter candidate name"
          style={{
            padding: "8px",
            width: "250px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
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
      <div style={{ marginTop: "20px" }}>
        <p>Recruiter Notes</p>

        <textarea
          rows="4"
          cols="50"
          placeholder="Add recruiter observations..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            width: "100%",
            maxWidth: "500px",
          }}
        />
    </div>

      <button
        onClick={() => alert("Candidate report exported successfully.")}
        style={{
          padding: "10px 16px",
          backgroundColor: "#111827",
          color: "white",
          border: "none",
          borderRadius: "8px",
          marginBottom: "20px",
          cursor: "pointer",
        }}
      >
        Export Candidate Report
    </button>

      <h2>Decision: {decision}</h2>
      <p>{reason}</p>
      <h3>AI Summary</h3>
      <p>{aiSummary}</p>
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
      <h3>Acceptance Criteria</h3>

      <ul>
        <li>Minimum score above 45</li>
        <li>At least one matching technical skill</li>
        <li>Communication capability preferred</li>
        <li>Strong candidates proceed to interview stage</li>
      </ul>
      <p><strong>Breakdown:</strong></p>
      <p>Experience: {experienceScore}</p>
      <p>Test: {testScoreContribution}</p>
      <p>Skills: {skillsScore}</p>
      <p>Matched skills: {skillsCount}</p>

      <p style={{ marginTop: "32px", color: "gray", fontSize: "14px" }}>
        Built as a prototype to simulate AI-assisted candidate screening and workflow automation processes.
      </p>
    </div>
    
  );
}