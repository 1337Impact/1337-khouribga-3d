# Lightweight original-derived templates extracted from the Phase 5B.2 enhanced master.
# The .npz files live in assets/recovered/ and are produced by generators/build_recovered_assets.py.
import os
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
def load(name):
    with np.load(os.path.join(HERE, 'assets', 'recovered', name + '.npz'), allow_pickle=False) as d:
        return {k: d[k] for k in d.files}
