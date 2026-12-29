import test from 'node:test';import assert from 'node:assert/strict';import {numberValue,summarize,histogram,pdfNumbers} from '../src/analytics.js';test('statistics',()=>assert.deepEqual(summarize([1,2,3]),{count:3,min:1,max:3,total:6,mean:2,median:2}));test('empty values excluded',()=>assert.equal(numberValue(''),null));test('histogram preserves count',()=>assert.equal(histogram([1,2,3]).reduce((a,b)=>a+b.count,0),3));test('PDF tokens',()=>assert.deepEqual(pdfNumbers('Revenue 12.5 and -2'),[12.5,-2]));
test('PDF numbers retain exponents',()=>assert.deepEqual(pdfNumbers('1e3 and -2.5E-2'),[1000,-0.025]));

test('totals retain small values across cancellation', () => {
  for (const values of [[1e16, 1, -1e16], [1, -1e16, 1e16]]) {
    const original = [...values];
    const report = summarize(values);
    assert.equal(report.total, 1);
    assert.equal(report.mean, 1 / 3);
    assert.deepEqual(values, original);
  }
});
