// The four fighters. They play in Atlas Fighters and, with small bodies, in Rooftop Rumble. A letter in a head is a colour of its key: k line, h H j hair, s l d skin, w e eye, a A D cloth.
import {Pic,once} from './pix.js';
const skin=(s,l,d)=>({s,l,d});
const HEADS={
koda:['....kkkkkkk.....','..kkhhHHhhhkk...','.khhHHHhhhhhhk..','khhHHhhhhhhhhhk.','khhhhhhhhhhhhhk.','kaaAAAAAAAaaaak.','kDaaaaaaaaaaaak.','khjssssssssllsk.','khjdskkkssskkk..','kjddsswesssweek.','kjddsswesssweek.','.kjdsssssssslsk.','..kddssssssssk..','..kkddsskkksk...','....kdddssskk...','.....kkkkkk.....'],
roxa:['....kkkkkkkk....','..kkhhhHHHhhk...','.khhhHHHHhhhhk..','khhhHHhhhhhhhhk.','khhhhhhhhhhhhhk.','khhhhjsshhsshhk.','khhhjsssshssssk.','khhjssssssssllk.','khhjdskkssskksk.','khjddswessswesk.','khjddswesssweek.','.kjddsssssssssk.','..kjdasssssask..','...kddssmmmsk...','....kdddsssk....','.....kkkkkk.....'],
titan:['.....kkkkkk.....','...kkaaAAAAkk...','..kaaaAAAAaaaak.','.kaaaaaaaaakkkk.','.kaaaaaaaakwwAk.','kaaaaaaaaakwwAk.','kDDDDDDDDDDkkkkk','kkkkkkkkkkkkkkk.','.kjdskkkkskkkk..','.kjddsswesssweek','.kjjdssssssssllk','.kjjhhsssssssssk','.kjhhhhhhhhhhhk.','..khhhHhkkkhhhk.','...kkhhHHhhhkk..','.....kkkkkkk....'],
mira:['.....kkkkkk.....','...kkaaaAAAkk...','..kaaaaAAAAAak..','.kaaaaaaaaAaaak.','.kaaaaaaaaaaaaak','kDaaaaaaaaaaaaak','kDaaaDsssssslllk','kDaaDsskkssskkk.','kDaaDsswesssweek','kDaaDdswesssweek','kDaaDDaaaaaaaaak','.kDaaaaaaaaaAAk.','.kDDaaaaaaaaaak.','..kkDDaaaaaaak..','....kkDDDDkkk...','......kkkk......']};
export const CAST=[
 {id:'koda',name:'KODA',head:HEADS.koda,key:{k:'#1c1430',h:'#4a3040',H:'#7a5058',j:'#2e1c34',...skin('#e8a878','#ffd0a0','#b87058'),w:'#ffffff',e:'#241838',a:'#2f7fe8',A:'#7cc0ff',D:'#1c4aa8'},top:'#e9eef8',arm:'#e9eef8',skin:'#e8a878',hand:'#2f7fe8',leg:'#e9eef8',shin:'#e9eef8',foot:'#e8a878',belt:'#2f7fe8',vest:'#c4cfe6',far:{'#e9eef8':'#a9b4d4','#e8a878':'#b87a62','#2f7fe8':'#2358a8'},
  run:1.55,hop:4.6,power:1,life:100,special:'ball',glow:'#7cc0ff',alt:{top:'#3c4258',arm:'#3c4258',leg:'#3c4258',shin:'#3c4258',vest:'#2a2e42',far:{'#3c4258':'#282c3e','#e8a878':'#b87a62','#2f7fe8':'#2358a8'}}},
 {id:'roxa',name:'ROXA',head:HEADS.roxa,key:{k:'#24102c',h:'#c8322c',H:'#ff7a4a',j:'#8a1c34',...skin('#f2b890','#ffdcb8','#c47c64'),w:'#ffffff',e:'#1c3c30',m:'#b03048',a:'#ff9a8a',A:'#ffb8a0',D:'#c05060'},top:'#f7a823',arm:'#f2b890',skin:'#f2b890',hand:'#d8342c',leg:'#2c2f4c',shin:'#f2b890',foot:'#d8342c',belt:'#d8342c',far:{'#f2b890':'#c08068','#2c2f4c':'#1e2036','#d8342c':'#96202c'},tail:{c:'#c8322c',n:5},
  run:1.8,hop:4.9,power:.92,life:95,special:'rise',glow:'#ffb347',alt:{top:'#8a58d8',leg:'#ece6f4',far:{'#f2b890':'#c08068','#ece6f4':'#b0a8c8','#d8342c':'#96202c'}}},
 {id:'titan',name:'TITAN',head:HEADS.titan,key:{k:'#1c1420',h:'#5c3a24',H:'#8a5c34',j:'#3c2418',...skin('#c98a5c','#eab484','#96583c'),w:'#ffffff',e:'#241820',a:'#f2c21c',A:'#fff08a',D:'#b07c10'},top:'#e0641c',arm:'#c98a5c',skin:'#c98a5c',hand:'#6a5a50',leg:'#3a4a6c',shin:'#3a4a6c',foot:'#5c3c28',belt:'#33261f',vest:'#ffd23c',far:{'#c98a5c':'#955c40','#3a4a6c':'#28344e','#6a5a50':'#4a3e38','#5c3c28':'#40281c'},big:1.28,
  run:1.2,hop:4.2,power:1.25,life:120,special:'charge',glow:'#ffd23c',alt:{top:'#3c9c5c',leg:'#7c6448',shin:'#7c6448',far:{'#c98a5c':'#955c40','#7c6448':'#54442f','#6a5a50':'#4a3e38','#5c3c28':'#40281c'}}},
 {id:'mira',name:'MIRA',head:HEADS.mira,key:{k:'#10182c',...skin('#dc9c70','#ffc898','#a86850'),w:'#ffffff',e:'#10182c',a:'#1fa58c',A:'#6fe0b8',D:'#12665f'},top:'#1c5c68',arm:'#1c5c68',fore:'#6b7488',skin:'#dc9c70',hand:'#dc9c70',leg:'#16404c',shin:'#6b7488',foot:'#142c38',belt:'#f0e6c8',far:{'#1c5c68':'#123e4a','#16404c':'#0e2c38','#dc9c70':'#a06a50','#6b7488':'#4a5268'},tail:{c:'#1fa58c',n:6},
  run:2.05,hop:5.1,power:.82,life:88,special:'dash',glow:'#6fe0b8',alt:{top:'#8c2c4c',arm:'#8c2c4c',leg:'#5c1c3c',far:{'#8c2c4c':'#5c1c34','#5c1c3c':'#3c1028','#dc9c70':'#a06a50','#6b7488':'#4a5268'}}}];
