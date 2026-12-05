// Monophonic YIN-style estimator. No network, no audio recording.
export function estimatePitch(buffer, sampleRate, minHz=180, maxHz=2200) {
  let rms=0, mean=0; for(const v of buffer) mean+=v; mean/=buffer.length;
  for(const v of buffer) rms+=(v-mean)**2; rms=Math.sqrt(rms/buffer.length);
  if(rms<0.007) return null;
  const lo=Math.max(2,Math.floor(sampleRate/maxHz)), hi=Math.min(Math.floor(sampleRate/minHz),Math.floor(buffer.length/2)-1), n=buffer.length-hi;
  const d=new Float64Array(hi+1); let cumulative=0; d[0]=1;
  for(let tau=1;tau<=hi;tau++) { let sum=0; for(let j=0;j<n;j++){const x=buffer[j]-buffer[j+tau];sum+=x*x;} cumulative+=sum;d[tau]=cumulative?sum*tau/cumulative:1; }
  let k=-1; for(let i=lo;i<hi;i++) if(d[i]<0.13){while(i<hi && d[i+1]<d[i]) i++; k=i;break;}
  if(k<0 || d[k]>0.13) return null;
  const a=d[k-1],b=d[k],c=d[k+1]??b, den=a-2*b+c;
  const offset=den?Math.max(-0.5,Math.min(0.5,0.5*(a-c)/den)):0;
  const hz=sampleRate/(k+offset), midi=69+12*Math.log2(hz/440), nearest=Math.round(midi);
  return {hz,midi:nearest,cents:100*(midi-nearest),confidence:1-d[k],rms};
}
export function midiHz(midi){return 440*2**((midi-69)/12);}
export function centsFrom(hz,midi){return 1200*Math.log2(hz/midiHz(midi));}
export const noteName=m=>['Dó','Dó♯','Ré','Ré♯','Mi','Fá','Fá♯','Sol','Sol♯','Lá','Lá♯','Si'][((m%12)+12)%12]+(Math.floor(m/12)-1);
