const employees = [
  {name:"Andi Saputra",email:"andi.s@company.demo",initials:"AS",dept:"Engineering",score:96,goals:"8/8",status:"Excellent",tone:"excellent",color:"lavender"},
  {name:"Nadia Rahma",email:"nadia.r@company.demo",initials:"NR",dept:"Design",score:93,goals:"7/8",status:"Excellent",tone:"excellent",color:"peach"},
  {name:"Budi Pratama",email:"budi.p@company.demo",initials:"BP",dept:"Engineering",score:88,goals:"6/7",status:"Good",tone:"good",color:"mint"},
  {name:"Dina Lestari",email:"dina.l@company.demo",initials:"DL",dept:"Marketing",score:84,goals:"5/6",status:"Good",tone:"good",color:"sky"},
  {name:"Rizky Maulana",email:"rizky.m@company.demo",initials:"RM",dept:"Operations",score:76,goals:"4/6",status:"Average",tone:"average",color:"peach"},
  {name:"Siti Amelia",email:"siti.a@company.demo",initials:"SA",dept:"Finance",score:64,goals:"3/7",status:"Needs support",tone:"attention",color:"lavender"},
  {name:"Fajar Nugroho",email:"FN",initials:"FN",dept:"Engineering",score:91,goals:"7/7",status:"Excellent",tone:"excellent",color:"sky"},
  {name:"Maya Putri",email:"maya.p@company.demo",initials:"MP",dept:"Design",score:82,goals:"6/8",status:"Good",tone:"good",color:"mint"},
  {name:"Dewi Anggraini",email:"dewi.a@company.demo",initials:"DA",dept:"Marketing",score:73,goals:"4/6",status:"Average",tone:"average",color:"peach"},
  {name:"Arif Hidayat",email:"arif.h@company.demo",initials:"AH",dept:"Operations",score:68,goals:"3/6",status:"Needs support",tone:"attention",color:"sky"},
  {name:"Putra Wijaya",email:"putra.w@company.demo",initials:"PW",dept:"Engineering",score:89,goals:"7/8",status:"Good",tone:"good",color:"lavender"},
  {name:"Laras Wulandari",email:"laras.w@company.demo",initials:"LW",dept:"Finance",score:86,goals:"6/7",status:"Good",tone:"good",color:"mint"}
];
let showAll = false;

function renderEmployees() {
  const query = document.getElementById("employeeSearch").value.toLowerCase();
  const department = document.getElementById("departmentFilter").value;
  const filtered = employees.filter(person =>
    (person.name.toLowerCase().includes(query) || person.dept.toLowerCase().includes(query)) &&
    (department === "all" || person.dept === department)
  );
  const visible = showAll ? filtered : filtered.slice(0, 6);
  document.getElementById("employeeRows").innerHTML = visible.map(person => `
    <tr>
      <td><div class="person-cell"><span class="person-avatar ${person.color}">${person.initials}</span><span class="person-name">${person.name}<small>${person.email}</small></span></div></td>
      <td>${person.dept}</td>
      <td><div class="score-cell"><strong>${person.score}</strong><span class="score-track"><i style="width:${person.score}%"></i></span></div></td>
      <td>${person.goals}</td>
      <td><span class="status ${person.tone}">${person.status}</span></td>
    </tr>`).join("");
  document.getElementById("resultCount").textContent = `Showing ${visible.length} of ${filtered.length} matching employees · sample records`;
  document.getElementById("showAllButton").style.display = filtered.length <= 6 ? "none" : "inline-block";
  document.getElementById("showAllButton").textContent = showAll ? "Show less ↑" : "View all employees →";
}

document.getElementById("employeeSearch").addEventListener("input", () => { showAll = false; renderEmployees(); });
document.getElementById("departmentFilter").addEventListener("change", () => { showAll = false; renderEmployees(); });
document.getElementById("showAllButton").addEventListener("click", () => { showAll = !showAll; renderEmployees(); });

