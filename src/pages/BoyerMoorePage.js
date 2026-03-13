import { useState } from "react";

export default function BoyerMoorePage(){

const [text,setText]=useState("ABAAABCD");
const [pattern,setPattern]=useState("AABCD");

const [steps,setSteps]=useState([]);
const [stepIndex,setStepIndex]=useState(-1);

const [showPopup,setShowPopup]=useState(false);
const [foundIndex,setFoundIndex]=useState(null);

const boxSize = window.innerWidth < 600 ? 38 : 48;
const gap = 6;


/* BUILD LAST OCCURRENCE */

function buildLast(pattern){

let table={};

for(let i=0;i<pattern.length;i++){
table[pattern[i]] = i;
}

return table;

}


/* GENERATE STEPS */

function generateSteps(){

let last = buildLast(pattern);

let s=[];

let n=text.length;
let m=pattern.length;

let shift=0;

while(shift <= n-m){

let j=m-1;

while(j>=0){

let i = shift+j;

let match = text[i] === pattern[j];

s.push({
type:"compare",
shift,
i,
j,
match,
message:match
?`Match T[${i}] = ${text[i]}`
:`Mismatch T[${i}] ≠ P[${j}]`
});

if(!match) break;

j--;

}

/* PATTERN FOUND */

if(j<0){

s.push({
type:"found",
shift,
message:`Pattern found at index ${shift}`
});

shift += 1; // continue searching

continue;

}

/* BAD CHARACTER RULE */

let badChar = text[shift+j];
let lastIndex = last[badChar] ?? -1;

let move = Math.max(1 , j-lastIndex);

s.push({
type:"shift",
shift,
i:shift+j,
j,
move,
message:`Bad char '${badChar}', shift ${move}`
});

shift += move;

}

setSteps(s);
setStepIndex(0);

}


/* NEXT */

function next(){

if(stepIndex < steps.length-1){

let nextStep = steps[stepIndex+1];

if(nextStep.type==="found"){
setFoundIndex(nextStep.shift);
setShowPopup(true);
}

setStepIndex(stepIndex+1);

}

}


/* PREV */

function prev(){

if(stepIndex>0)
setStepIndex(stepIndex-1);

}


const step = steps[stepIndex] || {};

const lastTable = buildLast(pattern);
const unique=[...new Set(pattern.split(""))];


return(

<div style={styles.page}>

<div style={styles.card}>

<h2 style={styles.title}>
Boyer-Moore Pattern Matching Visualizer
</h2>


{/* INPUT */}

<div style={styles.inputRow}>

<input
value={text}
onChange={e=>setText(e.target.value.toUpperCase())}
style={styles.input}
placeholder="Text"
/>

<input
value={pattern}
onChange={e=>setPattern(e.target.value.toUpperCase())}
style={styles.input}
placeholder="Pattern"
/>

</div>


{/* BUTTONS */}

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


{/* MESSAGE */}

<div style={styles.message}>
{step.message || "Press Start"}
</div>


{/* LAST OCCURRENCE TABLE */}

<div style={styles.label}>Last Occurrence Table</div>

<div style={styles.row}>

{unique.map((c,i)=>(
<div key={i} style={styles.tableBox}>
{c}:{lastTable[c]}
</div>
))}

<div style={styles.tableBox}>
others:-1
</div>

</div>


{/* TEXT */}

<div style={styles.label}>Text</div>

<div style={styles.row}>

{text.split("").map((c,i)=>{

let color="#334155";

if(stepIndex>=0 && i===step.i){
color = step.match ? "#22c55e" : "#ef4444";
}

return(
<div key={i}
style={{
...styles.box,
width:boxSize,
height:boxSize,
marginRight:gap,
background:color
}}>
{c}
</div>
);

})}

</div>


{/* i POINTER */}

<div style={styles.row}>

{text.split("").map((_,i)=>(
<div key={i}
style={{
width:boxSize,
marginRight:gap,
textAlign:"center"
}}>
{i===step.i?"↑ i":""}
</div>
))}

</div>


{/* PATTERN */}

<div style={{
...styles.row,
marginLeft:(step.shift||0)*(boxSize+gap)
}}>

{pattern.split("").map((c,i)=>{

let color="#2563eb";

if(stepIndex>=0 && i===step.j){
color = step.match ? "#22c55e" : "#ef4444";
}

return(
<div key={i}
style={{
...styles.box,
width:boxSize,
height:boxSize,
marginRight:gap,
background:color
}}>
{c}
</div>
);

})}

</div>


{/* j POINTER */}

<div style={{
...styles.row,
marginLeft:(step.shift||0)*(boxSize+gap)
}}>

{pattern.split("").map((_,i)=>(
<div key={i}
style={{
width:boxSize,
marginRight:gap,
textAlign:"center"
}}>
{i===step.j?"↑ j":""}
</div>
))}

</div>

</div>


{/* POPUP */}

{showPopup && (

<div style={styles.overlay}>

<div style={styles.popup}>

<h2>Pattern Found 🎉</h2>

<p>Index = {foundIndex}</p>

<button
style={styles.popupBtn}
onClick={()=>setShowPopup(false)}>
Continue
</button>

</div>

</div>

)}

</div>

);

}


const styles={

page:{
background:"linear-gradient(135deg,#0f172a,#1e293b)",
minHeight:"100vh",
display:"flex",
alignItems:"center",
justifyContent:"center",
fontFamily:"Segoe UI",
padding:"15px"
},

card:{
background:"#1e293b",
padding:"30px",
borderRadius:"12px",
width:"100%",
maxWidth:"950px",
color:"white",
boxShadow:"0 10px 30px rgba(0,0,0,0.6)"
},

title:{
textAlign:"center",
marginBottom:"20px"
},

inputRow:{
display:"flex",
gap:"15px",
justifyContent:"center",
flexWrap:"wrap",
marginBottom:"20px"
},

input:{
padding:"10px",
borderRadius:"6px",
border:"none",
width:"200px"
},

buttonRow:{
textAlign:"center",
marginBottom:"15px"
},

startBtn:{
padding:"10px 20px",
background:"#22c55e",
border:"none",
borderRadius:"6px",
marginRight:"10px",
cursor:"pointer"
},

navBtn:{
padding:"10px 20px",
background:"#3b82f6",
border:"none",
borderRadius:"6px",
marginRight:"10px",
cursor:"pointer"
},

label:{
marginTop:"15px",
marginBottom:"8px",
fontSize:"18px"
},

row:{
display:"flex",
marginBottom:"10px",
flexWrap:"wrap"
},

box:{
border:"2px solid #94a3b8",
display:"flex",
alignItems:"center",
justifyContent:"center",
fontSize:"20px",
borderRadius:"6px",
background:"#334155",
color:"white"
},

tableBox:{
padding:"8px 12px",
background:"#020617",
borderRadius:"6px",
marginRight:"10px"
},

message:{
padding:"12px",
background:"#020617",
borderRadius:"8px",
textAlign:"center",
fontSize:"16px",
marginBottom:"20px"
},

overlay:{
position:"fixed",
top:0,
left:0,
right:0,
bottom:0,
background:"rgba(0,0,0,0.7)",
display:"flex",
justifyContent:"center",
alignItems:"center"
},

popup:{
background:"#1e293b",
padding:"30px",
borderRadius:"12px",
textAlign:"center",
width:"300px",
color:"white"
},

popupBtn:{
marginTop:"15px",
padding:"10px 20px",
background:"#22c55e",
border:"none",
borderRadius:"6px",
cursor:"pointer"
}

};
