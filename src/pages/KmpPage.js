import { useState } from "react";

export default function KMPPage() {

    const [text, setText] = useState("ABABDABACDABABCABAB");
    const [pattern, setPattern] = useState("ABABCABAB");

    const [steps, setSteps] = useState([]);
    const [stepIndex, setStepIndex] = useState(-1);

    const cellSize = window.innerWidth < 600 ? 34 : 48;

    /* BUILD LPS ARRAY */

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

    /* GENERATE STEPS */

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
                        i,
                        j,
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

                    s.push({
                        type: "shiftText",
                        i,
                        j,
                        lps
                    });

                    i++;
                }

            }

        }

        setSteps(s);
        setStepIndex(0);

    }

    function next() {
        if (stepIndex < steps.length - 1)
            setStepIndex(stepIndex + 1);
    }

    function prev() {
        if (stepIndex > 0)
            setStepIndex(stepIndex - 1);
    }

    const step = steps[stepIndex] || {};

    const patternStart =
        step.i !== undefined && step.j !== undefined
            ? step.i - step.j
            : 0;

    /* STEP MESSAGE */

    function message() {

        if (step.type === "compare") {

            if (step.match)
                return `MATCH → TEXT[${step.i}] == PATTERN[${step.j}]`;

            return `MISMATCH → TEXT[${step.i}] ≠ PATTERN[${step.j}]`;

        }

        if (step.type === "jump") {

            return `Use LPS

j = LPS[${step.source}] = ${step.newJ}

Pattern shifts`;

        }

        if (step.type === "shiftText") {

            return `Mismatch with j = 0

Move i forward`;

        }

        if (step.type === "found") {

            return `PATTERN FOUND at index ${step.pos}`;

        }

        return "Click START to begin";
    }

    return (

        <div style={styles.page}>

            <div style={styles.container}>

                {/* TITLE */}

                <h2 style={styles.title}>
                    KMP Pattern Matching Visualizer
                </h2>


                {/* CONTROL SECTION */}

                <div style={styles.controlSection}>

                    {/* LEFT SIDE */}

                    <div style={styles.leftControls}>

                        <div style={styles.fieldRow}>
                            <span style={styles.label}>Text</span>

                            <input
                                value={text}
                                onChange={e => setText(e.target.value.toUpperCase())}
                                style={styles.input}
                            />
                        </div>


                        <div style={styles.fieldRow}>
                            <span style={styles.label}>Pattern</span>

                            <input
                                value={pattern}
                                onChange={e => setPattern(e.target.value.toUpperCase())}
                                style={styles.input}
                            />
                        </div>

                        
                        <div style={styles.buttonRow}>
                            <button style={styles.startBtn} onClick={generateSteps}>START</button>
                            <button style={styles.prevBtn} onClick={prev}>PREV</button>
                            <button style={styles.nextBtn} onClick={next}>NEXT</button>
                        </div>

                    </div>



                    {/* RIGHT SIDE */}

                    <div style={styles.rightExplanation}>

                        <div style={styles.stepTitle}>
                            Step Explanation
                        </div>

                        <div>
                            {message()}
                        </div>

                        <div style={{ marginTop: "10px" }}>
                            Step {stepIndex + 1}/{steps.length}
                        </div>

                    </div>

                </div>



                {/* LPS ARRAY */}





                {/* TEXT */}

                <div style={styles.sectionTitle}>TEXT</div>

                <div style={{
                    ...styles.grid,
                    gridTemplateColumns: `repeat(${text.length},${cellSize}px)`
                }}>

                    {text.split("").map((c, i) => {

                        let color = "#334155";

                        if (step.i === i)
                            color = "#3b82f6";

                        return (
                            <div key={i} style={{ ...styles.cell, width: cellSize, background: color }}>
                                {c}
                            </div>
                        );

                    })}

                </div>



                {/* i pointer */}

                <div style={{
                    ...styles.grid,
                    gridTemplateColumns: `repeat(${text.length},${cellSize}px)`
                }}>

                    {text.split("").map((_, i) => (
                        <div key={i} style={styles.pointer}>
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

                            if (step.match) color = "#22c55e";
                            else color = "#ef4444";

                        }

                        return (
                            <div
                                key={i}
                                style={{
                                    ...styles.cell,
                                    width: cellSize,
                                    background: color,
                                    gridColumnStart: Math.max(1, patternStart + i + 1)
                                }}
                            >
                                {c}
                            </div>
                        );

                    })}

                </div>



                {/* j pointer */}

                <div style={{
                    ...styles.grid,
                    gridTemplateColumns: `repeat(${text.length},${cellSize}px)`
                }}>

                    {pattern.split("").map((_, i) => (
                        <div
                            key={i}
                            style={{
                                ...styles.pointer,
                                gridColumnStart: Math.max(1, patternStart + i + 1)
                            }}
                        >
                            {step.j === i ? "↑ j" : ""}
                        </div>
                    ))}

                </div>
                <div style={styles.sectionTitle}>LPS ARRAY</div>

                <div style={{
                    ...styles.grid,
                    gridTemplateColumns: `repeat(${pattern.length},${cellSize}px)`
                }}>

                    {step.lps && step.lps.map((v, i) => {

                        let color = "#1e293b";

                        if (step.type === "jump" && step.source === i)
                            color = "#f59e0b";

                        return (
                            <div key={i} style={{ ...styles.cell, width: cellSize, background: color }}>
                                {v}
                            </div>
                        );

                    })}

                </div>

            </div>

        </div>

    );
}


