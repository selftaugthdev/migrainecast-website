import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const source=readFileSync(new URL('../src/lib/blog.ts',import.meta.url),'utf8');
test('CGRP safety revision: same canonical and historical publication date',()=>{
 const slug='cgrp-migraine-treatments';
 assert.equal(source.split(`slug: "${slug}"`).length-1,1);
 const start=source.indexOf(`    slug: "${slug}",`), end=source.indexOf('\n  },\n  {',start), post=source.slice(start,end);
 for(const term of ['date: "September 24, 2026"','category: "Science"','dateModified: "2026-12-29"','CGRP Migraine Treatments: What to Know and Ask','safetyNotice:', 'emergency medical help immediately','seek urgent medical care','Raynaud','raised blood pressure','pregnancy','2026 guideline','not a cure','cannot by itself prove','Example (fictional)','For routine follow-up only','pubmed.ncbi.nlm.nih.gov/38466028/','pubmed.ncbi.nlm.nih.gov/42673606/','dailymed.nlm.nih.gov','ema.europa.eu','/blog/gepants-for-migraine','/blog/how-to-review-a-new-preventive-treatment-when-your-migraine-pattern-already-varies-month-to-month','<ol>','<li>What will treatment cost','<p><em>This article provides general education'])assert.ok(post.toLowerCase().includes(term.toLowerCase()),term);
 assert.doesNotMatch(post,/<form|<input|<iframe|apps\.apple\.com|kit\.com\/|\b\d+\s*(?:mg|mcg|μg|milligrams)\b|\bthe only way to know\b/i);
 assert.equal((post.match(/<h1>/g)||[]).length,0);
});

