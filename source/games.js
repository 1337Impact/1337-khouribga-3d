// Chess, pool, table football and the PlayStations side by side. app2.js and crowd.js ask here, and board.js, play.js or ps.js answers, because you can only sit or stand at one place.
import * as chess from './board.js'; import * as play from './play.js'; import * as ps from './ps.js'; import * as jukebox from './jukebox.js';
export {debug,setup,taken} from './board.js';
export const shown=()=>chess.shown()||play.shown()||ps.shown(), holds=chess.holds, aimed=()=>chess.aimed()||play.aimed()||ps.aimed(), hint=chess.hint, stay=play.hint;
// people face each other across a table, and there E means the game and not a handshake
export const table=()=>play.aimed()||play.on()||ps.aimed()||ps.shown();
export const stand=play.stand;
export function init(n){chess.init(n); play.init(n); ps.init(n)}
export function sync(m){chess.sync(m.chess); play.sync(m.play); ps.sync(m.ps); jukebox.news(m.tune)}
export function lost(){chess.lost(); play.lost(); ps.lost(); jukebox.lost()}
export function update(){chess.update(); play.update()}   // app2.js runs jukebox.js itself, because music also plays while you sit at an iMac
export function look(free){play.look(free&&!play.on()); chess.look(free&&!play.on()&&!play.aimed()); ps.look(free&&!play.on()&&!play.aimed()&&!chess.aimed()&&!chess.holds())}
export function point(){chess.point(); play.point(); ps.point()}
export const click=(x,y)=>play.click(x,y)||chess.click(x,y)||ps.click(x,y), act=()=>ps.shown()||play.act()||chess.act()||ps.act(), key=e=>ps.key(e)||play.key(e)||chess.key(e);
export const hide=()=>ps.shown()?ps.hide():play.shown()?play.hide():chess.hide(), press=()=>play.shown()?play.press():chess.press(), step=(x,y)=>play.shown()?play.step(x,y):chess.step(x,y);
