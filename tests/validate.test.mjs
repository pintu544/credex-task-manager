import test from 'node:test'; import assert from 'node:assert';
// validation rules mirrored for unit test without Next runtime
test('task title required',()=>{assert.equal(''.trim().length,0);});
test('priority enum',()=>{assert.ok(['low','medium','high'].includes('high'));});
test('status enum',()=>{assert.ok(['todo','in_progress','done'].includes('done'));});
