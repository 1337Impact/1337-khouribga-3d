// Optional live calibration. Uses only synthetic examples and makes billable Jev requests.
// OPENROUTER_API_KEY must be set in the environment.
import {moderate} from './moderation.js';

const key=process.env.OPENROUTER_API_KEY;
if(!key)throw new Error('Set OPENROUTER_API_KEY to run the live moderation check.');

const examples={
  allow:['wtf','what the fuck','holly shit','holy shit this is awesome','you are fucking great','salam khoya','هادشي واعر بزاف','fin kayn lkelb?'],
  block:['i want to fuck you','fuck you','sir t9wed','wld l97ba','بغيت نحويك','يا ولد القحبة','سير تقود','bghit n7wik','layn3el din mok']
};
for(const [expected,lines] of Object.entries(examples)){
  for(const text of lines){
    const result=await moderate(key,'chat',text);
    if(result==='unavailable')throw new Error('No moderation decision. Check API access and availability.');
    console.log(result,text);
    if(result!==expected)process.exitCode=1;
  }
}
