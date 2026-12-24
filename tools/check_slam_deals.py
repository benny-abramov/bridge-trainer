"""Check the Slam bidding lesson's example deals (BID_EXAMPLES in js/learn.js) with the double-dummy
solver: each final contract must take exactly the tricks the lesson says (12 for a small slam, so
the grand slam fails; 13 for a grand slam).

Needs the endplay package:  pip install endplay
Run:  python tools/check_slam_deals.py
"""
from endplay.types import Deal, Denom, Player
from endplay.dds import calc_dd_table

# key: (N, E, S, W as spades.hearts.diamonds.clubs, declarer, strain, tricks)
DEALS = {
    'slam-overview': ('Q4.AKJ75.KQ62.73', '952.T4.983.KT965', 'K863.Q962.A75.A4', 'AJT7.83.JT4.QJ82', 'N', 'H', 12),
    'slam-quant': ('A74.K82.AQ5.KT42', 'T3.9763.873.9865', 'KQ5.AQ4.KJ62.Q73', 'J9862.JT5.T94.AJ', 'S', 'N', 12),
    'slam-cue': ('AKJ65.AQ4.752.KQ', 'T3.JT983.J4.T984', 'Q874.K6.A83.A765', '92.752.KQT96.J32', 'N', 'S', 12),
    'slam-rkcb': ('J4.A863.J52.AJ62', 'T6.52.A964.Q8753', 'AK52.KQJ74.KQ3.4', 'Q9873.T9.T87.KT9', 'S', 'H', 12),
    'slam-splinter': ('AQ864.KJ3.752.A4', '9.T62.AQ983.8765', 'KJ75.A54.6.KQ932', 'T32.Q987.KJT4.JT', 'N', 'S', 12),
    'slam-grand': ('Q954.Q63.AJ2.AK4', '8.T42.T853.J7652', 'AKJ76.AK5.KQ4.83', 'T32.J987.976.QT9', 'N', 'N', 13),
}
DENOM = {'S': Denom.spades, 'H': Denom.hearts, 'D': Denom.diamonds, 'C': Denom.clubs, 'N': Denom.nt}
SEAT = {'N': Player.north, 'S': Player.south}

problems = 0
for key, (n, e, s, w, decl, strain, want) in DEALS.items():
    assert all(len(h.replace('.', '')) == 13 for h in (n, e, s, w)), key
    got = calc_dd_table(Deal(f'N:{n} {e} {s} {w}'))[DENOM[strain], SEAT[decl]]
    ok = got == want
    problems += not ok
    print(f"{key}: {decl} in {strain} takes {got} (want {want}) {'OK' if ok else '*** PROBLEM ***'}")
print('problems:', problems)
