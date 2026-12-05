import assert from 'node:assert/strict';import {estimatePitch,midiHz} from './pitch.mjs';
for(const sr of [44100,48000])for(const m of [60,62,64,67,69,72,74,76,77,79,81,83,84,86]){const f=midiHz(m),a=Float32Array.from({length:4096},(_,i)=>.35*Math.sin(2*Math.PI*f*i/sr)+.15*Math.sin(4*Math.PI*f*i/sr)+.05*Math.sin(6*Math.PI*f*i/sr));const p=estimatePitch(a,sr,230,2200);assert(p&&p.midi===m);assert(Math.abs(p.cents)<3);}
assert.equal(estimatePitch(new Float32Array(4096),48000),null);console.log('OK: 28 notas sintetizadas e silêncio.');
