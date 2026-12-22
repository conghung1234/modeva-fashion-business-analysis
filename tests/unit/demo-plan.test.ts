import {describe,it,expect} from "vitest";
import {demoPlan,demoRange,expectedStates} from "../../database/demo/plan";
import {receiptPath} from "../../database/demo/receipt";
import {installDemoClock} from "../../database/demo/clock";
describe("six-month simulated dataset contract",()=>{
 it("uses six closed UTC months and exactly fifty orders per month with stated totals",()=>{
  const range=demoRange(new Date("2026-12-21T23:59:59Z"));expect(range).toEqual({start:"2026-06-01T00:00:00.000Z",end:"2026-12-01T00:00:00.000Z"});
  const rows=demoPlan(range.start);expect(rows).toHaveLength(300);expect(new Set(rows.map(r=>r.key)).size).toBe(300);expect(new Set(rows.map(r=>r.customer)).size).toBe(50);
  const states:Record<string,number>={};for(const r of rows){states[r.state]=(states[r.state]??0)+1;expect(r.at>=range.start&&r.at<range.end).toBe(true);expect(r.mode).toBe(r.method==="cod"?"delivery":"pickup");}expect(states).toEqual(expectedStates());for(let m=0;m<6;m++)expect(rows.filter(r=>r.month===m)).toHaveLength(50);
  for(const replacement of rows.filter(r=>r.replacementFor)){const original=rows.find(r=>r.key===replacement.replacementFor)!;expect(original.state).toBe("Returned");expect(original.sequence).toBeLessThan(replacement.sequence);expect(original.customer).toBe(replacement.customer);}
  expect(rows.filter(r=>r.replacementFor)).toHaveLength(6);expect(new Set(rows.filter(r=>r.coupon!==null).map(r=>r.coupon)).size).toBe(10);
 });
 it("rejects time windows outside the explicit simulated policy and nonprivate receipt paths",()=>{
  expect(()=>demoRange(new Date("2031-01-01Z"))).toThrow("DEMO_RANGE_OUTSIDE_SIMULATED_POLICY_PERIOD");expect(()=>demoPlan("2026-06-02T00:00:00Z")).toThrow();for(const file of ["phase10.json",".credentials/../phase10.json",".credentials/showcase.json",".credentials/phase10.txt"])expect(()=>receiptPath(file)).toThrow("PRIVATE_DEMO_RECEIPT_PATH_REQUIRED");expect(receiptPath()).toMatch(/phase10\.json$/);
 });
 it("cannot install a simulated clock in an ordinary web or test process",()=>{const original=Date;expect(()=>installDemoClock("modeva_demo","SIM-SHOWCASE:0000000000000000","x".repeat(64))).toThrow("ISOLATED_DEMO_WORKER_REQUIRED");expect(Date).toBe(original);});
});
