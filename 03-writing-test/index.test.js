import { sum } from './index.js';
import assert from 'node:assert';
import test from 'node:test';

test('Hasil penjumlahan dari A + B = ', () =>{
    const a = 3;
    const b = 7;

    const hasil = sum(a,b);
    assert.equal(hasil,10);
})

