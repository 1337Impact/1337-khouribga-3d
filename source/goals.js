// Where the road signs stand and where they take you. signs.js draws them, and the server reads this file too, see fair.js, because only a sign may move somebody that far at once.
// plan metres. to: where you land, x, y, z, heading and pitch, like START in app2.js. signs: arrows from top to bottom, tip 1 points right and -1 left when you stand in front, turn tips the arrow away from you. tall: the height of the post
export const GOALS={
  school:{name:'School',hint:'go to the school',color:'#00734f',to:[22,-13.4,0,0,5]},
  dorms:{name:'Dormitory',hint:'go to the dormitory',color:'#3d4bb0',to:[161,-373,0,80,4]}};
export const SIGNS=[
  {x:17.9,y:-59.6,tall:3.12,face:[21.5,-59],arrows:[{goal:'dorms',tip:-1,turn:.3},{goal:'school',tip:1,turn:.1}]},   // on the paving beside the pool, left of START in app2.js
  {x:157.9,y:-373.4,tall:2.62,face:[161,-373],arrows:[{goal:'school',tip:1,turn:.3}]}];
