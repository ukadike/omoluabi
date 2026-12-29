/* Synthetic UX demonstration. No device APIs, network requests, persistent storage or real publication. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const by = type => state.records.filter(x => x.kind === type);
  const eligible = () => state.records.filter(x => x.saved && x.consent !== 'private' && x.status === 'private');
  const underReview = () => state.records.filter(x => x.status === 'internal_review');
  const publicEligible = () => underReview().filter(x => x.consent === 'review-public');
  const checks = ['source-check', 'risk-check', 'access-check'];
  let state;
  function initial() {
    return { consent: 'private', acknowledged: false, online: false, day: 0, records: [], reviewChecks: [false,false,false] };
  }
  function feedback(message) { $('feedback').textContent = message; }
  function render(message) {
    const records = state.records;
    const saved = records.filter(x => x.saved);
    const review = underReview();
    const published = records.filter(x => x.status === 'public');
    $('connection').textContent = 'Connection: ' + (state.online ? 'Online (simulated)' : 'Offline');
    $('mode').textContent = 'Switch: ' + state.consent;
    $('capture-state').textContent = 'Consent for next interview: ' + (state.acknowledged ? 'Acknowledged' : 'Not acknowledged');
    $('photos').textContent = by('photo').length;
    $('testimonies').textContent = by('testimony').length;
    $('flags').textContent = records.filter(x => x.flagged).length;
    $('queued').textContent = eligible().length;
    $('device-state').textContent = records.length ? 'Day ' + state.day + ' · ' + saved.length + ' locally saved / ' + records.length + ' total' : 'No observations yet.';
    $('audio').disabled = !state.acknowledged;
    $('flag').disabled = !records.length || records[records.length-1].flagged || records[records.length-1].status !== 'private';
    $('save').disabled = !records.some(x => !x.saved);
    $('submit').disabled = !state.online || !eligible().length;
    $('return').disabled = state.day > 0 || !saved.length;
    $('review-summary').textContent = review.length + ' in shared review. ' + published.length + ' approved in simulation.';
    checks.forEach((id,i) => { $(id).disabled = !review.length; $(id).checked = state.reviewChecks[i]; });
    $('hold').disabled = !review.length;
    $('approve').disabled = !publicEligible().length || !state.reviewChecks.every(Boolean);
    $('publication').textContent = 'Simulated publication: ' + published.length + ' public-approved; ' + review.length + ' internal review. No actual publication.';
    $('case-summary').textContent = records.length ? 'Case LAG–001 · ' + records.length + ' synthetic observations. This is a local case summary, not the editor\'s received data.' : 'No simulated records.';
    $('records').replaceChildren();
    for (const record of records) {
      const li = document.createElement('li');
      li.textContent = record.id + ' · Day ' + record.day + ' · ' + record.kind + ' · consent: ' + record.consent + ' · ' + (record.saved ? 'saved' : 'unsaved') + ' · status: ' + record.status + (record.flagged ? ' · flagged' : '') + (record.held ? ' · clarification requested' : '') + ' · location: withheld';
      $('records').append(li);
    }
    $('editor-records').replaceChildren();
    for (const record of records.filter(r => r.status !== 'private' && r.consent !== 'private')) {
      const li = document.createElement('li');
      li.textContent = record.id + ' · ' + record.kind + ' · consent: ' + record.consent + ' · status: ' + record.status + (record.flagged ? ' · flagged' : '') + (record.held ? ' · clarification requested' : '') + ' · location: withheld';
      $('editor-records').append(li);
    }
    if (message) feedback(message);
  }
  function capture(kind) {
    if (kind === 'testimony' && !state.acknowledged) { render('Interview blocked. Acknowledge consent first.'); return; }
    state.records.push({ id: 'LAG-001-' + String(state.records.length+1).padStart(2,'0'), day: state.day, kind, consent: state.consent, status: 'private', saved: false, flagged: false, held: false });
    if (kind === 'testimony') { state.acknowledged = false; $('ack').checked = false; }
    render((kind === 'photo' ? 'Simulated site photo captured' : 'Simulated testimony captured') + '. Consent: ' + state.consent + '. Save locally before review.');
  }
  function reset() {
    state = initial();
    document.querySelector('input[name="consent"][value="private"]').checked = true;
    $('ack').checked = false;
    $('online').checked = false;
    render('Simulation reset. Ready for a fictional field session.');
  }
  document.querySelectorAll('input[name="consent"]').forEach(radio => radio.addEventListener('change', () => {
    state.consent = radio.value; state.acknowledged = false; $('ack').checked = false;
    render('Consent switch: ' + state.consent + '. Existing records unchanged. Confirm permission for the next interview.');
  }));
  $('ack').addEventListener('change', () => { state.acknowledged = $('ack').checked; render(state.acknowledged ? 'Fictional recording permission acknowledged for this interview.' : 'Interview permission not acknowledged.'); });
  $('online').addEventListener('change', () => { state.online = $('online').checked; render(state.online ? 'Connection available in simulation. Saved permitted records can be submitted.' : 'Offline. Continue capturing and saving locally.'); });
  $('photo').addEventListener('click', () => capture('photo'));
  $('audio').addEventListener('click', () => capture('testimony'));
  $('flag').addEventListener('click', () => {
    const last = state.records[state.records.length-1];
    if (!last || last.status !== 'private') return;
    last.flagged = true; last.saved = false;
    render('Latest observation flagged for clarification. Save the updated local record.');
  });
  $('save').addEventListener('click', () => {
    let count = 0;
    for (const r of state.records) if (!r.saved) { r.saved = true; count++; }
    render(count + ' observation(s) saved in simulation. Private records remain local.');
  });
  $('submit').addEventListener('click', () => {
    if (!state.online) return;
    const batch = eligible();
    if (!batch.length) return;
    batch.forEach(r => { r.status = 'internal_review'; });
    state.reviewChecks = [false,false,false];
    render(batch.length + ' permitted record(s) entered simulated internal review. Private-only records were not sent. Review checks are required for this batch.');
  });
  checks.forEach((id,i) => $(id).addEventListener('change', () => {
    if (!underReview().length) return;
    state.reviewChecks[i] = $(id).checked;
    render(state.reviewChecks.every(Boolean) ? 'Human checks acknowledged. Only review-public records can be approved in this simulation.' : 'Review checks incomplete.');
  }));
  $('hold').addEventListener('click', () => {
    underReview().forEach(r => { r.held = true; });
    state.reviewChecks = [false,false,false];
    render('Records held in internal review for clarification. No public release.');
  });
  $('approve').addEventListener('click', () => {
    if (!state.reviewChecks.every(Boolean)) return;
    const batch = publicEligible();
    if (!batch.length) return;
    batch.forEach(r => { r.status = 'public'; r.held = false; });
    state.reviewChecks = [false,false,false];
    render(batch.length + ' eligible record(s) approved in simulation only. Consented-only records remain internal. Private records remain local.');
  });
  $('return').addEventListener('click', () => {
    if (state.day > 0 || !state.records.some(r => r.saved)) return;
    state.day = 30; state.consent = 'private'; state.acknowledged = false;
    document.querySelector('input[name="consent"][value="private"]').checked = true; $('ack').checked = false;
    render('Day 30 follow-up started under the same case. Previously captured records are unchanged. Select fresh consent and capture a new observation.');
  });
  $('reset').addEventListener('click', reset);
  state = initial();
  render();
})();
