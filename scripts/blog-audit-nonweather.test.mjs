import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const source=readFileSync(new URL('../src/lib/blog.ts',import.meta.url),'utf8');
const specs=[
  ['indoor-heating-winter-migraines','August 24, 2026',['carbon-monoxide-poisoning','care-your-air-guide-indoor-air-quality','use-and-care-home-humidifiers','/blog/winter-migraines','/blog/humidity-and-migraines']],
  ['scintillating-scotoma-explained','August 2, 2026',['The-International-Classification-of-Headache-Disorders-3rd-Edition-2018.pdf','floaters-and-flashes-in-the-eyes','/blog/migraine-with-aura-symptoms','/blog/silent-migraine-symptoms','scotoma-visual-aura-sequence.png']],
  ['migraine-chills-sweats','September 10, 2026',['9-surprising-migraine-symptoms','autonomic-symptoms-of-migraine','/symptoms/fever-in-adults/','/conditions/meningitis/']],
  ['migraines-after-period','June 2, 2026',['The-International-Classification-of-Headache-Disorders-3rd-Edition-2018.pdf','migraine-and-hormones','/blog/menstrual-migraine-guide','/blog/hormonal-migraine-calendar','keeping-a-migraine-diary']]
];
for(const [slug,date,refs] of specs){
  test(`audit revision preserves ${slug} and ${date}`,()=>{
    assert.equal(source.split(`slug: "${slug}"`).length-1,1);
    const begin=source.indexOf(`    slug: "${slug}",`);
    const end=source.indexOf('\n  },\n  {',begin);
    const post=source.slice(begin,end);
    assert.ok(post.includes(`date: "${date}"`));
    assert.ok(post.includes('exactTitle: true'));
    assert.ok(post.includes('name: "MigraineCast", type: "Organization"'));
    assert.ok(post.includes('cta:'));
    for(const ref of refs)assert.ok(post.includes(ref),ref);
    assert.doesNotMatch(post,/<form|<input|<iframe|forms\/[0-9]+\/subscriptions|kit\.com\//);
    assert.doesNotMatch(post,/almost certainly hormonal|forecast[s]? them up to 7 days|single most recognizable|helpful test is closing one eye/i);
  });
}
