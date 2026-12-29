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

test('PDF amounts preserve Indian and international digit grouping', () => {
  assert.deepEqual(pdfNumbers('₹1,23,456.78 and -9,876,543.21, then +2,500e-1'),
    [123456.78, -9876543.21, 250]);
});
test('ordinary comma-separated lists remain separate PDF values', () => {
  assert.deepEqual(pdfNumbers('1,2,3.5 and -12,34 then 10, 20'), [1, 2, 3.5, -12, 34, 10, 20]);
  assert.deepEqual(pdfNumbers('.25 or 1e101'), [0.25]);
});

test('narrow ranges have distinct, contiguous bin labels', () => {
  const bins = histogram([1000000, 1000001, 1000002, 1000003], 3);
  assert.deepEqual(bins.map(b => b.label), [
    '1000000 – 1000001', '1000001 – 1000002', '1000002 – 1000003'
  ]);
  assert.deepEqual(bins.map(b => b.count), [1, 1, 2]);
});

test('histograms preserve counts at degenerate boundaries', () => {
  assert.deepEqual(histogram([]), []);
  assert.deepEqual(histogram([8, 8]), [{label: '8', count: 2}]);
  assert.equal(histogram([0, Number.MIN_VALUE])[0].count, 2);
  for (const bins of [0, -1, 1.2, NaN]) {
    assert.throws(() => histogram([2, 3], bins), RangeError);
  }
});
