"""Check the Defense lesson's sample deals with the double-dummy solver (DDS, via endplay).

For each deal: check the 52 cards, play the cards up to the key decision, then print the defense's
total tricks (tricks already won + the best from there) for every legal card. The "right" cards
must beat the contract and the "wrong" ones must let it make. The deals are described in
docs/plans/defense-tutorials.md (section 8).

Needs the endplay package:   python -m pip install endplay
Run from the project folder: python tools/check_defense_deals.py [part of a name ...]
"""
import sys
from endplay.types import Deal, Card, Player, Denom
from endplay.dds import solve_board

SEATS = 'NESW'
RANKS = '23456789TJQKA'

def parse_hand(s):
    out = []
    for part, suit in zip(s.split('.'), 'SHDC'):
        for r in part:
            out.append(suit + r)
    return out

def check(h):
    hands = dict(zip(SEATS, h['deal']))
    cards = {}
    for seat, hs in hands.items():
        cs = parse_hand(hs)
        assert len(cs) == 13, f"{h['name']}: {seat} has {len(cs)} cards"
        for c in cs:
            assert c not in cards, f"{h['name']}: {c} twice ({cards[c]} and {seat})"
            cards[c] = seat
    assert len(cards) == 52
    trump = h['trump']
    pbn = 'N:' + ' '.join(hands[s] for s in SEATS)
    d = Deal(pbn)
    d.trump = {'S': Denom.spades, 'H': Denom.hearts, 'D': Denom.diamonds, 'C': Denom.clubs, 'N': Denom.nt}[trump]
    d.first = Player.find(h['leader'])
    declarer_side = set('NS') if h.get('declarer', 'S') in 'NS' else set('EW')
    need = h['need']  # tricks the defense needs
    # play the prefix, tracking who wins each trick
    seat = h['leader']
    trick = []
    def_won = 0
    held = {s: parse_hand(hands[s]) for s in SEATS}
    for c in h['prefix']:
        assert c in held[seat], f"{h['name']}: {seat} doesn't hold {c}"
        if trick:
            led = trick[0][1][0]
            if c[0] != led:
                assert not any(x[0] == led for x in held[seat]), f"{h['name']}: {seat} revokes with {c}"
        held[seat].remove(c)
        d.play(Card(c))
        trick.append((seat, c))
        if len(trick) == 4:
            led = trick[0][1][0]
            def key(t):
                s, cc = t
                return (cc[0] == trump) * 100 + (cc[0] == led) * 50 + RANKS.index(cc[1])
            win = max(trick, key=key)[0]
            if win not in declarer_side:
                def_won += 1
            seat = win
            trick = []
        else:
            seat = SEATS[(SEATS.index(seat) + 1) % 4]
    remaining = sum(len(v) for v in held.values()) // 4 + (1 if trick else 0)
    # remaining tricks counted from the current trick
    rem_tricks = len(held['N']) + (1 if any(s == 'N' for s, _ in trick) else 0)
    to_move_def = seat not in declarer_side
    for c in h.get('right', []) + h.get('wrong', []):
        assert c in held[seat], f"{h['name']}: {seat} doesn't hold {c} (right/wrong)"
    res = []
    for card, tricks in solve_board(d):
        cs = str(card)
        cs = {'\u2660': 'S', '\u2665': 'H', '\u2666': 'D', '\u2663': 'C'}.get(cs[0], cs[0]) + cs[1:].replace('10', 'T')
        defense = tricks if to_move_def else rem_tricks - tricks
        res.append((cs, def_won + defense))
    res.sort(key=lambda x: -x[1])
    print(f"== {h['name']}: {seat} to play, defense needs {need}")
    for cs, t in res:
        mark = 'beats it' if t >= need else 'makes'
        tag = ''
        if cs in h.get('right', []): tag = '  <- right'
        if cs in h.get('wrong', []): tag = '  <- wrong'
        print(f"   {cs}: defense {t}  ({mark}){tag}")
    ok = all(t >= need for cs, t in res if cs in h.get('right', [])) and \
         all(t < need for cs, t in res if cs in h.get('wrong', []))
    print('   OK' if ok else '   *** PROBLEM ***')
    return ok

