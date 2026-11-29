"""Generate 400 deterministic unique-solution puzzles; no dependencies."""
import random,json
from pathlib import Path

def count(a,limit=2):
    best=None; opts=None
    for i,v in enumerate(a):
        if not v:
            r,c=divmod(i,9)
            used=set(a[r*9:r*9+9])|set(a[c::9])|{a[x*9+y] for x in range(r//3*3,r//3*3+3) for y in range(c//3*3,c//3*3+3)}
            ns=[n for n in range(1,10) if n not in used]
            if not ns:return 0
            if opts is None or len(ns)<len(opts):best,opts=i,ns
            if len(ns)==1:break
    if best is None:return 1
    total=0
    for n in opts:
        a[best]=n;total+=count(a,limit-total)
        if total>=limit:break
    a[best]=0
    return total

def generate():
    allp=[];seen=set()
    for d,target in enumerate([43,36,30,26]):
        group=[]
        for level in range(100):
            rng=random.Random(20261129+d*1000+level)
            def shuffled(a):return rng.sample(list(a),len(a))
            rows=[g*3+r for g in shuffled(range(3)) for r in shuffled(range(3))]
            cols=[g*3+c for g in shuffled(range(3)) for c in shuffled(range(3))]
            nums=shuffled(range(1,10));solution=[nums[(r*3+r//3+c)%9] for r in rows for c in cols];p=solution[:]
            for i in shuffled(range(81)):
                old=p[i];p[i]=0
                if count(p[:])!=1:p[i]=old
                if sum(bool(v) for v in p)<=target:break
            key=tuple(p);assert key not in seen;seen.add(key)
            assert count(p[:])==1
            for unit in [solution[i*9:i*9+9] for i in range(9)]+[solution[i::9] for i in range(9)]+[[solution[r*9+c] for r in range(br,br+3) for c in range(bc,bc+3)] for br in (0,3,6) for bc in (0,3,6)]:assert set(unit)==set(range(1,10))
            group.append({'p':p,'s':solution})
        allp.append(group);print('Validated difficulty',d+1,': 100 puzzles',flush=True)
    Path(__file__).with_name('puzzles.js').write_text('const PUZZLES='+json.dumps(allp,separators=(',',':'))+';\n')
if __name__=='__main__':generate()
