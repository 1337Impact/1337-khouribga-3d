# The 20 visitors. humans.py reads this file.
# m and f take the height in metres, how much of the dark skin and features goes in (0 to 1), clothes, shoes and hair. top and legs colour the clothes, scarf is a headscarf, beard goes from 0 to 1.
CALM={'mouth/mouth-angles-up':.45}
nose=lambda w,l=0:{**CALM,'nose/nose-scale-horiz-incr' if w>0 else 'nose/nose-scale-horiz-decr':abs(w),'nose/nose-scale-vert-incr' if l>0 else 'nose/nose-scale-vert-decr':abs(l)}
WARM=(.98,.91,.83); TAN=(.93,.83,.73)
CAST=[
 m(1.83,.32,'male_casualsuit02','shoes02','short02',top='#26282c',print=('1337','#f2f2ee'),hairdye='#2a2220',beard=.5,tone=WARM,face={**CALM,'head/head-oval':.4}),
 f(1.63,.30,'male_casualsuit02','shoes01','',scarf='#b98f97',top='#7b4a57',legs='#8b8782',eyes='brownlight',tone=WARM,face={**CALM,'head/head-oval':.5}),
 m(1.95,1,'male_casualsuit04','shoes03','short01',top='#d8a13c',hairdye='#1c1614',muscle=.7,eyes='darkbrown',brows='eyebrow003',beard=.35,face=CALM),
 f(1.55,.12,'female_casualsuit01','shoes04','ponytail01',top='#c9d6cf',hairdye='#4a3022',eyes='green',tone=WARM,face=nose(-.3)),
 m(1.70,.50,'male_casualsuit06','shoes02','culturalibre_hair_05',top='#e6e3dc',hairdye='#2a2220',eyes='darkbrown',weight=.4,glasses=True,face=nose(.15)),
 f(1.74,.92,'female_casualsuit01','shoes03','afro01',top='#e8e2d4',legs='#3a3d44',hairdye='#241a17',eyes='darkbrown',muscle=.6,face=CALM),
 m(1.76,.05,'male_casualsuit01','shoes05','short04',hairdye='#8a6844',eyes='bluegreen',beard=.3,face=nose(-.2,.3)),
 f(1.60,.45,'male_casualsuit02','shoes01','',scarf='#2f4a63',top='#cfc4b0',legs='#2e3138',glasses=True,eyes='darkbrown',weight=.6,face=nose(-.2)),
 m(1.67,.68,'male_casualsuit03','shoes01','short04',hairdye='#2a2220',eyes='darkbrown',weight=.68,muscle=.55,beard=.75,face=CALM),
 f(1.68,.28,'toigo_female_suit','shoes06','long01',hairdye='#3a2419',eyes='brown',tone=WARM,face=CALM),
 m(1.88,.35,'male_elegantsuit01','shoes03','culturalibre_hair_02',hairdye='#77716c',age=58,skinage='middleage',weight=.6,eyes='brown',beard=.4,tone=WARM,face=CALM),
 f(1.52,.72,'female_casualsuit01','shoes02','braid01',hairdye='#201715',top='#b5483f',eyes='darkbrown',face=CALM),
 m(1.79,.86,'male_casualsuit05','shoes04','short01',hairdye='#1d1614',eyes='darkbrown',weight=.35,face=nose(.2)),
 f(1.77,.03,'female_casualsuit01','shoes05','bob02',top='#33507a',legs='#4a4a50',hairdye='#a4553a',eyes='blue',face=nose(-.2)),
 m(1.73,.40,'male_worksuit01','shoes03','short02',hairdye='#4a423d',age=48,skinage='middleage',weight=.65,beard=.9,tone=TAN,face=CALM),
 f(1.65,.60,'male_casualsuit02','shoes06','',scarf='#d9cdb8',top='#3c5a52',legs='#c9c1b2',eyes='darkbrown',face=CALM),
 m(1.91,.12,'male_casualsuit02','shoes02','short04',hairdye='#4b3527',top='#3f6b57',eyes='lightblue',glasses=True,weight=.4,face=CALM),
 f(1.58,1,'female_casualsuit01','shoes03','rehmanpolanski_hair_bun_brown',hairdye='#1f1715',top='#4f9a94',eyes='darkbrown',face=CALM),
 dict(m(1.71,0,'male_casualsuit04','shoes04','culturalibre_hair_05',hairdye='#1d1a1a',top='#8f3f3a',eyes='darkbrown',face=CALM),race=ca(.05,.8)),
 dict(f(1.62,0,'female_casualsuit01','shoes01','toigo_blunt_bob_with_bangs',hairdye='#1e1a1c',top='#e0c9c9',eyes='darkbrown',face=CALM),race=ca(.05,.8)),
]
