import { test } from 'node:test';
import assert from 'node:assert/strict';
import { quote } from './pricing.mjs';
const base = { hours: 20, rate: 5000, expenses: 10000, contingency: 10, discount: 0, deposit: 50 };
test('calculates labor, contingency, expenses and deposit', () => assert.deepEqual(quote(base), { labor:100000, reserve:10000, subtotal:120000, savings:0, total:120000, upfront:60000, balance:60000 }));
test('applies discounts to the subtotal before deposit', () => { const q = quote({...base, discount:25}); assert.equal(q.total,90000); assert.equal(q.upfront,45000); });
test('handles zero and full deposits', () => { assert.equal(quote({...base,deposit:0}).balance,120000); assert.equal(quote({...base,deposit:100}).balance,0); });
test('rejects invalid inputs', () => { for (const change of [{hours:-1},{rate:NaN},{discount:101},{expenses:0.1},{deposit:Infinity}]) assert.throws(()=>quote({...base,...change}),RangeError); });
test('rounds cents and preserves the total', () => { const q=quote({...base,hours:1,rate:101,expenses:0,contingency:5,discount:3,deposit:33}); assert.equal(q.upfront+q.balance,q.total); assert.equal(q.reserve,5); });
