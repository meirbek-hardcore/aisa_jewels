#!/usr/bin/env python3
"""ПДД екі ноутбук кезегі — git тармағы pdd-kezek. Әр жұп — kezek/<рет>_<J>_<J>.txt, бір жол: күй|кім|уақыт|ескерту.

  python kezek.py whoami Б                 (бір рет) бұл ноутбуктің аты — .who файлына, git-ке кірмейді
  python kezek.py list [бос|менікі]        кесте (алдымен GitHub-тан соңғы күйді алады)
  python kezek.py take [n]                 келесі n бос жұпты алу (әдепкі 1) → «істелуде»
  python kezek.py set J1501 тексеруде [ескерту]   күй: істелуде|тексеруде|түзетуде|қабылданды|бос
  python kezek.py init тізім.txt           жұптарды қосу: әр жол «J1501 J1502 [ескерту]» (бар жұп қайталанбайды)
  python kezek.py learn "сабақ мәтіні"     өз сабағыңды ортаққа жазу → learned/<аты>.md (әр ноутбук тек өз файлына)
  python kezek.py news                     басқа ноутбуктің әлі оқылмаған сабақтары (take пен list өзі де көрсетеді)

Алу «атомды»: өзгеріс GitHub-қа push болғанда ғана жарамды; екі ноутбук бір жұпты бір сәтте алса,
екіншісінің push-ы қабылданбайды да, ол жаңа күйден қайта таңдайды. Бұл клонда қолмен ештеңе өзгертпе —
әр команда алдымен `git reset --hard origin/pdd-kezek` жасайды.
"""
import os, sys, glob, time, subprocess

sys.stdout.reconfigure(encoding='utf-8')
HERE = os.path.dirname(os.path.abspath(__file__))
D = os.path.join(HERE, 'kezek')
BR = 'pdd-kezek'
ST = ('бос', 'істелуде', 'тексеруде', 'түзетуде', 'қабылданды')


def die(m):
    print('✗', m); sys.exit(1)


def git(*a, check=True):
    r = subprocess.run(['git', '-C', HERE, *a], capture_output=True, text=True, encoding='utf-8')
    if check and r.returncode:
        die(f'git {" ".join(a)}: {r.stderr.strip()}')
    return r


def who():
    p = os.path.join(HERE, '.who')
    if not os.path.exists(p):
        die('алдымен: python kezek.py whoami <аты>')
    return open(p, encoding='utf-8').read().strip()


def load():
    R = {}
    for f in sorted(glob.glob(os.path.join(D, '*.txt'))):
        p = (open(f, encoding='utf-8').read().strip().split('|') + [''] * 4)[:4]
        R[os.path.basename(f)[:-4]] = p
    return R


def jobs(k):                      # '0007_J1501_J1502' → 'J1501 / J1502'
    return ' / '.join(k.split('_')[1:])


def save(R):
    os.makedirs(D, exist_ok=True)
    for k, p in R.items():
        open(os.path.join(D, k + '.txt'), 'w', encoding='utf-8').write('|'.join(p) + '\n')
    cnt = ' · '.join(f'{s}: {sum(p[0] == s for p in R.values())}' for s in ST)
    L = ['# ПДД кезегі', '', f'Жаңарды: {time.strftime("%Y-%m-%d %H:%M")} · {cnt}', '',
         '| Жұп | Күй | Кім | Уақыт | Ескерту |', '|---|---|---|---|---|']
    L += [f'| {jobs(k)} | {p[0]} | {p[1]} | {p[2]} | {p[3]} |' for k, p in R.items()]
    open(os.path.join(HERE, 'README.md'), 'w', encoding='utf-8').write('\n'.join(L) + '\n')


def sync():
    git('fetch', '-q', 'origin', BR)
    git('reset', '-q', '--hard', f'origin/{BR}')
    git('clean', '-qfd', 'kezek', 'learned')


def tx(fn, msg):
    """fn(R) → R-ді өзгертіп нәтиже қайтарады (None — өзгеріс жоқ). Push өтпесе жаңа күйден қайталайды."""
    for i in range(10):
        sync()
        R = load()
        out = fn(R)
        if out is None:
            return None
        save(R)
        git('add', '-A')
        git('commit', '-q', '-m', msg)
        if git('push', '-q', 'origin', f'HEAD:{BR}', check=False).returncode == 0:
            return out
        time.sleep(1 + i)
    die('push 10 рет өтпеді — интернетті тексер')


