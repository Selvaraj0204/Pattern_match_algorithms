import { useState } from "react";

export default function KMPPage() {

    const [text, setText] = useState("ABABDABACDABABCABAB");
    const [pattern, setPattern] = useState("ABABCABAB");

    const [steps, setSteps] = useState([]);
    const [stepIndex, setStepIndex] = useState(-1);

    const cellSize = 48;

    /* Build LPS */

    function buildLPS(p) {

        let lps = new Array(p.length).fill(0);

        let len = 0;
        let i = 1;

        while (i < p.length) {

            if (p[i] === p[len]) {
                len++;
                lps[i] = len;
                i++;
            } else {

                if (len !== 0) {
                    len = lps[len - 1];
                } else {
                    lps[i] = 0;
                    i++;
                }

            }

        }

        return lps;

    }

    /* Generate Steps */

    function generateSteps() {

        let lps = buildLPS(pattern);
        let s = [];

        let i = 0;
        let j = 0;

        while (i < text.length) {

            let match = text[i] === pattern[j];

            s.push({
                type: "compare",
                i,
                j,
                match,
                lps
            });

            if (match) {

                i++;
                j++;

                if (j === pattern.length) {

                    s.push({
                        type: "found",
                        pos: i - j,
                        lps
                    });

                    j = lps[j - 1];

                }

            } else {

                if (j !== 0) {

                    s.push({
                        type: "jump",
                        i,
                        j,
                        source: j - 1,
                        newJ: lps[j - 1],
                        lps
                    });

                    j = lps[j - 1];

                } else {
                    i++;
                }

            }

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
    const patternStart = step.i !== undefined ? step.i - step.j : 0;

    function message() {

        if (step.type === "compare") {

            if (step.match) {
                return "Characters match → Move both pointers (i++, j++)";
            }

            return "Mismatch detected → Use LPS to shift pattern";

        }

        if (step.type === "jump") {
            return `Pattern jump using LPS → j becomes ${step.newJ}`;
        }

        if (step.type === "found") {
            return `Pattern found at index ${step.pos}`;
        }

        return "Click START to begin";

    }

    return (

        <div style={styles.page}>

            <div style={styles.container}>

                <h2 style={styles.title}>KMP Pattern Matching Visualizer</h2>

                {/* INPUTS */}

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

                {/* BUTTONS */}

                <div style={styles.buttonRow}>

                    <button style={styles.startBtn} onClick={generateSteps}>Start</button>
                    <button style={styles.prevBtn} onClick={prev}>Prev</button>
                    <button style={styles.nextBtn} onClick={next}>Next</button>

                    <div style={styles.step}>
                        Step {stepIndex + 1}/{steps.length}
                    </div>

                </div>

                {/* STEP INFO */}

                <div style={styles.infoBox}>
                    {message()}
                </div>

                {/* TEXT */}

                <div style={styles.sectionTitle}>TEXT</div>

                <div style={{
                    ...styles.grid,
                    gridTemplateColumns: `repeat(${text.length},${cellSize}px)`
                }}>

                    {text.split("").map((c, i) => {

                        let color = "#334155";

                        if (step.i === i) {
                            color = "#3b82f6";
                        }

                        return (
                            <div style={{ ...styles.cell, background: color }}>
                                {c}
                            </div>
                        )

                    })}

                </div>

                {/* i pointer */}

                <div style={{
                    ...styles.grid,
                    gridTemplateColumns: `repeat(${text.length},${cellSize}px)`
                }}>

                    {text.split("").map((_, i) => (
                        <div style={styles.pointer}>
                            {step.i === i ? "↑ i" : ""}
                        </div>
                    ))}

                </div>

                {/* PATTERN */}

                <div style={styles.sectionTitle}>PATTERN</div>

                <div style={{
                    ...styles.grid,
                    gridTemplateColumns: `repeat(${text.length},${cellSize}px)`
                }}>

                    {pattern.split("").map((c, i) => {

                        let color = "#8b5cf6";

                        if (step.j === i) {

                            if (step.match) {
                                color = "#22c55e";
                            } else {
                                color = "#ef4444";
                            }

                        }

                        return (

                            <div
                                style={{
                                    ...styles.cell,
                                    background: color,
                                    gridColumnStart: patternStart + i + 1
                                }}
                            >
                                {c}
                            </div>

                        )

                    })}

                </div>

                {/* j pointer */}

                <div style={{
                    ...styles.grid,
                    gridTemplateColumns: `repeat(${text.length},${cellSize}px)`
                }}>

                    {pattern.split("").map((_, i) => (

                        <div
                            style={{
                                ...styles.pointer,
                                gridColumnStart: patternStart + i + 1
                            }}
                        >
                            {step.j === i ? "↑ j" : ""}
                        </div>

                    ))}

                </div>

                {/* LPS */}

                <div style={styles.sectionTitle}>LPS ARRAY</div>

                <div style={{
                    ...styles.grid,
                    gridTemplateColumns: `repeat(${pattern.length},${cellSize}px)`
                }}>

                    {step.lps && step.lps.map((v, i) => {

                        let color = "#1e293b";

                        if (step.type === "jump" && step.source === i) {
                            color = "#f59e0b";
                        }

                        return (
                            <div style={{ ...styles.cell, background: color }}>
                                {v}
                            </div>
                        )

                    })}

                </div>

            </div>

        </div>

    )

}

/* STYLES */

const styles = {

    page: {
        background: "linear-gradient(135deg,#0f172a,#1e293b)",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Segoe UI"
    },

    container: {
        width: "1000px",
        background: "#1e293b",
        padding: "35px",
        borderRadius: "12px",
        color: "white",
        boxShadow: "0 12px 35px rgba(0,0,0,0.6)"
    },

    title: {
        textAlign: "center",
        marginBottom: "20px"
    },

    inputRow: {
        display: "flex",
        gap: "10px",
        justifyContent: "center"
    },

    input: {
        padding: "8px",
        borderRadius: "6px",
        border: "none",
        fontSize: "15px"
    },

    buttonRow: {
        display: "flex",
        justifyContent: "center",
        gap: "10px",
        marginTop: "12px",
        marginBottom: "12px",
        alignItems: "center"
    },

    startBtn: {
        background: "#22c55e",
        border: "none",
        padding: "8px 18px",
        borderRadius: "6px",
        color: "white",
        cursor: "pointer"
    },

    prevBtn: {
        background: "#64748b",
        border: "none",
        padding: "8px 18px",
        borderRadius: "6px",
        color: "white",
        cursor: "pointer"
    },

    nextBtn: {
        background: "#3b82f6",
        border: "none",
        padding: "8px 18px",
        borderRadius: "6px",
        color: "white",
        cursor: "pointer"
    },

    step: {
        marginLeft: "10px",
        color: "#cbd5f5"
    },

    infoBox: {
        background: "#020617",
        padding: "12px",
        borderRadius: "6px",
        marginBottom: "15px",
        textAlign: "center"
    },

    sectionTitle: {
        marginTop: "10px",
        marginBottom: "5px"
    },

    grid: {
        display: "grid",
        justifyContent: "center",
        marginBottom: "3px"
    },

    cell: {
        width: "48px",
        height: "48px",
        border: "2px solid #64748b",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "8px",
        fontWeight: "bold",
        boxShadow: "0 4px 8px rgba(0,0,0,0.3)"
    },

    pointer: {
        textAlign: "center",
        height: "18px",
        fontSize: "13px"
    }

};