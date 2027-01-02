import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const source = readFileSync(new URL('../src/lib/blog.ts',import.meta.url),'utf8');
const template = readFileSync(new URL('../src/app/[locale]/blog/[slug]/page.tsx',import.meta.url),'utf8');
const cases = [
 ['ocular-migraine-causes','May 19, 2026','Science',['suddenly lose vision','Do not drive or wait','cannot safely distinguish','National Eye Institute retinal detachment guidance','www.nhs.uk/conditions/retinal-ocular-migraine/','pubmed.ncbi.nlm.nih.gov/41245912/']],
 ['triptans-explained','September 21, 2026','Science',['do not take another dose while seeking help','Do not assume chest or jaw symptoms are harmless','uncontrolled high blood pressure','hemiplegic migraine','not provide dosing directions','dailymed.nlm.nih.gov','www.heart.org/en/health-topics/heart-attack/warning-signs-of-a-heart-attack']],
 ['migraine-during-pregnancy','July 13, 2026','Tips',['urgent maternity or medical advice','vomiting or sudden swelling of the face, hands or feet','do not start, stop, change doses','www.nhs.uk/pregnancy/common-symptoms/headaches/','www.cdc.gov/hearher/maternal-warning-signs/']],
 ['breastfeeding-and-migraines','July 12, 2026','Tips',['even if symptoms improve','vomiting or sudden swelling of the face, hands or feet','Pre-eclampsia can arise after delivery','do not wait for a feeding break','www.ncbi.nlm.nih.gov/nlmcatalog/101274265','www.nhs.uk/conditions/pre-eclampsia/']],
 ['birth-control-and-migraines','July 10, 2026','Science',['Never assume a new neurological symptom is aura','category 4','general U.S. medical guidance','do not choose, stop or switch methods','www.cdc.gov/contraception/hcp/usmec/combined-hormonal-contraceptives.html']]
];
for (const [slug,date,category,checks] of cases) {
 test(`reviewed safety notice and original URL metadata: ${slug}`,()=>{
  assert.equal(source.split(`slug: "${slug}"`).length-1,1);
  const start=source.indexOf(`    slug: "${slug}",`),end=source.indexOf('\n  },\n  {',start),post=source.slice(start,end);
  assert.ok(post.includes(`date: "${date}"`)); assert.ok(post.includes(`category: "${category}"`));
  assert.ok(post.includes('metaDescription:')); assert.ok(post.includes('safetyNotice:'));
  assert.match(post,/excerpt:\s*"[^"\n]*[Ee]mergency/);
  assert.ok(post.includes('For routine follow-up only'));
  for(const check of checks)assert.ok(post.includes(check),check);
  assert.doesNotMatch(post,/<form|<input|<iframe|apps\.apple\.com|kit\.com\//);
  assert.ok(post.includes('<p><em>This article'));
 });
}
test('safety notice is scoped, rendered between the excerpt and hero, and not a form',()=>{
 // Future reviewed safety articles may also use this opt-in field. Every opt-in must have a routine-only footer.
 const posts = source.split(/\n    slug: "/).filter(post => post.includes('      safetyNotice: ['));
 assert.ok(posts.length >= cases.length);
 for (const post of posts) {
   // The reviewed rain article explicitly retains the shared routine appointment footer.
   // Preserve the more restrictive dedicated CTA for every other safety article.
   if (post.startsWith('why-do-headaches-happen-before-rain",') || post.startsWith('altitude-changes-flying-migraine-trigger",') || post.startsWith('air-conditioning-migraines",') || post.startsWith('migraine-and-hrv",') || post.startsWith('weather-apps-vs-migraine-forecasts",') || post.startsWith('vasodilation-and-migraines",')) {
     assert.doesNotMatch(post,/\bcta:/);
     assert.ok(template.includes('Make your next appointment more useful.'));
     assert.ok(template.includes('Log attacks, symptoms, treatment response, and local weather in one place with MigraineCast.'));
   } else assert.ok(post.includes('For routine follow-up only'));
 }
 const start=template.indexOf('editorial?.safetyNotice?.length');
 assert.ok(start>template.indexOf('{post.excerpt}'));
 assert.ok(start<template.indexOf('The postdrome illustration appears'));
 assert.ok(template.includes('aria-label="Important safety information"'));
 assert.ok(template.includes('post.editorial?.metaDescription ?? post.excerpt'));
});
