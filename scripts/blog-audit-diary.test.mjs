import { test } from 'node:test';
import assert from 'node:assert/strict';
import { supplementalPosts } from '../src/lib/supplementalBlogPosts.ts';
const specs=[
  ['how-to-review-a-new-preventive-treatment-when-your-migraine-pattern-already-varies-month-to-month','December 5, 2026','Is Your Migraine Prevention Helping? How to Compare Months',['three-to-six-month','mean 8.7','mean 6.3','Do not alter or discontinue','CG150']],
  ['counting-migraine-days-vs-attacks-a-plain-english-walkthrough-with-a-sample-month','December 1, 2026','Migraine Days vs. Attacks: Count Both With a Sample Month',['7 headache days; 6 migraine-feature days; 3 identified starts','29 recorded days out of 30','24 (unknown)','acute medication']],
  ['is-this-a-new-migraine-or-the-same-attack-returning-what-to-record','October 26, 2026','Is It a New Migraine Attack or the Same One Returning?',['not a universal 48-hour cutoff','whether any other symptoms remained','Do not label it automatically','urgent clinical advice']]
];
for(const [slug,date,title,claims] of specs){
  test(`reviewed diary revision preserves exact URL and publication date: ${slug}`,()=>{
    assert.equal(supplementalPosts.filter(p=>p.slug===slug).length,1);
    const post=supplementalPosts.find(p=>p.slug===slug);
    assert.equal(post.date,date);
    assert.equal(post.title,title);
    for(const claim of claims)assert.ok(post.content.includes(claim),claim);
    assert.ok(post.editorial.exactTitle && post.editorial.cta);
    assert.doesNotMatch(post.content,/Make the recovery state visible|Capture what changed and when|A small tracking template|A practical, evidence-aware guide|apps\.apple\.com|<form|<input|<iframe|kit\.com\//);
  });
}
test('existing missing-days editorial override remains intact',()=>{
  const existing=supplementalPosts.find(p=>p.slug==='how-to-compare-two-months-of-migraine-records-when-you-missed-some-check-ins');
  assert.equal(existing.title,'Migraine Diary: Comparing Months With Missing Days');
  assert.equal(existing.editorial.dateModified,'2026-12-24');
});
