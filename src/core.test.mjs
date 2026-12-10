import {transition} from './core.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
test('appointment workflow',()=>{assert.equal(transition('scheduled','checked-in'),'checked-in');assert.throws(()=>transition('completed','scheduled'));});
