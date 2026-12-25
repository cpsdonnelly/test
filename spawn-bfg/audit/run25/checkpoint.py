"""Keep Task 7's completed steps in Battlefleet, not only in the working directory.
For a given run-name, rebuild ledger by concatenating decoded rows in filename order.
Use the matching frozen game revision, never a different set of rules or a different tag.
"""
import base64, gzip, sys, pathlib, textwrap, os
run=pathlib.Path(sys.argv[1]); out=pathlib.Path(__file__).resolve().parent/run.joinpath('run-name.txt').read_text().strip()
out.mkdir(exist_ok=True)
def keep(name,data):
    dest=out/(name+'.gz.b64')
    if dest.exists(): return
    buf=gzip.compress(data,compresslevel=5,mtime=0)
    assert gzip.decompress(buf)==data
    tmp=out/(name+'.part')
    tmp.write_text('\n'.join((base64.b64encode(buf[i:i+750]).decode('ascii') for i in range(0,len(buf),750)))+'\n')
    os.replace(tmp,dest)
def checkpoint():
    for name in ('run-name.txt','ledger.opp','review.txt','settled.txt'):
        path=run/name
        if path.is_file() and path.stat().st_size and (name not in ('review.txt','settled.txt') or done): keep(name,path.read_bytes())
    for name in ('ledger','ledger.checks'):
        path=run/name
        if not path.exists(): continue
        with path.open('rb') as f:
            for i,row in enumerate(f,1):
                if row.endswith(b'\n'): keep('%s.%04d'%(name,i),row)
done=False
checkpoint()
for line in sys.stdin:
    if 'STEP ' in line or 'CHECKPOINT' in line or '"matched"' in line: checkpoint()
done=True
checkpoint()
