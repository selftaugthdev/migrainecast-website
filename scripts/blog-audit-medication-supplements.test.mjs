import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const source = readFileSync(new URL('../src/lib/blog.ts',import.meta.url),'utf8');
const cases = [
 ['medication-overuse-headache','September 19, 2026','Science',['clinical classification criteria, not personal instructions','overuse involving multiple drug classes','fictional diary example for counting record entries only, not a medication schedule','Do not stop, reduce, increase, substitute or combine medicines','local poison information service','www.nhs.uk/conditions/poisoning/']],
 ['migraine-medication-timing','September 20, 2026','Tips',['Prodrome, aura and headache are not interchangeable','This article supplies no timing interval, repeat-dose rule','Never take, delay, withhold or change medication solely in response to a forecast or score','www.cdc.gov/stroke/signs-symptoms/index.html','migrainetrust.org/news/can-weather-changes-trigger-a-migraine-attack/']],
 ['gepants-for-migraine','September 23, 2026','Science',['not a guarantee of cardiovascular safety','Raynaud','Several U.S. product labels instruct patients to stop that medicine','www.ema.europa.eu/en/medicines/human/EPAR/aquipta','dailymed.nlm.nih.gov','not proof of no risk with frequent or unrestricted use']],
 ['magnesium-for-migraine','September 26, 2026','Tips',['Magnesium for Migraine: Forms, Safety and What the Evidence Says','Do not start high-dose magnesium','kidney function increases that risk','Research amounts can exceed usual safety limits','ods.od.nih.gov/factsheets/magnesium-HealthProfessional/','pubmed.ncbi.nlm.nih.gov/8792038/']],
 ['riboflavin-coq10-migraine','September 28, 2026','Science',['Do not copy trial amounts, combine products','insufficient to endorse or reject vitamin B2 or CoQ10','warfarin and insulin','No treatment dose or dosing schedule is recommended here','www.nccih.nih.gov/health/coenzyme-q10','pubmed.ncbi.nlm.nih.gov/15728298/']]
];
for (const [slug,date,category,checks] of cases) {
 test(`reviewed medication and supplement safety: ${slug}`,()=>{
  assert.equal(source.split(`slug: "${slug}"`).length-1,1);
  const start=source.indexOf(`    slug: "${slug}",`),end=source.indexOf('\n  },\n  {',start),post=source.slice(start,end);
  assert.ok(post.includes(`date: "${date}"`)); assert.ok(post.includes(`category: "${category}"`));
  assert.ok(post.includes('metaDescription:')); assert.ok(post.includes('safetyNotice:'));
  assert.match(post,/excerpt:\s*"[^"\n]*[Ee]mergency/);
  assert.ok(post.includes('For routine follow-up only'));
  for(const check of checks)assert.ok(post.includes(check),check);
  assert.doesNotMatch(post,/<form|<input|<iframe|apps\.apple\.com|kit\.com\/|\b\d+\s*(?:mg|mcg|μg|milligrams)\b|\btypical doses\b|starting lower and increasing gradually/i);
  assert.match(post,/<p><em>(This article|This information|Educational only)/);
 });
}
