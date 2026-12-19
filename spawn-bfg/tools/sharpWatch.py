import os,sys,ctypes,pathlib
os.chdir('/workspace/sharp210'); at=int(sys.argv[1]); p=pathlib.Path(f'reports/{at}.json'); stop=pathlib.Path('stopped');libc=ctypes.CDLL(None);fd=libc.inotify_init();assert fd>=0
for d in (b'.',b'reports'):assert libc.inotify_add_watch(fd,d,8|128)>=0
while not (p.exists() or stop.exists()):os.read(fd,4096)
if p.exists(): print(p.read_text(),flush=True)
else:print('stopped',stop.read_text());os.system('tail -15 log|cut -c1-400')
