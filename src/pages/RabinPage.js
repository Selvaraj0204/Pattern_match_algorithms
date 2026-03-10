import { useState } from "react";

export default function RabinKarpPage() {

    const [text, setText] = useState("AAAABAAAAB");
    const [pattern, setPattern] = useState("AAAAB");

    const [steps, setSteps] = useState([]);
    const [stepIndex, setStepIndex] = useState(-1);

    const [showComparePopup, setShowComparePopup] = useState(false);
    const [showFoundPopup, setShowFoundPopup] = useState(false);

    const cellWidth = 65;

    function hash(c) {
        return c.charCodeAt(0) - 64;
    }

    function calcHash(str) {
        let sum = 0;
        for (let c of str) sum += hash(c);
        return sum;
    }

    function generateSteps() {

        let s = [];
        let pHash = calcHash(pattern);

        for (let pos = 0; pos <= text.length - pattern.length; pos++) {

            let window = text.substring(pos, pos + pattern.length);
            let wHash = calcHash(window);

            let hashMatch = pHash === wHash;

            s.push({
                type: "hash",
                pos,
                pHash,
                wHash,
                hashMatch
            });

            if (hashMatch) {

                s.push({
                    type: "hashMatch",
                    pos,
                    pHash,
                    wHash
                });

                for (let j = 0; j < pattern.length; j++) {

                    let match = text[pos + j] === pattern[j];

                    s.push({
                        type: "compare",
                        pos,
                        j,
                        match
                    });

                    if (!match) break;

                }

                if (window === pattern) {

                    s.push({
                        type: "found",
                        pos
                    });

                }

            }

        }

        setSteps(s);
        setStepIndex(0);

    }

    function next() {

        if (stepIndex < steps.length - 1) {

            let nextStep = steps[stepIndex + 1];

            if (nextStep.type === "hashMatch") {
                setShowComparePopup(true);
            }

            if (nextStep.type === "found") {
                setShowFoundPopup(true);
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

    function instruction() {

        if (step.type === "hash") {

            if (step.hashMatch) {

                return `Pattern Hash = ${step.pHash}
Window Hash = ${step.wHash}

Hashes match.

Click NEXT to verify characters.`;

            }

            return `Pattern Hash = ${step.pHash}
Window Hash = ${step.wHash}

Hashes do not match.

Click NEXT to slide window.`;

        }

        if (step.type === "compare") {

            if (step.match) {

                return `Characters match.

Click NEXT to compare next character.`;

            }

            return `Character mismatch.

Click NEXT to slide window.`;

        }

        return "Click START to begin.";

    }

    return (

        <div style={styles.page}>

            <div style={styles.container}>

                <h2 style={styles.title}>Rabin-Karp Visualizer</h2>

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

                <div style={styles.buttons}>

                    <button style={styles.start} onClick={generateSteps}>
                        Start
                    </button>

                    <button style={styles.nav} onClick={prev}>
                        Prev
                    </button>

                    <button style={styles.nav} onClick={next}>
                        Next
                    </button>

                </div>

                {/* HASH PANEL */}

                <div style={styles.hashPanel}>

                    <div>Pattern Hash : {step.pHash}</div>
                    <div>Window Hash : {step.wHash}</div>

                </div>

                {/* VISUAL AREA */}

                <div style={styles.visualArea}>

                    <div>

                        {/* TEXT WITH WINDOW */}

                        <div style={styles.label}>TEXT (Window highlighted)</div>

                        <div style={styles.row}>

                            {text.split("").map((c, i) => {

                                let color = "#334155";

                                if (step.pos !== undefined) {

                                    if (i >= step.pos && i < step.pos + pattern.length) {

                                        color = "#2563eb"; // window highlight

                                    }

                                }

                                if (step.type === "compare" && i === step.pos + step.j) {

                                    color = step.match ? "#22c55e" : "#ef4444";

                                }

                                return (

                                    <div style={{ ...styles.box, background: color }}>

                                        <div>{c}</div>
                                        <div style={styles.hash}>{hash(c)}</div>

                                    </div>

                                );

                            })}

                        </div>

                        {/* PATTERN */}

                        <div style={styles.label}>PATTERN</div>

                        <div style={{ ...styles.row, marginLeft: (step.pos || 0) * cellWidth }}>

                            {pattern.split("").map((c, i) => {

                                let color = "#7c3aed";

                                if (step.type === "compare" && i === step.j) {

                                    color = step.match ? "#22c55e" : "#ef4444";

                                }

                                return (

                                    <div style={{ ...styles.box, background: color }}>

                                        <div>{c}</div>
                                        <div style={styles.hash}>{hash(c)}</div>

                                    </div>

                                );

                            })}

                        </div>

                    </div>

                    {/* INSTRUCTION PANEL */}

                    <div style={styles.sidePanel}>

                        <h4>Step Explanation</h4>

                        <pre style={styles.text}>
                            {instruction()}
                        </pre>

                    </div>

                </div>

            </div>

            {/* HASH MATCH POPUP */}

            {showComparePopup && (

                <div style={styles.overlay}>

                    <div style={styles.popup}>

                        <h3>Hash Match Detected</h3>

                        <p>Pattern Hash = {step.pHash}</p>
                        <p>Window Hash = {step.wHash}</p>

                        <p>
                            Hashes match but collision may occur.
                            We must verify characters.
                        </p>

                        <button
                            style={styles.popupBtn}
                            onClick={() => setShowComparePopup(false)}
                        >
                            Start Comparison
                        </button>

                    </div>

                </div>

            )}

            {/* PATTERN FOUND POPUP */}

            {showFoundPopup && (

                <div style={styles.overlay}>

                    <div style={styles.popup}>

                        <h3>Pattern Found 🎉</h3>

                        <p>Pattern found at index {step.pos}</p>

                        <button
                            style={styles.popupBtn}
                            onClick={() => setShowFoundPopup(false)}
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
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Segoe UI"
    },

    container: {
        width: "1100px",
        background: "#1e293b",
        padding: "40px",
        borderRadius: "12px",
        color: "white",
        boxShadow: "0 10px 30px rgba(0,0,0,0.6)"
    },

    title: {
        textAlign: "center",
        marginBottom: "20px"
    },

    inputRow: {
        display: "flex",
        gap: "20px",
        justifyContent: "center"
    },

    input: {
        padding: "10px",
        fontSize: "16px",
        borderRadius: "6px",
        border: "none"
    },

    buttons: {
        textAlign: "center",
        margin: "20px"
    },

    start: {
        padding: "10px 20px",
        background: "#22c55e",
        border: "none",
        borderRadius: "6px",
        marginRight: "10px"
    },

    nav: {
        padding: "10px 20px",
        background: "#3b82f6",
        border: "none",
        borderRadius: "6px",
        marginRight: "10px"
    },

    hashPanel: {
        display: "flex",
        justifyContent: "space-around",
        background: "#020617",
        padding: "12px",
        borderRadius: "6px",
        marginBottom: "20px",
        fontSize: "18px"
    },

    visualArea: {
        display: "flex",
        justifyContent: "space-between"
    },

    label: {
        marginBottom: "10px"
    },

    row: {
        display: "flex",
        marginBottom: "20px"
    },

    box: {
        width: "65px",
        height: "65px",
        border: "2px solid #94a3b8",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        marginRight: "4px",
        borderRadius: "6px"
    },

    hash: {
        fontSize: "12px",
        color: "#facc15"
    },

    sidePanel: {
        width: "300px",
        background: "#020617",
        padding: "20px",
        borderRadius: "8px"
    },

    text: {
        whiteSpace: "pre-wrap"
    },

    overlay: {
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0,0,0,0.7)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
    },

    popup: {
        background: "#1e293b",
        padding: "30px",
        borderRadius: "10px",
        textAlign: "center",
        width: "350px"
    },

    popupBtn: {
        marginTop: "15px",
        padding: "10px 20px",
        background: "#22c55e",
        border: "none",
        borderRadius: "6px"
    }

};