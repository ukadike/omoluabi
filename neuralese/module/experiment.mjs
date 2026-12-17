/* SPDX-License-Identifier: Apache-2.0
 * Controlled two-agent experiment; no external model, network or human data. */
export const labels = ["Text note", "Photograph", "Audio clip", "Location reading"];
export const VERSION = "omoluabi-latent-lab/0.1";
function random(seed) {
  let state = seed >>> 0;
  return () => ((state = (Math.imul(1664525, state) + 1013904223) >>> 0) / 4294967296);
}
const argmax = xs => xs.indexOf(Math.max(...xs));
function softmax(xs) {
  const ex = xs.map(v => Math.exp(v - Math.max(...xs)));
  return ex.map(v => v / ex.reduce((a,b) => a+b,0));
}
export function train(seed = 42) {
  if (!Number.isInteger(seed) || seed < 0 || seed > 4294967295) throw Error("Seed must be a 32-bit unsigned integer.");
  const rand = random(seed), n = labels.length, rate = .12, epochs = 500;
  // A sender gets exactly one categorical input; only a two-number vector crosses the channel.
  const encoder = Array.from({length:n}, () => [rand()-.5, rand()-.5]);
  const decoder = Array.from({length:n}, () => [rand()-.5, rand()-.5]);
  const bias = Array(n).fill(0);
  const encode = i => encoder[i].map(Math.tanh);
  const probabilities = vector => softmax(decoder.map((w,k) => w[0]*vector[0]+w[1]*vector[1]+bias[k]));
  for (let e=0; e<epochs; e++) {
    for (let i=0; i<n; i++) {
      const v = encode(i), p = probabilities(v);
      const error = p.map((x,k) => x - Number(k===i));
      const grad = [0,1].map(j => error.reduce((sum,err,k) => sum + err*decoder[k][j],0));
      for(let k=0;k<n;k++) {
        for(let j=0;j<2;j++) decoder[k][j] -= rate*error[k]*v[j];
        bias[k] -= rate*error[k];
      }
      for(let j=0;j<2;j++) encoder[i][j] -= rate*grad[j]*(1-v[j]**2);
    }
  }
  const vectors = labels.map((_,i) => encode(i));
  const predict = vector => {
    const scores = probabilities(vector);
    return {label: labels[argmax(scores)], model_score: Math.max(...scores)};
  };
  return {seed, epochs, vectors, predict};
}
export function experiment(seed, selected) {
  if (!Number.isInteger(selected) || selected < 0 || selected >= labels.length) throw Error("Unknown observation class.");
  const model = train(seed), vector = model.vectors[selected];
  const expected = labels[selected], alternate = (selected+1)%labels.length;
  const original = model.predict(vector), ablated = model.predict([0,0]), swapped = model.predict(model.vectors[alternate]);
  const all = labels.map((label,i) => ({
    expected: label, intact: model.predict(model.vectors[i]).label,
    ablated: model.predict([0,0]).label,
    swapped: model.predict(model.vectors[(i+1)%labels.length]).label
  }));
  const fraction = key => all.filter(row=>row[key]===row.expected).length / all.length;
  return {
    schema_version:"0.1.0", modality:"neuralese", source_status:"synthetic",
    id: globalThis.crypto?.randomUUID?.() ?? "synthetic-"+Date.now()+"-"+seed+"-"+selected,
    captured_at: new Date().toISOString(),
    provenance:{experiment:VERSION, seed, epochs:model.epochs, sender:"toy-encoder", receiver:"toy-decoder",
      channel:"two-dimensional learned latent vector", training_scope:"Four known synthetic classes; no unseen inputs or real reporting data."},
    signal:{encoding:"float64", shape:[2], values:vector},
    interpretation:{expected, predicted:original.label, model_score:original.model_score,
      status: original.label===expected ? "matched_known_input" : "did_not_match",
      limitation:"Model score is not factual confidence. This is a training-class test, not a universal translation."},
    tests:{original, ablated, swapped, swapped_input:labels[alternate], all_classes:all,
      intact_accuracy:fraction("intact"), ablated_accuracy:fraction("ablated"), swapped_accuracy:fraction("swapped")},
    consent:{scope:"synthetic_local_experiment", real_source_data:false},
    release:{status:"private", scope:"local_json_only"},
    accessibility:{text_summary:"For "+expected+", the receiver predicted "+original.label+
      ". With the vector removed it predicted "+ablated.label+"; with an alternate vector it predicted "+swapped.label+"."}
  };
}
export function authorizeLocalExport(record) {
  if (record.source_status!=="synthetic" || record.consent.real_source_data!==false ||
      record.consent.scope!=="synthetic_local_experiment" || record.release.status!=="private") throw Error("Only a private synthetic experiment can be released locally.");
  return {...record, release:{status:"approved_local_export",scope:"local_json_only",approved_at:new Date().toISOString()}};
}
