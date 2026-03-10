import { useState } from "react";

export default function NaivePatternVisualizer() {

  const [text, setText] = useState("AAAABAAAAB");
  const [pattern, setPattern] = useState("AAAAB");

  const [steps, setSteps] = useState([]);
  const [stepIndex, setStepIndex] = useState(-1);

  function generateSteps() {

    let s = [];

    let pos = 0;

    while (pos <= text.length - pattern.length) {

      let j = 0;

      while (j < pattern.length) {

        let match = text[pos + j] === pattern[j];

        s.push({
          pos,
          j,
          match,
          message: match
            ? "Match " + pattern[j]
            : "Mismatch " + text[pos + j] + " vs " + pattern[j]
        });

        if (!match) break;

        j++;

      }

      if (j === pattern.length) {

        s.push({
          pos,
          found: true,
          message: "Pattern found at index " + pos
        });

      }

      pos++;

    }

    setSteps(s);
    setStepIndex(0);

  }

  function next() {

    if (stepIndex < steps.length - 1) {

      setStepIndex(stepIndex + 1);

    }

  }

  function prev() {

    if (stepIndex > 0) {

      setStepIndex(stepIndex - 1);

    }

  }

  const step = steps[stepIndex] || {};

  return (

    <div style={styles.page}>

      <div style={styles.card}>

        <h2 style={styles.title}>
          Naive Pattern Matching Visualizer
        </h2>

        <div style={styles.inputRow}>

          <input
            value={text}
            onChange={e => setText(e.target.value.toUpperCase())}
            style={styles.input}
          />

          <input
            value={pattern}
            onChange={e => setPattern(e.target.value.toUpperCase())}
            style={styles.input}
          />

        </div>

        <div style={styles.buttonRow}>

          <button style={styles.startBtn} onClick={generateSteps}>
            Start
          </button>

          <button style={styles.navBtn} onClick={prev}>
            Prev
          </button>

          <button style={styles.navBtn} onClick={next}>
            Next
          </button>

        </div>

        {/* TEXT */}

        <div style={styles.label}>Text</div>

        <div style={styles.row}>

          {text.split("").map((c, i) => {

            let color = "#334155";

            if (i === step.pos + step.j) {

              color = step.match ? "#22c55e" : "#ef4444";

            }

            return (

              <div style={{ ...styles.box, background: color }}>
                {c}
              </div>

            );

          })}

        </div>

        {/* PATTERN */}

        <div style={styles.label}>Pattern</div>

        <div style={{ ...styles.row, marginLeft: (step.pos || 0) * 55 }}>

          {pattern.split("").map((c, i) => {

            let color = "#1e40af";

            if (i === step.j) {

              color = step.match ? "#22c55e" : "#ef4444";

            }

            return (

              <div style={{ ...styles.box, background: color }}>
                {c}
              </div>

            );

          })}

        </div>

        <div style={styles.message}>

          {step.message || "Press Start"}

        </div>

      </div>

    </div>

  )

}

const styles = {

  page: {
    background: "linear-gradient(135deg,#0f172a,#1e293b)",
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "Segoe UI"
  },

  card: {
    background: "#1e293b",
    padding: "40px",
    borderRadius: "12px",
    width: "900px",
    boxShadow: "0px 10px 30px rgba(0,0,0,0.6)",
    color: "white"
  },

  title: {
    textAlign: "center",
    marginBottom: "30px"
  },

  inputRow: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    marginBottom: "20px"
  },

  input: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "none",
    width: "200px"
  },

  buttonRow: {
    textAlign: "center",
    marginBottom: "30px"
  },

  startBtn: {
    padding: "10px 20px",
    background: "#22c55e",
    border: "none",
    borderRadius: "6px",
    marginRight: "10px",
    cursor: "pointer"
  },

  navBtn: {
    padding: "10px 20px",
    background: "#3b82f6",
    border: "none",
    borderRadius: "6px",
    marginRight: "10px",
    cursor: "pointer"
  },

  label: {
    marginTop: "10px",
    marginBottom: "10px",
    fontSize: "18px"
  },

  row: {
    display: "flex",
    marginBottom: "20px"
  },

  box: {
    width: "50px",
    height: "50px",
    border: "2px solid #94a3b8",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginRight: "5px",
    fontSize: "22px",
    borderRadius: "6px",
    background: "#334155",
    color: "white"
  },

  message: {
    marginTop: "20px",
    padding: "15px",
    background: "#0f172a",
    borderRadius: "8px",
    textAlign: "center",
    fontSize: "18px",
    border: "1px solid #334155"
  }

};