// two times the same one: the second wears something else
for(const w of CAST.slice())CAST.push({...w,...w.alt,id:w.id+'2'});
// only the head, for the bars and the lives
export const face=w=>once('face|'+w.id,()=>new Pic(16,16).art(0,0,w.head,w.key).canvas());
// ---------------------------------------------------------------- how a body stands, see figure() in pix.js
export const POSE={
 idle0:[8,0, 32,128, 26,140, 26,-10, -20,-34], idle1:[10,0, 30,122, 24,134, 30,-14, -23,-40], 
 walk0:[8,0, 32,126, 24,138, 34,4, -26,-46], walk1:[9,0, 30,124, 26,138, 12,-6, -4,-54], walk2:[8,0, 34,128, 22,136, -18,-36, 26,-4], walk3:[9,0, 32,126, 24,138, 2,-48, 12,-8],
 run0:[20,0, -40,40, 50,130, 52,6, -34,-62], run1:[22,0, 0,80, 20,100, 16,-14, 10,-84], run2:[20,0, 50,130, -40,40, -34,-62, 52,6], run3:[22,0, 20,100, 0,80, 10,-84, 16,-14],
 crouch:[20,0, 40,132, 30,140, 78,-34, 46,-78], block:[-6,0, 62,164, 48,168, 24,-6, -22,-34], cblock:[10,0, 66,166, 52,170, 78,-34, 46,-78],
 up:[6,0, 70,150, -20,60, 72,-40, 18,-66], down:[2,0, 120,150, -70,-20, 34,-22, -8,-50],
 punch0:[0,0, -30,110, 40,140, 28,-8, -24,-36], punch1:[18,2, 86,90, 0,120, 40,2, -34,-40,3], punch2:[14,2, 66,104, 14,130, 36,-4, -30,-38,2],
 kick0:[-4,0, 40,130, 10,100, 86,-20, -6,-14], kick1:[-24,-2, 30,110, -40,30, 104,98, 4,-6,2], kick2:[-10,0, 36,120, -10,80, 78,20, 0,-12],
 cpunch0:[14,0, 0,120, 30,140, 78,-34, 46,-78], cpunch1:[24,2, 84,88, 10,120, 82,-30, 40,-80,2],
 sweep0:[4,0, 40,120, -30,20, 70,-20, 60,-78], sweep1:[-16,0, 40,110, -40,-10, 84,82, 66,-84,2],
 apunch:[24,2, 54,58, -20,80, 60,-50, 24,-70], akick:[4,0, 30,120, -50,20, 66,62, 44,-84],
 hit0:[-16,-8, 10,70, -20,40, 22,-4, -18,-32], hit1:[-24,-12, -10,40, -40,0, 26,0, -14,-30,-2], chit:[-4,-8, 10,80, -10,50, 78,-34, 46,-78],
 fall0:[-48,-10, 60,100, 100,130, 70,40, 40,10,0,20], fall1:[-78,-8, 120,150, 150,170, 96,70, 76,40,0,12], lie:[-90,0, 160,170, 190,180, 90,86, 88,92,0,4],
 rise0:[14,0, 30,80, 20,60, 74,-40, 50,-80], win0:[0,0, 168,176, 20,60, 8,-2, -10,-14], win1:[0,2, 160,184, 24,70, 8,-2, -10,-14],
 cast0:[-8,0, -30,60, -50,30, 24,-10, -24,-36], cast1:[18,2, 84,92, 78,98, 42,2, -34,-42,3], upper0:[26,0, 0,90, 20,120, 76,-34, 44,-78], upper1:[-6,-4, 172,178, -20,40, 66,-50, -2,-46],
 charge0:[34,0, 30,150, -40,20, 54,6, -36,-64], charge1:[36,0, 34,152, -30,30, 14,-16, 10,-84], dash:[56,4, -64,-72, -78,-84, 66,20, -50,-66]};
export const pose=n=>POSE[n]??POSE.idle0;
