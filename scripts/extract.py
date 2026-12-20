"""Run with PyMuPDF and the owner-provided PDF. Does not publish the original."""
import hashlib, json, re, sys
from pathlib import Path
import pymupdf
src=Path(sys.argv[1])
doc=pymupdf.open(src)
raw="\n".join(p.get_text() for p in list(doc)[2:17])
raw=re.sub(r'Online Work Services Guide\nPage \d+\n','',raw)
rows=[]
for i,block in enumerate(raw.split("CATEGORY ")[1:],1):
    fields=[s.strip() for s in block.strip().splitlines() if s.strip() not in {"","NEW","AI","A","₹"}]
    num,title,count,description,*names=fields
    if len(names)!=int(count.split()[0]): print(num,title,count,len(names),names)
    assert int(num)==i and len(names)==int(count.split()[0])
    rows.append(dict(num=num,title=title,description=description,names=names))
assert len(rows)==49 and sum(len(r['names']) for r in rows)==599
data=json.dumps(rows,ensure_ascii=False,indent=2)
Path("studio/guide.json").write_text(data,encoding="utf-8")
print('49 / 599',hashlib.sha256(src.read_bytes()).hexdigest(),hashlib.sha256(data.encode()).hexdigest())
