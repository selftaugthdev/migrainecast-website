import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const source=readFileSync(new URL('../src/lib/blog.ts',import.meta.url),'utf8');
const specs=[
  ['migraine-aphasia','September 6, 2026',['first-time, new, sudden or unusual','request an ambulance','Even if the symptoms clear','www.cdc.gov/stroke/signs-symptoms','www.nhs.uk/conditions/aphasia','www.nhs.uk/conditions/dysarthria']],
  ['silent-migraine-symptoms','May 26, 2026',['absence of headache does not establish','Call local emergency services immediately','Even if they resolve','no safe waiting interval','not be used interchangeably with retinal migraine','www.nhs.uk/conditions/transient-ischaemic-attack-tia/symptoms']],
  ['driving-with-migraine-aura','October 9, 2026',['stop as soon as it is safe','Do not drive yourself to medical care','Do not resume driving simply because','do not provide individual medical or legal clearance','www.gov.uk/guidance/the-highway-code/breakdowns-and-incidents-274-to-287','www.gov.uk/driving-medical-conditions','migrainetrust.org/live-with-migraine/migraine-and-driving']]
];
for(const [slug,date,refs] of specs){
  test(`safety revision preserves ${slug}, historical publication and emergency direction`,()=>{
    assert.equal(source.split(`slug: "${slug}"`).length-1,1);
    const begin=source.indexOf(`    slug: "${slug}",`);
    const end=source.indexOf('\n  },\n  {',begin);
    const post=source.slice(begin,end);
    assert.ok(post.includes(`date: "${date}"`));
    assert.ok(post.includes('exactTitle: true'));
    assert.ok(post.includes('name: "MigraineCast", type: "Organization"'));
    assert.ok(post.includes('cta:'));
    for(const ref of refs)assert.ok(post.includes(ref),ref);
    assert.doesNotMatch(post,/<form|<input|<iframe|apps\.apple\.com|kit\.com\//);
    assert.doesNotMatch(post,/almost certainly a silent migraine|stroke symptoms.*don't fully resolve|Silent migraines themselves are not dangerous|Check your migraine forecast before a long drive|Wait for the aura to pass completely/i);
  });
}
for(const slug of ['hemiplegic-migraine','migraine-red-flags-urgent-care']){
  test(`emergency content is separated from routine footer CTA: ${slug}`,()=>{
    const begin=source.indexOf(`    slug: "${slug}",`);
    const end=source.indexOf('\n  },\n  {',begin);
    const post=source.slice(begin,end);
    assert.ok(post.includes('For routine follow-up only'));
    assert.ok(post.includes('call your local emergency services now'));
    assert.ok(post.indexOf('Frequently Asked Questions')<post.indexOf(slug==='hemiplegic-migraine'?'For routine clinical follow-up':'Prepare notes for routine appointments, not emergencies'));
    assert.doesNotMatch(post,/<form|<input|<iframe|apps\.apple\.com|kit\.com\//);
  });
}
