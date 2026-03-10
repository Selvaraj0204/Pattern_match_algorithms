import { useState } from "react";

export default function NaivePatternVisualizer() {

  const [text, setText] = useState("AAAABAAAAB");
  const [pattern, setPattern] = useState("AAAAB");

  const [steps, setSteps] = useState([]);
  const [stepIndex, setStepIndex] = useState(-1);

  const [showPopup, setShowPopup] = useState(false);
  const [foundIndex, setFoundIndex] = useState(null);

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

      const nextStep = steps[stepIndex + 1];

      if (nextStep.found) {
        setFoundIndex(nextStep.pos);
        setShowPopup(true);
      }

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

        {/* STEP MESSAGE */}

        <div style={styles.message}>
          {step.message || "Press Start"}
        </div>

        {/* TEXT */}

        <div style={styles.label}>Text</div>

        <div style={styles.row}>

          {text.split("").map((c, i) => {

            let color = "#334155";

            // highlight window
            if (i >= step.pos && i < step.pos + pattern.length) {
              color = "#1e40af";
            }

            // comparison highlight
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

            let color = "#2563eb";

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

      </div>

      {/* POPUP */}

      {showPopup && (

        <div style={styles.overlay}>

          <div style={styles.popup}>

            <h2>Pattern Found 🎉</h2>

            <p>
              Pattern found at index <b>{foundIndex}</b>
            </p>

            <button
              style={styles.popupBtn}
              onClick={() => setShowPopup(false)}
            >
              Continue
            </button>

          </div>

        </div>

      )}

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
    marginBottom: "15px"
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
    marginTop: "15px",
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
    padding: "12px",
    background: "#020617",
    borderRadius: "8px",
    textAlign: "center",
    fontSize: "18px",
    marginBottom: "20px"
  },

  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0,0,0,0.7)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  popup: {
    background: "#1e293b",
    padding: "30px",
    borderRadius: "12px",
    textAlign: "center",
    width: "300px",
    color: "white"
  },

  popupBtn: {
    marginTop: "15px",
    padding: "10px 20px",
    background: "#22c55e",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }

};