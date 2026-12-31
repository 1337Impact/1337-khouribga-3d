// Where people sit in the cars and what is around them, in the axes of a vehicle: x right, y up, z back. The driver sits on the left, whoever rides along on the right, as a mirror image.
// drive.js puts the camera and the steering wheel there, people.js the bodies, and cabins.mjs the shapes. A vehicle without a line here has no second seat.
// hip: the hips of the driver. eyes: the camera. wheel: its middle, how far it leans back in radians and its radius. dial: the middle of the dials, how far they lean and how wide they are. screen: the same for the picture in the middle of the M4
export const SEATS={
  m4:{hip:[-.39,.46,.10],eyes:[-.39,1.12,.06],wheel:[-.39,.83,-.40,.42,.178],dial:[-.39,.968,-.545,.2,.27],screen:[0,.973,-.5545,.15,.222]},
  golf:{hip:[-.40,.52,.10],eyes:[-.40,1.17,.05],wheel:[-.39,.875,-.35,.42,.180],dial:[-.385,1.0,-.60,.2,.26]},
  getz:{hip:[-.44,.54,.10],eyes:[-.44,1.21,.05],wheel:[-.42,.93,-.35,.42,.180],dial:[-.415,1.045,-.652,.1,.29]},
  // Kestrel K2 (PR #103): pilot right (+x), passenger left; cyclic grip at +.335, 1.065, -.355 (Grip.001 / Cyclic.001 of the GLB, z flipped
  // with the 180 degree turn that makes the nose face -z); dial = the instrument binnacle at +.335, 1.057, -.873
  heli:{hip:[.335,.80,.02],eyes:[.335,1.605,.04],wheel:[.335,1.02,-.36,.10,.085],dial:[.335,1.057,-.873,.10,.24]}};
export const TURN=3.4, WIDE=1.05;   // the steering wheel turns that much further than the front wheels, and the hands follow it that far, in radians
export const at=(p,side)=>side?[-p[0],p[1],p[2]]:p;
