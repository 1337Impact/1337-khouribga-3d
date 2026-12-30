// Fly over the campus: a free camera for your own eyes only, to look at the whole site and find your way around.
// Nothing of it goes to the server and the visitor stays where they stand, so nobody else sees the camera, the avatar does not move and no rule of the walk changes.
// T while walking takes off from your eyes; T again, Escape or the pause menu lands. W A S D or the arrows fly, Space rises, Shift sinks, the mouse looks around, the wheel changes the speed.
const MIN=1.5, MAX=48, FIRST=12, SPAN=600, LOW=-3, HIGH=90;   // metres a second: slowest and fastest, the first speed; then how far from the middle the camera may go and how low and high
const MOVE=/^(?:Key[WASD]|Arrow(?:Up|Down|Left|Right)|Space|ShiftLeft|ShiftRight)$/;
let on=false, x=0, y=0, z=0, yaw=0, pitch=0, speed=FIRST; const k={};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const active=()=>on, where=()=>[x,y,z], facing=()=>({yaw,pitch}), speedNow=()=>speed;
// from where the eyes are now, looking the way they look: at is a Vector3, yaw and pitch of the walk
export function take(at,vy,vp){on=true; x=clamp(at.x,-SPAN,SPAN); y=clamp(at.y,LOW,HIGH); z=clamp(at.z,-SPAN,SPAN); yaw=vy; pitch=clamp(vp,-1.55,1.55); speed=FIRST; release()}
export function land(){on=false; release()}
export function release(){for(const c in k)k[c]=false}
// puts the camera where the fly is, in the axes of the walk: rotation order YXZ, looking along -z when yaw is zero
export function eye(cam){cam.position.set(x,y,z); cam.rotation.set(pitch,yaw,0)}
// the mouse. the same metres-free turning as look() in app2.js, a little wider so one can look straight down
export function look(dx,dy,d){yaw-=dx*d; pitch=clamp(pitch-dy*d,-1.55,1.55)}
export function wheel(d){if(!d)return; speed=clamp(speed*(d>0?.85:1.18),MIN,MAX)}
// only the flying keys are ours. true means the key belongs to the fly
export function press(code,down){if(!MOVE.test(code))return false; k[code]=down; return true}
export function tick(dt){const s=Math.sin(yaw), c=Math.cos(yaw), f=(k.KeyW||k.ArrowUp?1:0)-(k.KeyS||k.ArrowDown?1:0), r=(k.KeyD||k.ArrowRight?1:0)-(k.KeyA||k.ArrowLeft?1:0), u=(k.Space?1:0)-(k.ShiftLeft||k.ShiftRight?1:0), l=Math.hypot(f,r), v=speed*dt;
  if(l){x=clamp(x+(f*-s+r*c)/l*v,-SPAN,SPAN); z=clamp(z+(f*-c-r*s)/l*v,-SPAN,SPAN)} y=clamp(y+u*v,LOW,HIGH)}