const chartCanvas = document.getElementById("performanceChart");
function drawChart() {
  const canvas = chartCanvas;
  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  canvas.width = rect.width * ratio;
  canvas.height = rect.height * ratio;
  const ctx = canvas.getContext("2d");
  ctx.scale(ratio, ratio);
  const w = rect.width, h = rect.height;
  const pad = {top:12,right:8,bottom:12,left:8};
  const values = [72,75,73,79,77,82,80,84,83,86,84,87];
  const target = 80;
  const x = i => pad.left + i * (w-pad.left-pad.right)/(values.length-1);
  const y = v => h-pad.bottom - (v-60)/(100-60)*(h-pad.top-pad.bottom);

  ctx.font = "9px DM Sans";
  [60,70,80,90,100].forEach(v => {
    ctx.beginPath(); ctx.setLineDash([3,5]); ctx.strokeStyle="#eeeeF4"; ctx.lineWidth=1;
    ctx.moveTo(pad.left,y(v)); ctx.lineTo(w-pad.right,y(v)); ctx.stroke();
  });
  ctx.setLineDash([]);
  ctx.beginPath(); ctx.moveTo(x(0),y(values[0]));
  values.forEach((v,i)=>ctx.lineTo(x(i),y(v)));
  ctx.lineTo(x(values.length-1),h-pad.bottom); ctx.lineTo(x(0),h-pad.bottom); ctx.closePath();
  const gradient=ctx.createLinearGradient(0,pad.top,0,h);
  gradient.addColorStop(0,"rgba(120,104,233,.20)"); gradient.addColorStop(1,"rgba(120,104,233,0)");
  ctx.fillStyle=gradient; ctx.fill();

  ctx.beginPath(); ctx.strokeStyle="#d8d8e3"; ctx.lineWidth=1.5; ctx.setLineDash([5,5]);
  ctx.moveTo(x(0),y(target));ctx.lineTo(x(11),y(target));ctx.stroke();ctx.setLineDash([]);

  ctx.beginPath();ctx.strokeStyle="#7868e9";ctx.lineWidth=2.5;ctx.lineJoin="round";
  values.forEach((v,i)=>i===0?ctx.moveTo(x(i),y(v)):ctx.lineTo(x(i),y(v)));ctx.stroke();
  values.forEach((v,i)=>{ctx.beginPath();ctx.arc(x(i),y(v),3,0,Math.PI*2);ctx.fillStyle="#fff";ctx.fill();ctx.strokeStyle="#7868e9";ctx.lineWidth=2;ctx.stroke();});
}
window.addEventListener("resize", drawChart);
document.fonts.ready.then(drawChart);
setTimeout(drawChart, 80);

document.getElementById("periodSelect").addEventListener("change", event => {
  const data = {
    month:{score:"87.4",rate:"78",count:"30",attention:"3"},
    quarter:{score:"85.9",rate:"74",count:"30",attention:"4"},
    year:{score:"83.6",rate:"71",count:"30",attention:"5"}
  }[event.target.value];
  document.getElementById("avgScore").textContent=data.score;
  document.getElementById("chartScore").textContent=data.score;
  document.getElementById("goalRate").textContent=data.rate;
  document.getElementById("employeeCount").textContent=data.count;
  document.getElementById("attentionCount").textContent=data.attention;
});

document.getElementById("exportButton").addEventListener("click", () => {
  const headers=["Employee","Email","Department","Performance Score","Goals","Status"];
  const rows=employees.map(p=>[p.name,p.email,p.dept,p.score,p.goals,p.status]);
  const csv=[headers,...rows].map(row=>row.map(value=>`"${String(value).replaceAll('"','""')}"`).join(",")).join("\n");
  const blob=new Blob([csv],{type:"text/csv;charset=utf-8;"});
  const url=URL.createObjectURL(blob);
  const link=document.createElement("a");link.href=url;link.download="peoplepulse-performance-report.csv";link.click();
  URL.revokeObjectURL(url);
});

document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));
document.querySelectorAll(".nav-item").forEach(item=>item.addEventListener("click",()=>document.getElementById("sidebar").classList.remove("open")));
renderEmployees();
