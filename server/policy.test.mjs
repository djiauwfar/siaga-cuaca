import { test } from 'node:test';
import assert from 'node:assert/strict';
import {validate, promptFor} from './policy.mjs';
test('menerima topik yang didukung dan kode cuaca opsional', () => {
  assert.equal(validate({topic:'rain',weatherCode:61}), true);
  assert.equal(validate({topic:'rain',weatherCode:null}), true);
});
test('menolak topik dan kode cuaca yang tidak valid', () => {
  assert.equal(validate({topic:'other',weatherCode:0}), false);
  assert.equal(validate({topic:'rain',weatherCode:100}), false);
  assert.equal(validate({topic:'rain',weatherCode:'61'}), false);
  assert.equal(validate(null), false);
});
test('prompt memuat topik dan konteks cuaca', () => {
  assert.match(promptFor({topic:'rain',weatherCode:61}), /hujan.*61/);
});
