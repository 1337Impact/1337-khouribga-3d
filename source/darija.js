// What the guard, the cook and the member of staff of the bocal say in Moroccan Darija, in French letters. lang.js decides who reads it. Change the words here freely.
// GUARD and COOK follow TALK in staff.js: the same names, first the line and then its answers in the same order. Where an answer leads stands only in staff.js. test_staff.mjs checks that nothing is missing.
const BACK='Nsowlek 3la 7aja khra', END='Safi, chokran';
export const TALK={
  guard:{
    hi:['Salam, marhba bik f 1337! Chno khassek?','Fin nl9a chi 7aja?','Wach khassni badge?','Chno ndir hna?','Walo, chokran'],
    where:['Goul liya, 3lach kat9elleb?',"L'iMacat",'Chi makla','Tomobilat',"L'bocal"],
    macs:["Sir nichan l l'ascenseur. Les clusters f l'étage 1, 2 o 3.",BACK,END],
    food:["La cantine f l'bab li 3la lisser mnin katdkhel. Sellem liya 3la tebbakh!",BACK,END],
    cars:["Ched l'ascenseur o brek 3la P. Khoud li 3ejbatek, ghir rje3ha s7i7a.",'O ila ma rje3thach?',BACK,END],
    crash:['Ana ma cheft walo, walakin kansalek 9ahwa.',BACK,END],
    bocal:["L'étage 3. Dak sseyed li lfo9 dima m3esseb. Ana ma goult walo, hah!",BACK,END],
    badge:["La, l'biban kayt7ello bo7dhom. Ana hna ghir décor.",'O chno katdir nhar kamel?',BACK,END],
    job:["Kanmchi 7etta l l'bureau, o kanrje3. Khass chi wa7ed ydirha!",BACK,END],
    fun:['L3eb chess, sog tomobil, l3eb m3a l9tot. Kayn 7etta li kaycoder!','Fin nl3eb chess?','Fin l9tot?',BACK,END],
    chess:["F les playgrounds, l'étage 1 o 2. Gles o tsenna chi wa7ed yji yl3eb m3ak.",BACK,END],
    cats:['Ldakhel, lberra, fin ma bghaw. 9erreb b chwiya o ghadi ykhelliwk tmelles 3lihom.',BACK,END],
    bye:["Nhar zwin! O bla jra f l'hall."]},
  cook:{
    hi:['Ahlan ahlan! Kliti chi 7aja lyoum?',"Chno kayn f l'menu?",'Fin nl9a chi 9ahwa?',"Kif dayra l'khedma?",'Ah kliti, chokran'],
    menu:["Nhar jem3a kesksou. L'iyam lakhrin, surprise!",'Surprise liya ana?','N9der nakol daba?',BACK,END],
    surprise:['Liya o lik. 7etta n7ell tellaja 3ad n3ref.',BACK,END],
    now:['Mazal, baqi 3la l3afya. Daba dabber rassek m3a la machine dyal snacks.','Fin kayna?',BACK,END],
    coffee:["Les machines f l7it lekher, mor l'bar sfer. L9ahwa b derhem.",BACK,END],
    job:['Bouta we7da o medrasa kamla. Nta lprogrammeur, 7seb nta!','Chi nasi7a?','Wach kaydkhlo l9tot l hna?',BACK,END],
    advice:['Koul 9bel ma tdebugger. N3es 9bel ma tpushi.',BACK,END],
    cat:["We7da fihom. 7afda l'horaire dyali 7sen mennek.",BACK,END],
    bye:['Mnin yjik jou3, rje3 3endi!']}};
// the same lists in the same order as BOCAL in npc.js
export const BOCAL={
  hello:["Badge? Fin l'badge dyalek?","L'bocal ghir l staff. Yallah, bslama.","Wach 9riti l'subject? La, ma 9ritihch.",'Sowel li 7dak. Machi ana.',"Bla makla 7da l'iMacat!",'Rani mechghoul. Ana wa7ed mohim.',"L'korsi dyalek. Rej3o l blasto.",'Hadik 9ahwa? Hna?!'],
  ouch:['Wa chnooo?!','Hadi fiha TIG!',"L'hoodie dyali!","Ghadi nsedd lik l'compte!",'Wach 3arefni chkoun ana?!','Black hole lik!'],
  down:['Bghit... chi 9ahwa...'], up:['Hadchi ghadi nketbo f rapport.'],
  help:['Safi, baraka! Ana ghadi!','Sécurité! A SÉCURITÉ!','Baraka ma tab3ni!',"Ghadi n3eyet l l'bocal! Ana HOWA l'bocal!","Chi wa7ed ysedd lih l'compte!"], safe:['Pff. Mcha b7alo.']};
