import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getPostdromeSignup } from '../src/lib/leadMagnetForms.ts';
const slug='postdrome-migraine-hangover';
const synthetic={MIGRAINECAST_POSTDROME_FORM_ENABLED:'1', MIGRAINECAST_POSTDROME_KIT_FORM_ID:'99999005', MIGRAINECAST_POSTDROME_KIT_HOSTED_URL:'https://example.kit.com/test-postdrome'};
test('off by default and incomplete config',()=>{
  assert.equal(getPostdromeSignup(slug,'en',{}),null);
  assert.equal(getPostdromeSignup(slug,'en',{MIGRAINECAST_POSTDROME_FORM_ENABLED:'1'}),null);
  assert.equal(getPostdromeSignup(slug,'en',{...synthetic,MIGRAINECAST_POSTDROME_FORM_ENABLED:'0'}),null);
});
test('only intended locale and slug',()=>{
  assert.equal(getPostdromeSignup(slug,'nl',synthetic),null);
  assert.equal(getPostdromeSignup('strong-smells-migraine-trigger','en',synthetic),null);
  const signup=getPostdromeSignup(slug,'en',synthetic);
  assert.equal(signup.hostedUrl,'https://example.kit.com/test-postdrome');
  assert.equal('action' in signup,false);
  assert.equal('emailFieldName' in signup,false);
});
test('reject invalid or reused endpoints',()=>{
  for(const id of ['10385085','bad','99999005/x']) assert.equal(getPostdromeSignup(slug,'en',{...synthetic,MIGRAINECAST_POSTDROME_KIT_FORM_ID:id}),null);
  for(const url of ['http://example.kit.com/test','https://evil.com/form','https://example.kit.com.evil.com/form','https://user@example.kit.com/test','https://example.kit.com:444/test','https://example.kit.com/test#email','https://example.kit.com/test?email=x','https://winning-composer-9545.kit.com/62ef10e313/']) assert.equal(getPostdromeSignup(slug,'en',{...synthetic,MIGRAINECAST_POSTDROME_KIT_HOSTED_URL:url}),null);
});

test('published config points only to the independently verified public form',()=>{
  const signup=getPostdromeSignup(slug,'en');
  assert.equal(signup.hostedUrl,'https://winning-composer-9545.kit.com/dfaa8f1882');
  assert.equal('action' in signup,false);
  assert.equal('emailFieldName' in signup,false);
  assert.equal(getPostdromeSignup('strong-smells-migraine-trigger','en'),null);
});
