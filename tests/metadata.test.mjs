import test from 'node:test';
import assert from 'node:assert/strict';
import {validateImage, normalizeMetadata, MAX_BYTES} from '../lib/metadata.mjs';
test('allows supported formats and size',()=>assert.doesNotThrow(()=>validateImage('image/png',MAX_BYTES)));
test('rejects unsupported and oversized input',()=>{assert.throws(()=>validateImage('image/svg+xml',1));assert.throws(()=>validateImage('image/jpeg',MAX_BYTES+1));assert.throws(()=>validateImage('image/jpeg',0));});
test('normalizes keyword list',()=>assert.deepEqual(normalizeMetadata({title:' T ',description:' D ',keywords:[' Cat ','cat',''] }),{title:'T',description:'D',keywords:['cat']}));
test('rejects malformed metadata',()=>assert.throws(()=>normalizeMetadata({title:'T',description:'D',keywords:[123]})));
