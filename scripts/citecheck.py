import re,sys
for f in sys.argv[1:]:
    t=open(f).read(); b,r=t.split('\n## References',1)
    seen=[]
    for m in re.finditer(r'(?<!\!)\[(\d+(?:\s*[,–-]\s*\d+)*)\](?!\()',b):
        for p in m[1].split(','):
            a=[int(x) for x in re.split('[–-]',p)]
            for n in range(a[0],a[-1]+1):
                if n not in seen: seen.append(n)
    refs=[int(x) for x in re.findall(r'^(\d+)\. ',r,re.M)]
    print(f,'OK' if seen==refs==list(range(1,len(refs)+1)) else 'FAIL',seen,refs)
