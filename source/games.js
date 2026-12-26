// Chess, pool and table football side by side. app2.js and crowd.js ask here, and board.js or play.js answers, because you can only sit or stand at one table.
import * as chess from './board.js'; import * as play from './play.js';
export {debug,setup,taken} from './board.js';
export const shown=()=>chess.shown()||play.shown(), holds=chess.holds, aimed=()=>chess.aimed()||play.aimed(), hint=chess.hint, stay=play.hint;
// people face each other across a table, and there E means the game and not a handshake
export const table=()=>play.aimed()||play.on();
export const stand=play.stand;
export function init(n){chess.init(n); play.init(n)}
export function sync(m){chess.sync(m.chess); play.sync(m.play)}
export function lost(){chess.lost(); play.lost()}
export function update(){chess.update(); play.update()}
export function look(free){play.look(free&&!play.on()); chess.look(free&&!play.on()&&!play.aimed())}
export function point(){chess.point(); play.point()}
export const click=(x,y)=>play.click(x,y)||chess.click(x,y), act=()=>play.act()||chess.act(), key=e=>play.key(e)||chess.key(e);
export const hide=()=>play.shown()?play.hide():chess.hide(), press=()=>play.shown()?play.press():chess.press(), step=(x,y)=>play.shown()?play.step(x,y):chess.step(x,y);
