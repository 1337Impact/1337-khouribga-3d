# The bodies and faces of the first 20 characters. humans.py reads this file. Number 21 is Santa, and santa.py makes his. What they wear stands in wear.json, in the same order.
# m and f take the height in metres and how much of the dark skin and features goes in (0 to 1). hairdye is the colour of the eyebrows.
CALM={'mouth/mouth-angles-up':.45}
nose=lambda w,l=0:{**CALM,'nose/nose-scale-horiz-incr' if w>0 else 'nose/nose-scale-horiz-decr':abs(w),'nose/nose-scale-vert-incr' if l>0 else 'nose/nose-scale-vert-decr':abs(l)}
WARM=(.98,.91,.83); TAN=(.93,.83,.73)
CAST=[
 m(1.83,.32,hairdye='#2a2220',tone=WARM,face={**CALM,'head/head-oval':.4}),
 f(1.63,.30,tone=WARM,face={**CALM,'head/head-oval':.5}),
 m(1.95,1,hairdye='#1c1614',muscle=.7,brows='eyebrow003',face=CALM),
 f(1.55,.12,hairdye='#4a3022',tone=WARM,face=nose(-.3)),
 m(1.70,.50,hairdye='#2a2220',weight=.4,face=nose(.15)),
 f(1.74,.92,hairdye='#241a17',muscle=.6,face=CALM),
 m(1.76,.05,hairdye='#8a6844',face=nose(-.2,.3)),
 f(1.60,.45,weight=.6,face=nose(-.2)),
 m(1.67,.68,hairdye='#2a2220',weight=.68,muscle=.55,face=CALM),
 f(1.68,.28,hairdye='#3a2419',tone=WARM,face=CALM),
 m(1.88,.35,hairdye='#77716c',age=58,skinage='middleage',weight=.6,tone=WARM,face=CALM),
 f(1.52,.72,hairdye='#201715',face=CALM),
 m(1.79,.86,hairdye='#1d1614',weight=.35,face=nose(.2)),
 f(1.77,.03,hairdye='#a4553a',face=nose(-.2)),
 m(1.73,.40,hairdye='#4a423d',age=48,skinage='middleage',weight=.65,tone=TAN,face=CALM),
 f(1.65,.60,face=CALM),
 m(1.91,.12,hairdye='#4b3527',weight=.4,face=CALM),
 f(1.58,1,hairdye='#1f1715',face=CALM),
 dict(m(1.71,0,hairdye='#1d1a1a',face=CALM),race=ca(.05,.8)),
 dict(f(1.62,0,hairdye='#1e1a1c',face=CALM),race=ca(.05,.8)),
]
