import assert from "node:assert/strict";
import {train, experiment, authorizeLocalExport, labels} from "./experiment.mjs";
for (const seed of [0,1,42,2026,4294967295]) {
  const model = train(seed);
  for (let i=0;i<labels.length;i++) {
    const record = experiment(seed,i);
    assert.deepEqual(record.signal.values,model.vectors[i]);
    assert.equal(record.interpretation.predicted,labels[i]);
    assert.equal(record.tests.intact_accuracy,1);
    assert.equal(record.tests.ablated_accuracy,.25);
    assert.equal(record.tests.swapped_accuracy,0);
    assert.equal(record.tests.swapped.label,labels[(i+1)%labels.length]);
    assert.equal(record.release.status,"private");
    assert.equal(authorizeLocalExport(record).release.status,"approved_local_export");
    assert.equal(record.release.status,"private");
    assert.throws(()=>authorizeLocalExport({...record,source_status:"source"}));
  }
}
assert.throws(()=>train(-1));
assert.throws(()=>experiment(42,4));
console.log("20 experiments passed: intact, ablated, swapped, deterministic vectors, release guard.");