/* STYLES */

const styles = {

    page: {
        background: "linear-gradient(135deg,#0f172a,#1e293b)",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Segoe UI",
        padding: "10px"
    },

    container: {
        width: "100%",
        maxWidth: "1200px",
        background: "#1e293b",
        padding: "25px",
        borderRadius: "10px",
        color: "white",
        boxShadow: "0 10px 30px rgba(0,0,0,0.6)"
    },

    title: {
        textAlign: "center",
        marginBottom: "20px"
    },

    // controlSection: {
    //     display: "flex",
    //     justifyContent: "space-between",
    //     gap: "30px",
    //     marginBottom: "20px",
    //     marginLeft: "10px",
    //     flexWrap: "wrap",
    //     borderRadius: "10px",
    //     boxShadow: "0 10px 30px rgba(0,0,0,0.6)",
    //     background: "#1e293b",
    //     padding: "25px"
    // },
    controlSection: {
    display: "flex",
    justifyContent: "space-between",
    gap: "30px",
    marginBottom: "25px",
    marginLeft: "10px",
    flexWrap: "wrap",
    background: "#0f172a",
    padding: "22px 25px",
    borderRadius: "12px",
    border: "1px solid #334155"
},

    leftControls: {
        flex: "1",
        minWidth: "300px"
    },

    // rightExplanation: {
    //     flex: "1",
    //     minWidth: "250px",
    //     background: "#1e293b",
    //     padding: "25px",
    //     borderRadius: "10px",
    //     color: "white",
    //     boxShadow: "0 10px 30px rgba(0,0,0,0.6)"

    // },
    rightExplanation: {
    flex: "1",
    minWidth: "250px",
    background: "#020617",
    padding: "18px 20px",
    borderRadius: "10px",
    border: "1px solid #475569",
    color: "#e2e8f0",
    fontSize: "15px",
    lineHeight: "1.5"
},

    fieldRow: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
        marginBottom: "10px"
    },

    label: {
        width: "70px",
        fontWeight: "600"
    },

    input: {
        flex: "1",
        padding: "8px",
        borderRadius: "6px",
        border: "1px solid #475569",
        background: "#0f172a",
        color: "white"
    },

    buttonRow: {
        display: "flex",
        gap: "10px",
        marginTop: "15px",
        marginLeft: "140px"
    },

    startBtn: {
        background: "#22c55e",
        border: "none",
        padding: "8px 14px",
        borderRadius: "6px",
        color: "white",
        cursor: "pointer"
    },

    prevBtn: {
        background: "#64748b",
        border: "none",
        padding: "8px 14px",
        borderRadius: "6px",
        color: "white",
        cursor: "pointer"
    },

    nextBtn: {
        background: "#3b82f6",
        border: "none",
        padding: "8px 14px",
        borderRadius: "6px",
        color: "white",
        cursor: "pointer"
    },

    stepTitle: {
        fontWeight: "bold",
        marginBottom: "6px"
    },

    sectionTitle: {
        marginTop: "10px",
        marginBottom: "5px",
        fontWeight: "bold"
    },

    grid: {
        display: "grid",
        justifyContent: "center",
        overflowX: "auto",
        marginBottom: "6px"
    },

    cell: {
        height: "48px",
        border: "2px solid #64748b",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "6px",
        fontWeight: "bold"
    },

    pointer: {
        textAlign: "center",
        height: "18px",
        fontSize: "13px",
        color: "#e2e8f0"
    }

};
