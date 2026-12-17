/* SPDX-License-Identifier: Apache-2.0 */
import {experiment, authorizeLocalExport} from "./experiment.mjs";
const $=id=>document.getElementById(id), set=(id,value)=>{$(id).textContent=value;};
let record=null;
function invalidate(){
  record=null; $("results").hidden=true; $("approve").checked=false; $("download").disabled=true;
  set("status","Inputs changed. Run a new experiment."); set("release-status","");
}
$("experiment").addEventListener("input",invalidate);
$("experiment").addEventListener("submit",e=>{
  e.preventDefault();
  try {
    record=experiment(Number($("seed").value), Number($("category").value));
    set("sender",record.interpretation.expected);
    set("signal","["+record.signal.values.map(v=>v.toFixed(6)).join(", ")+"]");
    set("receiver",record.interpretation.predicted+" (model score "+(record.interpretation.model_score*100).toFixed(1)+"%)");
    for (const key of ["intact","ablated","swapped"]) set(key,(record.tests[key+"_accuracy"]*100).toFixed(0)+"%");
    set("explanation",record.accessibility.text_summary);
    set("record",JSON.stringify(record,null,2));
    $("results").hidden=false; $("approve").checked=false; $("download").disabled=true;
    set("release-status",""); set("status","Experiment complete. Private signal and tests available below.");
  } catch(error) { invalidate(); set("status",error.message); }
});
$("approve").addEventListener("change",()=>{$("download").disabled=!record||!$("approve").checked;});
$("download").addEventListener("click",()=>{
  if (!record||!$("approve").checked) return;
  const approved=authorizeLocalExport(record);
  const url=URL.createObjectURL(new Blob([JSON.stringify(approved,null,2)],{type:"application/json"}));
  const a=document.createElement("a"); a.href=url; a.download="omoluabi-synthetic-signal.json"; a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  $("approve").checked=false; $("download").disabled=true;
  set("release-status","Approved JSON download requested. No transmission or publication occurred.");
});
