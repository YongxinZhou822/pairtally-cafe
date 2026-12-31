import assert from 'node:assert/strict';
import {matchRegularDay} from './promotion.mjs';

const day = {price: 400, cost: 150, regularUnits: 100, secondPrice: 200};
const run = change => matchRegularDay({...day, ...change});
assert.deepEqual(run({}), {pairs: 84, drinks: 168, contributionPerPair: 300});
assert.equal(run({secondPrice: 300}).drinks, 126);
assert.equal(run({secondPrice: 0}).drinks, 500);
assert.equal(run({singles: 40}).drinks, 140);
assert.equal(run({extraCost: 2000}).drinks, 180);
assert.equal(run({secondPrice: 0, cost: 250}), null);
assert.equal(run({singles: 100, secondPrice: 0, cost: 250}).pairs, 0);
assert.throws(() => run({price: 4.25}), RangeError);
assert.throws(() => run({regularUnits: 0}), RangeError);
assert.throws(() => run({secondPrice: 401}), RangeError);
console.log('10 promotion checks passed.');
