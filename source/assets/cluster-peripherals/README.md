# Cluster peripherals | Phase 5 local trial

Open Cluster-Peripherals.blend in Blender 4.3.2 or newer. Preview.png is a Cycles render. Both images are packed. The 78 keycaps are individual islands of one mesh. The mouse has a contoured shell and textured wheel detail. Keyboard legend layout is compact US QWERTY. The two JPGs are the game texture sources.

## Integration handoff

Keep d3fda93 frozen. Make an isolated local worktree based on it. Never overwrite the original source/lib/lib.blend with this preview scene. Use a Blender version that reads the existing campus library. In a working copy replace only four mesh datablocks, preserving every other asset and fake users. Verify the original material names and UV convention against export.py and assets.py. Map kb and kb~lo to img:kb:0:0, mouse and mouse~lo to img:mouse:0:0. Keep a reproducible import step after assets.py. Use the supplied JPGs for source/tex/kb.jpg and source/tex/mouse.jpg in that worktree only.

Mesh coordinates are metres. Use raw mesh data with existing furn.py placements exactly once. Do not bake the display objects' location into geometry. Keyboard user side +X, mouse buttons -X. The plane, pad, camera and lights are studio helpers only. Use kb (2252 triangles) and mouse (428) nearby, kb~lo (68) and mouse~lo (76) at distance. Do not instantiate each key separately.

Use locked dependencies and run a full build. Confirm texture orientation, legends at seated distance, contact, pad edge, cable clearance, iMac login, seat entry/exit, LOD switching and frame cost on the generated site. Compare against the Phase 4 baseline with matched views and preserve all architecture and color choices. No GitHub action. This prototype has been rendered in Blender only.

## Optional regeneration

Run python textures.py (Pillow and DejaVu Sans) then blender -b -P make.py from a new empty working directory containing the two scripts. Both scripts write into that directory and can overwrite generated outputs. Change the font path for Windows. No regeneration is required to use the supplied model.
