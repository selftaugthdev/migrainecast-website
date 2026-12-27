import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toHpa, fromHpa, parseUtc, calculatePressure, HPA_PER_INHG } from '../src/lib/pressureCalculator.ts';
const r=(id,value,unit='hPa',timestamp='')=>({id,value,unit,timestamp});
const near=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-8,`${actual} != ${expected}`);
test('NIST factor and mixed units',()=>{
  near(toHpa('29.92','inHg'),29.92*HPA_PER_INHG);
  near(fromHpa(1013.25,'inHg')*HPA_PER_INHG,1013.25);
  assert.equal(toHpa('1013,25','mbar'),1013.25);
  assert.equal(toHpa('1013.25','hPa'),1013.25);
});
test('reject blank, nonpositive, invalid notation, and technical bound',()=>{
  for(const value of ['','0','-1','1e3','1.2.3','Infinity','2001','abc'])
    assert.equal(toHpa(value,'hPa'),null);
});
test('explicit UTC timestamps and calendar validation',()=>{
  assert.equal(parseUtc('2026-02-30T10:00'),null);
  assert.equal(parseUtc('2026-12-27T24:00'),null);
  assert.equal(parseUtc('2026-12-27T10:00'), Date.UTC(2026,11,27,10));
  assert.equal(parseUtc('2026-12-27T10:00Z'),null);
});
test('sort chronological observations, exact 24h pair and average rate',()=>{
  const calc=calculatePressure([r(2,'1014','hPa','2026-01-02T08:00'),r(1,'1018','mbar','2026-01-01T08:00'),r(3,'1010','hPa','2026-01-01T20:00')]);
  assert.deepEqual(calc.points.map(p=>p.id),[1,3,2]); assert.equal(calc.timed,true);
  assert.equal(calc.change,-4); assert.equal(calc.hours,24); near(calc.meanRate,-4/24);
  assert.equal(calc.exact24HourChange,-4);
});
test('latest pair only, not first to last if longer than 24h',()=>{
  const calc=calculatePressure([r(1,'1020','hPa','2026-01-01T00:00'),r(2,'1015','hPa','2026-01-02T00:00'),r(3,'1010','hPa','2026-01-03T00:00')]);
  assert.equal(calc.change,-10);assert.equal(calc.hours,48);assert.equal(calc.exact24HourChange,-5);
});
test('no estimated 24h result or rate without complete unique timestamps',()=>{
  const partial=calculatePressure([r(1,'1010'),r(2,'1015','hPa','2026-01-01T12:00')]);
  assert.equal(partial.timed,false);assert.equal(partial.change,5);assert.equal(partial.hours,null);assert.equal(partial.meanRate,null);assert.equal(partial.exact24HourChange,null);
  const duplicate=calculatePressure([r(1,'1010','hPa','2026-01-01T12:00'),r(2,'1015','hPa','2026-01-01T12:00')]);
  assert.equal(duplicate.timed,false);assert.equal(duplicate.meanRate,null);
  const six=calculatePressure([r(1,'1010','hPa','2026-01-01T12:00'),r(2,'1015','hPa','2026-01-01T18:00')]);
  assert.equal(six.timed,true);near(six.meanRate,5/6);assert.equal(six.exact24HourChange,null);
});
test('missing invalid readings prevent partial summary and equal readings are zero',()=>{
  const incomplete=calculatePressure([r(1,'1010'),r(2,''),r(3,'1014')]);
  assert.equal(incomplete.complete,false);assert.deepEqual(incomplete.invalidIds,[2]);assert.equal(incomplete.change,null);
  const same=calculatePressure([r(1,'1000'),r(2,'1000','mbar')]);assert.equal(same.change,0);
});
