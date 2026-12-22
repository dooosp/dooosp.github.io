import {buildPilotReviewWorkspace} from './scripts/lib/pilot-review-workspace.mjs';
import {strict as assert} from 'node:assert';
import {performance} from 'node:perf_hooks';
import {writeFileSync} from 'node:fs';
// Expected outcomes mapped from docs/portfolio/pilot-review-workspace.md.
// A technical match is allowed to move on only if the review window permits it.
const reference={
 ELECTRICAL:['PURSUE','HARD_REQUIREMENT_MATCH','OPEN'],
 MISSING_VOLTAGE:['HOLD','REQUIRED_PROJECT_FACT_MISSING','OPEN'],
 HARD_MISMATCH:['NO_GO','HARD_REQUIREMENT_MISMATCH','OPEN'],
 UNVERIFIED_CAPABILITY:['HOLD','CAPABILITY_CLAIM_UNVERIFIED','OPEN'],
 EXPIRED_CAPABILITY:['HOLD','CAPABILITY_CLAIM_EXPIRED','OPEN'],
 WRONG_JURISDICTION:['HOLD','JURISDICTION_MISMATCH','UNKNOWN'],
 WINDOW_CLOSED:['HOLD','HARD_REQUIREMENT_MATCH','CLOSED']
};
// This comparator uses only the quoted magnitude or protocol text. It does not model a human.
function valueOnly(c){
 const r=c.opportunity.requirements[0];
 const cap=c.claims.find(x=>x.subject.type==='PRODUCT_FAMILY'&&x.claimKey.startsWith('cap_'));
 assert(cap);const value=cap.value.value,target=r.value.value;
 if(r.operator==='GTE'){assert.equal(r.value.unit,cap.value.unit);return value>=target?'PURSUE':'NO_GO'}
 if(r.operator==='CONTAINS_ALL')return target.every(x=>value.includes(x))?'PURSUE':'NO_GO';
 throw Error(r.operator)
}
const wb=buildPilotReviewWorkspace();assert(wb.synthetic&&wb.evidenceBoundary==='NOT_PRODUCTION_EVIDENCE'&&!wb.productionReady);
assert.deepEqual(wb.cases.map(c=>c.id).sort(),Object.keys(reference).sort());
const rows=wb.cases.map(c=>{const d=c.evaluation.results[0],x=c.dossier.decision;
 assert.equal(x.finalHumanPursuitDecision,'NOT_MADE');const [expected,code,window]=reference[c.id];
 const observed=x.technicalPursuitState;
 const baseline=valueOnly(c);
 return {id:c.id,expected,baseline,observed,fit:d.result,window:d.window.state,reason:d.reasons[0].code,reasonMatches:d.reasons[0].code===code,windowMatches:d.window.state===window,baselineMatches:baseline===expected,observedMatches:observed===expected,caseSha256:c.caseSha256}
});
const timing=[];const warmups=5;const iterations=60;
for(let i=0;i<iterations+warmups;i++){const t=performance.now();let a=buildPilotReviewWorkspace();let ms=performance.now()-t;assert.equal(a.workspaceSha256,wb.workspaceSha256);if(i>=warmups)timing.push(+ms.toFixed(4))}
const qs=[...timing].sort((a,b)=>a-b);
const result={source:'https://github.com/dooosp/b2b-lead-agent/tree/54e2479b1bc507febaa466bea13f0447da9fe013',reference:'docs/portfolio/pilot-review-workspace.md',workspaceSha256:wb.workspaceSha256,evaluationAsOf:wb.evaluationAsOf,synthetic:true,humanParticipants:0,manualElapsed:null,productionReady:false,method:'Seven pre-existing synthetic cases. Value-only comparator ignores validity, scope, verification and timing. Reference mapped from repo pilot documentation. No new independent holdout.',tests:{cases:rows.length,baselineMatches:rows.filter(c=>c.baselineMatches).length,observedMatches:rows.filter(c=>c.observedMatches).length,baselineFalseAdvance:rows.filter(c=>c.baseline==='PURSUE'&&c.expected!=='PURSUE').length,observedFalseAdvance:rows.filter(c=>c.observed==='PURSUE'&&c.expected!=='PURSUE').length},rows,computerTime:{subject:'In-process buildPilotReviewWorkspace() per seven-case batch after initial load, excluding UI and human review',runtime:process.version,arch:process.arch,platform:process.platform,warmups,iterations,medianMs:+((qs[29]+qs[30])/2).toFixed(2),p95Ms:qs[56],samplesMs:timing}};
writeFileSync('B2B_Result.json',JSON.stringify(result,null,2)+'\n');
console.log(result.tests, result.computerTime.medianMs, result.computerTime.p95Ms, rows.every(r=>r.reasonMatches&&r.windowMatches));
