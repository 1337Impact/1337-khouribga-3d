# bash pack2.sh            builds the model and the page, reuses the baked light
# bash pack2.sh --bake 64  also bakes the light again (64 samples, about 6 minutes a floor on 4 cores)
# ATLAS=site bash pack2.sh --bake   bakes one part only. the parts are 0 1 2 3 arcade site around town home yard park
# NIGHT=1 bash pack2.sh --bake      bakes the light of the night. do both after a shape changed
# bash pack2.sh --page     only puts the page together again (refuses if the cached model is older than its inputs:
#                          a changed generator input or Blender library - source/lib/lib.blend - needs a full build)
set -e; cd "$(dirname "$0")"; mkdir -p out; PY=${PY:-v/bin/python}
if [ "$1" = "--page" ]; then
  node build_stamp.mjs check || { echo "pack2.sh --page: the cached model is out of date with its inputs (a generator script, source/lib/lib.blend, source/tex, source/light or similar changed) or its outputs are incomplete. Run a full build: bash pack2.sh" >&2; exit 1; }
else
  node build_stamp.mjs clear   # a full build invalidates the stamp until every model output has been written again
  $PY -I mk.py; $PY -I -c "t=open('full.py').read(); open('full.py','w').write(t.replace('OUT=sys.argv[-1]','OUT=sys.argv[1]'))"
  $PY -I full.py out/full > out/log.txt 2>&1 || { tail -8 out/log.txt; exit 1; }
  grep -a "^seats\|^triangles\|^light" out/log.txt || true
fi
if [ "$1" = "--bake" ]; then
  N=${NIGHT:+night_}
  for a in ${ATLAS:-0 1 2 3 arcade site around town home yard park}; do $PY -I bake.py out/full.blend $a ${2:-64} ${3:-2048} > out/bake_$N$a.txt 2>&1 || { tail -5 out/bake_$N$a.txt; exit 1; }; grep -a "^baked\|^mean" out/bake_$N$a.txt; done
  $PY -I light.py out ${ATLAS:-0 1 2 3 arcade site around town home yard park} 2>&1 | grep -a "range\|Error"
fi
[ "$1" = "--page" ] && [ -f out/shell.glb ] || { $PY -I pics.py; node squeeze.mjs; node ground.mjs; }
# only after full.py, pics.py, squeeze.mjs and ground.mjs all succeeded (and every required output exists) is the
# cached model stamped as matching its inputs; a failed or interrupted build leaves no stamp (see build_stamp.mjs)
if [ "$1" != "--page" ]; then node build_stamp.mjs write; fi
ES=./node_modules/.bin/esbuild; [ -x "$ES" ] || ES="npx esbuild"
$ES app2.js --bundle --minify --format=iife --outfile=out/app2.min.js --log-level=error & P1=$!
$ES mac.js --bundle --minify --format=esm --loader:.css=text --outfile=out/mac.min.js --log-level=error & P2=$!   # the desktop of the iMacs, which loads when you come close to one
$ES drive.js --bundle --minify --format=esm --loader:.css=text --outfile=out/drive.min.js --log-level=error & P3=$!   # the cars and how they drive, loads after the furniture
$ES cats.js --bundle --minify --format=esm --outfile=out/cats.min.js --log-level=error & P4=$!   # the cats, load after the cars
$ES ps/main.js --bundle --minify --format=iife --global-name=PS --loader:.css=text --outfile=out/ps.min.js --log-level=error & P5=$!   # the games on the PlayStations, load when somebody plays. not a module, because a browser never forgets a module
wait $P1 && wait $P2 && wait $P3 && wait $P4 && wait $P5
$PY -I page.py
