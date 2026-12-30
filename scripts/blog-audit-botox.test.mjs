import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../src/lib/blog.ts',import.meta.url),'utf8');
test('Botox safety revision retains canonical, original publication date and explicit emergency guidance',()=>{
 const slug='botox-for-chronic-migraine';
 assert.equal(source.split(`slug: "${slug}"`).length-1,1);
 const start=source.indexOf(`    slug: "${slug}",`),end=source.indexOf('\n  },\n  {',start),post=source.slice(start,end);
 for(const term of ["date: \"September 25, 2026\"","category: \"Tips\"","dateModified: \"2026-12-30\"","Botox for Chronic Migraine: What to Expect","safetyNotice:","get emergency medical help immediately","trouble breathing, swallowing or speaking","severe allergic reaction","Do not drive yourself","new widespread weakness","not a treatment for an attack","at least 15 days a month","at least eight days per month","not automatically interchangeable","1,384 adults","8.4 with onabotulinumtoxinA and 6.6 with placebo","1.8 days per 28 days","two or three cycles","infection at a proposed injection site","pregnancy","medication-overuse-headache","cgrp-migraine-treatments","how-to-review-a-new-preventive-treatment-when-your-migraine-pattern-already-varies-month-to-month","A fictional example","20 headache days","14 headache days","30% fewer than baseline","six unrecorded days","cannot determine whether treatment is appropriate","<ol>","<li>What are the local coverage requirements","For routine follow-up only","ichd-3.org","dailymed.nlm.nih.gov","pubmed.ncbi.nlm.nih.gov/20487038","link.springer.com/article/10.1186/s10194-018-0921-8","nice.org.uk/guidance/ta260","faq-botox-for-migraine","nhs.uk/conditions/migraine/","This article provides general education"])assert.ok(post.toLowerCase().includes(term.toLowerCase()),term);
 assert.doesNotMatch(post,/<form|<input|<iframe|apps\.apple\.com|kit\.com\/|\b\d+\s*(?:mg|mcg|μg|milligrams)\b/i);
 assert.equal((post.match(/<h1>/g)||[]).length,0);
 assert.equal((post.match(/<ol>/g)||[]).length,1);
});
