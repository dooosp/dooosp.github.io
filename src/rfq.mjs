// A deterministic example for this fictional RFQ format. No real certification is inferred.
import {readFileSync, writeFileSync} from 'node:fs'
import {strict as assert} from 'node:assert'
const raw=readFileSync('evidence/rfq.txt','utf8')
const demo=JSON.parse(readFileSync('evidence/demo-excerpt.json','utf8'))
const candidate={voltage_kV:demo.candidate.voltage,capacity_kVA:2000,report:'KS C / IEC 62271'}
const numeric=(value,limit)=>value===null?'MISSING':value<=limit?'MET':'MISMATCH'
const read=(input,re)=>{const matches=[...input.matchAll(re)]
  return matches.length===1?Number(matches[0][1].replaceAll(',','')):null}
export function evaluate(id,input) {
  const voltage=read(input,/수전전압\s*([\d]+(?:\.\d+)?)\s*kV\b/g)
  const capacity=read(input,/정격용량\s*(\d+(?:,\d{3})*)\s*kVA\b/g)
  const attachments=[...input.matchAll(/첨부 문서 (TEST-R\d+)\b/g)]
  const certificate=attachments.length===1 && attachments[0][1]==='TEST-'+id &&
    input.includes(candidate.report) && !input.includes('미첨부') ? attachments[0][1] : null
  const checks={incoming_voltage:numeric(voltage,candidate.voltage_kV),
    rated_capacity:numeric(capacity,candidate.capacity_kVA),test_report:certificate?'MET':'MISSING'}
  const entries=Object.entries(checks)
  const missing=entries.filter(([,v])=>v==='MISSING').map(([k])=>k)
  const mismatch=entries.filter(([,v])=>v==='MISMATCH').map(([k])=>k)
  const result=mismatch.length?'NOT_FIT':missing.length?'INSUFFICIENT_EVIDENCE':'FIT'
  return {id,voltage_kV:voltage,capacity_kVA:capacity,certificate,checks,missing,mismatch,result}
}
const docs=[...raw.matchAll(/^\[(R\d+)\]\s*([^\[]+)/gm)]
const revisions=docs.map(([,id,input])=>evaluate(id,input))
assert.deepEqual(revisions.map(x=>x.id),['R1','R2','R3'])
assert.deepEqual(revisions.map(x=>x.result),demo.revisions.map(x=>x.fit.result))
assert.deepEqual(revisions.map(x=>x.checks.incoming_voltage),['MET','MISSING','MISMATCH'])
assert.deepEqual(revisions.map(x=>x.capacity_kVA),[1500,1500,1500])
const missingOnly=evaluate('R1',docs[0][2].replace('TEST-R1','TEST-R0'))
assert.deepEqual(missingOnly.missing,['test_report'])
assert.equal(missingOnly.result,'INSUFFICIENT_EVIDENCE')
assert.equal(evaluate('R1',docs[0][2].replace('1,500','2,500')).result,'NOT_FIT')
writeFileSync('evidence/rfq-results.json',JSON.stringify({
  synthetic:true,source:'rfq.txt',scope:'portfolio rule extension, single fictional RFQ, no certification validation',
  candidate,revisions,control_missing_current_report:missingOnly
},null,2)+'\n')