# deal = [N, E, S, W] as spades.hearts.diamonds.clubs
HANDS = [
  dict(name='overview: cash out (4S)', trump='S', leader='W', need=4,
       deal=['QT4.863.K5.AKQJ2', '86.J952.AQ32.T74', 'AKJ952.74.874.63', '73.AKQT.JT96.985'],
       prefix=['HA', 'H3', 'H2', 'H4', 'HK', 'H6', 'H5', 'H7'], right=['DJ'], wrong=['HQ', 'HT', 'S7']),
  dict(name='lead-nt: lead your long suit (3NT)', trump='N', leader='W', need=5,
       deal=['K74.A76.KQJT5.83', 'QT8.852.864.JT74', 'AJ52.43.92.AKQ52', '963.KQJT9.A73.96'],
       prefix=[], right=['HK'], wrong=['S9', 'C9', 'D3']),
  dict(name='lead-suit: singleton (4H)', trump='H', leader='W', need=4,
       deal=['JT9.Q964.J43.KQ5', '43.72.752.AJT973', 'Q8.AKJT5.AKQ.864', 'AK7652.83.T986.2'],
       prefix=[], right=['C2'], wrong=['DT', 'H8']),
  dict(name="lead-auction: partner's overcall (3NT)", trump='N', leader='W', need=5,
       deal=['752.A4.AKQJ3.864', 'AKQT6.95.T42.QT5', 'J93.K863.75.AK72', '84.QJT72.986.J93'],
       prefix=[], right=['S8', 'S4'], wrong=['HQ']),
  dict(name='second hand low (4S)', trump='S', leader='W', need=4,
       deal=['T43.T975.Q62.KQJ', '962.J32.JT84.AT3', 'AKQJ5.KQ.K73.942', '87.A864.A95.8765'],
       prefix=['S8', 'S3', 'S2', 'SJ', 'SA', 'S7', 'S4', 'S6', 'SK', 'C5', 'ST', 'S9', 'D3'], right=['D5', 'D9'], wrong=['DA']),
  dict(name='third hand high (3NT)', trump='N', leader='W', need=5,
       deal=['853.K74.KQJT9.73', 'K94.653.A32.Q864', 'AJ.AQ82.654.AK52', 'QT762.JT9.87.JT9'],
       prefix=['S6', 'S3'], right=['SK'], wrong=['S9', 'S4']),
  dict(name='cover an honor with an honor (4S)', trump='S', leader='W', need=4,
       deal=['T43.T975.A64.KQ9', '962.J32.JT95.AT3', 'AKQJ5.KQ.Q83.J42', '87.A864.K72.8765'],
       prefix=['S8', 'S3', 'S2', 'SJ', 'DQ'], right=['DK'], wrong=['D2', 'D7']),
  dict(name='def-holdup: East holds up the ace (3NT)', trump='N', leader='W', need=5,
       deal=['752.863.KQJT9.42', '863.742.A52.QJT9', 'AK4.AK5.63.AK765', 'QJT9.QJT9.874.83'],
       prefix=['HQ', 'H3', 'H2', 'HA', 'D6', 'D4', 'DK'], right=['D2', 'D5'], wrong=['DA']),
  dict(name='unblock: overtake to unblock (3NT)', trump='N', leader='W', need=5,
       deal=['KJ52.972.643.AK5', 'T963.A4.JT98.T84', 'AQ7.853.AKQ.QJ32', '84.KQJT6.752.976'],
       prefix=['HK', 'H2'], right=['HA'], wrong=['H4']),
  dict(name='attitude: continue the encouraged suit (4S)', trump='S', leader='W', need=4,
       deal=['K84.865.AKQJ2.73', '532.Q92.543.AT62', 'AQJT9.JT3.6.KQJ4', '76.AK74.T987.985'],
       prefix=['HA', 'H5', 'H9', 'H3'], right=['HK', 'H4'], wrong=['S7', 'DT']),
  dict(name='count: take the ace at the right time (3NT)', trump='N', leader='W', need=5,
       deal=['752.863.KQJT9.42', '863.742.52.QJT95', 'AK4.AK5.643.AK76', 'QJT9.QJT9.A87.83'],
       prefix=['SQ', 'S2', 'S3', 'SA', 'D3', 'D7', 'D9', 'D5', 'H3', 'H2', 'HA', 'HJ', 'D4'], right=['D8'], wrong=['DA']),
  dict(name='suit preference: return the suit partner asks for (4S)', trump='S', leader='W', need=4,
       deal=['T94.QJT.KQJT.K63', '83.A7.532.AQJT98', 'AKQJ5.K9.A64.754', '762.865432.987.2'],
       prefix=['C2', 'C3', 'C8', 'C4', 'CJ', 'C5', 'S2', 'C6'], right=['H2', 'H8'], wrong=['D9', 'D7']),
  dict(name="discards: partner's signals point to the switch (3NT)", trump='N', leader='W', need=5,
       deal=['732.K65.K54.J543', '9865.J32.AQJ76.2', 'AK4.AQ74.32.KQT6', 'QJT.T98.T98.A987'],
       prefix=['SQ', 'S2', 'S5', 'SA', 'CK', 'C7', 'C3', 'C2', 'CQ', 'C8', 'C4', 'H2', 'CT', 'CA', 'C5', 'H3'], right=['DT', 'D9', 'D8'], wrong=['HT', 'H9', 'H8', 'SJ', 'ST']),
  dict(name='count-hcp: place the missing ace (4S)', trump='S', leader='W', need=4,
       deal=['KJ3.754.KQJT9.K6', '42.T982.654.AQJ2', 'AQT987.A6.32.874', '65.KQJ3.A87.T953'],
       prefix=['HK', 'H4', 'H2', 'HA', 'SA', 'S5', 'S3', 'S2', 'SQ', 'S6', 'SJ', 'S4', 'D2', 'DA', 'D9', 'D4'],
       right=['CT', 'C3', 'HJ'], wrong=['D8', 'D7']),
  dict(name='count-tricks: defend passively (4S)', trump='S', leader='W', need=4,
       deal=['Q84.J53.Q654.765', '32.QT92.JT98.JT3', 'AKJT9.76.AK3.AQ4', '765.AK84.72.K982'],
       prefix=['HA', 'H3', 'H2', 'H6', 'HK', 'H5', 'H9', 'H7'], right=['S5', 'S6', 'S7'], wrong=['C2', 'C8', 'CK']),
  dict(name='def-trumps: uppercut (4S)', trump='S', leader='W', need=4,
       deal=['763.JT9.7654.QJ4', 'J42.74.T32.T7632', 'AKT98.53.KQJ.AK5', 'Q5.AKQ862.A98.98'],
       prefix=['HA', 'H9', 'H7', 'H3', 'HK', 'HT', 'H4', 'H5', 'HQ', 'HJ'], right=['SJ'], wrong=['S2', 'S4']),
]

if __name__ == '__main__':
    only = sys.argv[1:]
    bad = 0
    for h in HANDS:
        if only and not any(o in h['name'] for o in only):
            continue
        try:
            if not check(h):
                bad += 1
        except AssertionError as e:
            print('*** ' + str(e)); bad += 1
    print('problems:', bad)
