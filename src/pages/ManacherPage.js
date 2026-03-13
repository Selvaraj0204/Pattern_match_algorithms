import { useState } from "react";

export default function ManacherPage() {

const [text,setText]=useState("babad");
const [steps,setSteps]=useState([]);
const [stepIndex,setStepIndex]=useState(-1);

const boxSize = window.innerWidth < 600 ? 32 : 40;


/* Transform string */

function transform(s){

let t="^";

for(let c of s){
t+="#"+c;
}

t+="#$";

return t;

}


/* Generate Steps */

function generateSteps(){

const T = transform(text);
const n=T.length;

let P=new Array(n).fill(0);

let C=0;
let R=0;

let s=[];

for(let i=1;i<n-1;i++){

let mirror = 2*C-i;

if(i<R){

let reuse = Math.min(R-i,P[mirror]);

P[i]=reuse;

s.push({
type:"mirror",
i,
mirror,
reuse,
C,
R,
P:[...P],
message:`Mirror reuse\nP[i] = min(R-i , P[mirror])`
});

}

while(T[i+1+P[i]]===T[i-1-P[i]]){

let left = i-1-P[i];
let right = i+1+P[i];

s.push({
type:"compare",
i,
left,
right,
leftChar:T[left],
rightChar:T[right],
match:true,
C,
R,
P:[...P],
message:`Compare ${T[left]} and ${T[right]}`
});

P[i]++;

}

let left=i-1-P[i];
let right=i+1+P[i];

s.push({
type:"compare",
i,
left,
right,
leftChar:T[left],
rightChar:T[right],
match:false,
C,
R,
P:[...P],
message:`Mismatch ${T[left]} vs ${T[right]}`
});

if(i+P[i]>R){

C=i;
R=i+P[i];

s.push({
type:"update",
i,
C,
R,
P:[...P],
message:`Update center and right`
});

}

}

setSteps(s);
setStepIndex(0);

}


/* Navigation */

function next(){
if(stepIndex<steps.length-1)
setStepIndex(stepIndex+1);
}

function prev(){
if(stepIndex>0)
setStepIndex(stepIndex-1);
}


const step=steps[stepIndex]||{};

const T=transform(text);
const P=step.P || new Array(T.length).fill(0);


/* Longest palindrome */

let maxLen=0;
let centerIndex=0;

for(let i=0;i<P.length;i++){
if(P[i]>maxLen){
maxLen=P[i];
centerIndex=i;
}
}

const start=(centerIndex-maxLen)/2;
const longest=text.substring(start,start+maxLen);


return(

<div style={styles.page}>

<div style={styles.card}>

<h2 style={styles.title}>
Manacher Algorithm
</h2>


{/* INPUT */}

<div style={styles.inputRow}>

<input
value={text}
onChange={(e)=>setText(e.target.value)}
style={styles.input}
/>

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


{/* INFO BAR */}

<div style={styles.infoBar}>

<div style={styles.infoItem}>
Center: {step.C ?? 0}
</div>

<div style={styles.infoItem}>
Right: {step.R ?? 0}
</div>

<div style={styles.infoItem}>
Mirror: {step.mirror ?? "-"}
</div>

<div style={styles.longestItem}>
Longest: <b>{longest}</b>
</div>

</div>

{/* TRANSFORMED STRING */}

<div style={styles.label}>
Transformed String
</div>
<br></br>
<div style={styles.row}>

{T.split("").map((c,i)=>{

let color="#334155";

if(i===step.i)
color="#22c55e";

if(i===step.left || i===step.right)
color= step.match ? "#22c55e" : "#ef4444";

return(

<div
key={i}
style={{
...styles.box,
width:boxSize,
height:boxSize,
background:color
}}>
{c}
</div>

);

})}

</div>


{/* POINTER */}

<div style={styles.pointerRow}>

{T.split("").map((_,i)=>(
<div
key={i}
style={{
width:boxSize,
height:"18px",
display:"flex",
alignItems:"center",
justifyContent:"center"
}}>
{i===step.i ? "▲ i" : ""}
</div>
))}

</div>


{/* COMPARISON PANEL */}

<div style={styles.compareBox}>

<div>Left index: {step.left}</div>
<div>Right index: {step.right}</div>

<div>
Compare: {step.leftChar} vs {step.rightChar}
</div>

</div>


{/* P ARRAY */}

<div style={styles.label}>
P Array
</div>

<div style={styles.row}>

{P.map((v,i)=>(
<div
key={i}
style={{
...styles.box,
width:boxSize,
height:boxSize
}}>
{v}
</div>
))}

</div>

</div>

</div>

);

}


const styles={
infoBar:{
display:"flex",
gap:"5px",
justifyContent:"space-between",
alignItems:"center",
background:"#020617",
padding:"8px 12px",
borderRadius:"6px",
marginBottom:"10px",
flexWrap:"wrap"
},

infoItem:{
background:"#1e293b",
padding:"6px 10px",
borderRadius:"6px",
fontSize:"14px"
},

longestItem:{
background:"#14532d",
padding:"6px 12px",
borderRadius:"6px",
fontWeight:"600"
},
page:{
background:"linear-gradient(135deg,#0f172a,#1e293b)",
minHeight:"100vh",
display:"flex",
justifyContent:"center",
alignItems:"center",
padding:"20px"
},

card:{
background:"#1e293b",
padding:"30px",
borderRadius:"12px",
width:"100%",
maxWidth:"1100px",
color:"white",
boxShadow:"0 10px 30px rgba(0,0,0,0.6)"
},

title:{
textAlign:"center",
marginTop:"-15px"
},

inputRow:{
display:"flex",
gap:"10px",
justifyContent:"center",
flexWrap:"wrap",
marginBottom:"15px"
},

input:{
padding:"8px",
borderRadius:"6px",
border:"none"
},

startBtn:{
background:"#22c55e",
border:"none",
padding:"8px 12px",
borderRadius:"6px",
cursor:"pointer"
},

navBtn:{
background:"#3b82f6",
border:"none",
padding:"8px 12px",
borderRadius:"6px",
cursor:"pointer"
},

message:{
background:"#020617",
padding:"10px",
borderRadius:"6px",
textAlign:"center",
marginBottom:"15px"
},

label:{
marginTop:"10px",
marginBottom:"5px"
},

row:{
display:"flex",
flexWrap:"wrap",
marginBottom:"5px",
gap:"4px"
},

pointerRow:{
display:"flex",
flexWrap:"wrap",
marginBottom:"15px",
gap:"8px"
},

box:{
border:"2px solid #64748b",
borderRadius:"6px",
display:"flex",
justifyContent:"center",
alignItems:"center"
},

compareBox:{
background:"#020617",
padding:"10px",
borderRadius:"6px",
marginBottom:"10px"
},

infoRow:{
display:"flex",
gap:"10px",
marginBottom:"10px",
justifyContent:"center"
},

infoBox:{
background:"#020617",
padding:"8px 12px",
borderRadius:"6px",
fontSize:"14px"
},

longestBox:{
background:"#020617",
padding:"10px",
borderRadius:"6px",
textAlign:"center",
marginBottom:"15px",
fontSize:"16px"
}

};
