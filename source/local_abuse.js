// Only high-confidence insults. Leave ambiguous words (kelb, 7mar, etc.)
// and exclamations to Jev. Match whole tokens, including Arabic boundaries.
function normalize(text){
  return text.normalize('NFKD').toLowerCase().replace(/[\p{M}ـ]/gu,'')
    .replace(/[^\p{L}\p{N}]+/gu,' ').trim().replace(/(.)\1+/gu,'$1');
}
const phrases=[
  'sir t9wed','sir tqawed','sir t9awd','sir t9wd','sir tgawed','sir t7wa','سير تقود','سير تحوى',
  'layn3el din mok','layn3l din mok','la yn3l dinmook','l3n din mok','n3el tasiltk','n3el waldik','الله ينعل دين مك','نعل طاسيلتك','نعل والديك',
  'nik mok','nik omok','7wa mok','kss mok','ksmk','tbon mok','tboun mok','tabon mok','نيك مك','حوا مك','كس مك','طبون مك',
  'wld l97ba','weld l97ba','wld l9hba','wld lqhba','bnt l9hba','bnt lqahba','ولد القحبة','بنت القحبة',
  '9e7ba','97ba','9hba','qahba','kahba','قحبة','شرموطة','chermouta','sharmota',
  'bghit n7wik','bghit nhwik','ghadi nnikek','mos zbi','mes zebbi','mss zbi','بغيت نحويك','غادي ننيكك','مص زبي',
  'kol lkhra','kol khra','wjeh lkhra','sed krek','كول الخرا','وجه الخرا','سد كرك',
  'nique ta mère','fils de pute','go fuck yourself','i want to fuck you','i wanna fuck you'
];
// A compact spelling also catches punctuation and spaces inserted between letters.
const forms=phrases.map(normalize).flatMap(s=>[s,s.replaceAll(' ','')]);
const insults=new RegExp('(?:^| )('+[...new Set(forms)].join('|')+')(?: |$)','u');
const standalone=new Set([...forms,'fuckyou','fucku','zbi','zebi','زبي','قلاوي','9lawi','زامل','zamel','zaml']);
export function localAbuse(text){
  const clean=normalize(text);
  return insults.test(clean)||standalone.has(clean.replaceAll(' ',''));
}
