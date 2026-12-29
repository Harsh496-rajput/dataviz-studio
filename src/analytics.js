export function numberValue(v){const s=String(v??'').trim();if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(s))return null;const n=Number(s);return Number.isFinite(n)&&Math.abs(n)<=1e100?n:null}
export function summarize(values){if(!values.length)return null;
  let min = Infinity, max = -Infinity, total = 0, correction = 0;
  for (const n of values) {
    min = Math.min(min, n);
    max = Math.max(max, n);
    // Neumaier summation keeps the low-order bits when magnitudes differ.
    const next = total + n;
    correction += Math.abs(total) >= Math.abs(n)
      ? (total - next) + n
      : (n - next) + total;
    total = next;
  }
  total += correction;
  const sorted=[...values].sort((a,b)=>a-b);const m=Math.floor(sorted.length/2);return {count:values.length,min,max,total,mean:total/values.length,median:sorted.length%2?sorted[m]:(sorted[m-1]+sorted[m])/2}}
export function histogram(values,bins=10){const s=summarize(values);if(!s)return [];if(s.min===s.max)return [{label:String(s.min),count:s.count}];const width=(s.max-s.min)/bins;if(!Number.isFinite(width)||width===0)return [{label:s.min+' – '+s.max,count:s.count}];const out=Array.from({length:bins},(_,i)=>({label:(s.min+i*width).toPrecision(4)+' – '+(s.min+(i+1)*width).toPrecision(4),count:0}));for(const n of values)out[Math.min(bins-1,Math.max(0,Math.floor((n-s.min)/width)))].count++;return out}
export function pdfNumbers(text) {
  const tokens = /[+-]?(?:\d+(?:,\d+)*(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/gi;
  const grouped = /^[+-]?(?:\d{1,3}(?:,\d{3})+|\d{1,2}(?:,\d{2})+,\d{3})(?:\.\d*)?(?:e[+-]?\d+)?$/i;
  const values = [];
  for (const [token] of text.matchAll(tokens)) {
    // Only collapse commas in complete international or Indian digit groups.
    const parts = grouped.test(token) ? [token.replaceAll(',', '')] : token.split(',');
    for (const part of parts) {
      const value = numberValue(part);
      if (value !== null) values.push(value);
    }
  }
  return values;
}