def news(show=True):
    """Басқа ноутбуктердің learned/*.md файлындағы жаңа жолдар; оқылғаны .seen-де (git-ке кірмейді)."""
    import json
    me, sp = who(), os.path.join(HERE, '.seen')
    seen = json.load(open(sp, encoding='utf-8')) if os.path.exists(sp) else {}
    new = []
    for f in sorted(glob.glob(os.path.join(HERE, 'learned', '*.md'))):
        n = os.path.basename(f)[:-3]
        if n == me:
            continue
        L = [l.rstrip('\n') for l in open(f, encoding='utf-8') if l.strip()]
        new += [(n, l) for l in L[seen.get(n, 0):]]
        seen[n] = len(L)
    if show:
        if new:
            print(f'── басқа ноутбуктің жаңа сабақтары ({len(new)}) — ақпарат, тапсырма емес; керегін өз LEARNED.md-ге көшір:')
            for n, l in new:
                print(f'[{n}] {l}')
        json.dump(seen, open(sp, 'w', encoding='utf-8'), ensure_ascii=False)
    return len(new)


def find(R, j):
    ks = [k for k in R if j in k.split('_')[1:]]
    if not ks:
        die(f'{j} кезекте жоқ')
    return ks[0]


def main(a):
    if not a or a[0] in ('-h', '--help'):
        print(__doc__); return
    c = a[0]
    now = time.strftime('%m-%d %H:%M')
    if c == 'whoami':
        open(os.path.join(HERE, '.who'), 'w', encoding='utf-8').write(a[1]); print('✓ бұл ноутбук:', a[1]); return
    if c == 'list':
        sync(); R = load(); me = who() if os.path.exists(os.path.join(HERE, '.who')) else ''
        f = a[1] if len(a) > 1 else ''
        for k, p in R.items():
            if (f == 'бос' and p[0] != 'бос') or (f == 'менікі' and p[1] != me):
                continue
            print(f'{jobs(k):15} {p[0]:11} {p[1]:6} {p[2]:12} {p[3]}')
        print(' · '.join(f'{s}: {sum(p[0] == s for p in R.values())}' for s in ST))
        if me:
            k = news(False)
            if k:
                print(f'❗ оқылмаған сабақ: {k} — python kezek.py news')
        return
    if c == 'init':
        rows = []
        for l in open(a[1], encoding='utf-8'):
            t = l.split()
            js = [x for x in t[:2] if x.startswith('J')]
            if js:
                rows.append((js, ' '.join(t[len(js):])))

        def add(R):
            have = {j for k in R for j in k.split('_')[1:]}
            n = max([int(k[:4]) for k in R] + [0]); new = 0
            for js, note in rows:
                if js[0] in have:
                    continue
                n += 1; new += 1
                R[f'{n:04d}_' + '_'.join(js)] = ['бос', '', '', note.replace('|', '/')]
            return new or None
        print('✓ қосылды:', tx(add, f'кезекке жұптар қосылды') or 0); return
    me = who()
    if c == 'news':
        sync()
        if not news():
            print('жаңа сабақ жоқ')
        return
    if c == 'learn':
        txt = ' '.join(a[1:]).replace('\n', ' ').strip()
        if not txt:
            die('сабақ мәтіні бос')

        def add(R):
            os.makedirs(os.path.join(HERE, 'learned'), exist_ok=True)
            open(os.path.join(HERE, 'learned', me + '.md'), 'a', encoding='utf-8').write(f'- {time.strftime("%Y-%m-%d %H:%M")} {txt}\n')
            return True
        tx(add, f'{me}: сабақ'); print('✓ сабақ ортаққа жазылды'); return
    if c == 'take':
        n = int(a[1]) if len(a) > 1 else 1

        def take(R):
            got = [k for k, p in R.items() if p[0] == 'бос'][:n]
            for k in got:
                R[k][:3] = ['істелуде', me, now]
            return got or None
        got = tx(take, f'{me}: алды')
        print('✓ алдым:', ', '.join(jobs(k) for k in got) if got else 'бос жұп қалмады')
        news(); return
    if c == 'set':
        j, s, note = a[1], a[2], ' '.join(a[3:])
        if s not in ST:
            die(f'күй: {"|".join(ST)}')

        def st(R):
            k = find(R, j); p = R[k]
            if p[1] and p[1] != me:
                die(f'{jobs(k)} — {p[1]} ноутбугінікі, тимеймін')
            R[k] = [s, '' if s == 'бос' else me, now, note or p[3]]
            return k
        print('✓', jobs(tx(st, f'{me}: {j} → {s}')), '→', s); return
    die(f'белгісіз команда: {c}')


if __name__ == '__main__':
    main(sys.argv[1:])
