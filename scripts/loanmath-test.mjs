import * as L from "../lib/loanmath.ts";
let pass=0, fail=0;
const near=(a,b,t,msg)=>{ if(Math.abs(a-b)<=t){pass++;} else {fail++; console.log("FAIL",msg,a,b);} };
near(L.emi(1e6,10,60),21247,1,"emi 10%");
near(L.flatEmi(1e6,10,60),25000,0.01,"flat emi");
const c=L.loanCost({amount:1e6,rate:10,months:60,method:"reducing",feePct:0,otherCharges:0});
near(c.apr,10,0.01,"apr no fee = rate"); near(c.totalInterest,274823,2,"interest");
const f=L.loanCost({amount:1e6,rate:10,months:60,method:"flat",feePct:0,otherCharges:0});
near(f.totalInterest,500000,1,"flat interest"); near(f.reducingEquivalent,17.27,0.05,"flat 10% ~ 17.3% reducing");
const fee=L.loanCost({amount:1e6,rate:10,months:60,method:"reducing",feePct:2,otherCharges:0});
near(fee.fee,23600,0.1,"fee+gst"); if(fee.apr>10.9&&fee.apr<11.2)pass++;else{fail++;console.log("FAIL apr fee",fee.apr)}
const fx=L.rateScenario({amount:1e6,months:60,scenario:"fixed",startRate:10,changeAfter:12,newRate:11,onChange:"emi"});
near(fx.monthsPaid,60,0,"fixed months"); near(fx.totalInterest,274823,3,"fixed interest");
const fl=L.rateScenario({amount:1e6,months:60,scenario:"floating",startRate:10,changeAfter:12,newRate:11,onChange:"emi"});
if(fl.laterEmi>fl.firstEmi&&fl.monthsPaid===60)pass++;else{fail++;console.log("FAIL float emi",fl)}
const ft=L.rateScenario({amount:1e6,months:60,scenario:"floating",startRate:10,changeAfter:12,newRate:11,onChange:"tenure"});
if(ft.monthsPaid>60&&Math.abs(ft.laterEmi-ft.firstEmi)<0.01)pass++;else{fail++;console.log("FAIL float tenure",ft.monthsPaid)}
const hy=L.rateScenario({amount:1e6,months:60,scenario:"hybrid",startRate:8.5,changeAfter:24,newRate:10,onChange:"emi"});
near(hy.firstEmi,20517,1,"hybrid first"); near(hy.laterEmi,20971,2,"hybrid later");
const nc=L.emiOffer({price:60000,months:6,offer:"instant",bankRate:15,feeRs:199,discountRs:0,payFullDiscountRs:0});
// interest absorbed by shop; you still pay GST on interest + fee
if(nc.extraCost>0 && nc.extraCost < 1000) pass++; else {fail++;console.log("FAIL nocost",nc)}
const n=L.emiOffer({price:60000,months:6,offer:"normal",bankRate:15,feeRs:0,discountRs:0,payFullDiscountRs:0});
near(n.merchantCover,0,0,"normal no cover"); if(n.extraCost>2500&&n.extraCost<3200)pass++;else{fail++;console.log("FAIL normal",n)}
console.log(`loanmath: ${pass} passed, ${fail} failed`); process.exit(fail?1:0);
