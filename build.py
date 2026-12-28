#!/usr/bin/env python3
"""Validate the lessons against a specific Blood release. Embed code and Wasm in one offline reader."""
import argparse, base64, datetime, hashlib, json, os, re, shutil, subprocess, tempfile
from html import escape
from pathlib import Path

ROOT=Path(__file__).resolve().parent
os.chdir(ROOT)
cfg=json.loads(Path('course.json').read_text(encoding='utf8'))
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--candidate', help='verify another installed compiler without changing the course pin')
parser.add_argument('--pages',action='store_true',help='also stage the verified HTML in the Pages directory')
parser.add_argument('--out',default='dist',type=Path)
parser.add_argument('--render-only',action='store_true',help='rebuild the HTML from already verified modules, for layout edits')
args=parser.parse_args()
if args.pages and (args.candidate or args.render_only):
    raise SystemExit('Stage pages only from a full build of the approved pin.')
out=args.out.resolve()
out.mkdir(exist_ok=True,parents=True)
ver=args.candidate or cfg['version']
if not re.fullmatch(r'\d+\.\d+\.\d+',ver): raise SystemExit('Expected X.Y.Z')
if args.candidate:
    cfg['date']=datetime.date.today().isoformat()
    cfg['version']=ver
    cfg['candidate']=True
assets=out/('assets-'+ver)
assets.mkdir(exist_ok=True)
seen=set()
env=dict(os.environ)
env['BLOOD_TOOLCHAIN']='local'
def blood(cmd,d,expect=None):
    p=subprocess.run(['blood',*cmd],cwd=d,env=env,stdout=subprocess.PIPE,
                     stderr=subprocess.STDOUT,text=True,timeout=240)
    if expect:
        if p.returncode==0 or 'rejected '+expect+':' not in p.stdout:
            raise SystemExit(f'Expected compiler rejection {expect}. Review the example.\n{p.stdout}')
        print('   verified',expect)
    else:
        if p.returncode!=0: raise SystemExit('blood '+' '.join(cmd)+'\n'+p.stdout)
        print('  ',p.stdout.strip()[:190],flush=True)
    return p.stdout.strip()

def digest(folder):
    h=hashlib.sha256()
    for f in sorted(folder.rglob('*')):
        if f.is_file() and f.suffix in ('.blood','.txt','.tpl','.json'):
            h.update(f.relative_to(folder).as_posix().encode())
            h.update(f.read_bytes())
    return h.hexdigest()

def assemble(u):
    name=u['id']
    if name in seen: raise SystemExit('Duplicate lesson id '+name)
    if not re.fullmatch(r'[a-z][a-z0-9_]*',name): raise SystemExit('Invalid lesson id '+name)
    if 'quiz' in u:
        if u['module']!=len(seen)+1: raise SystemExit('Review the module number of '+name)
        missing=set(u['prerequisites'])-seen
        if missing: raise SystemExit(f'{name} requires earlier lessons {sorted(missing)}')
        if not all(u['min']<=n<=u['max'] for n in [u['n'],*u['presets']]):
            raise SystemExit('Out-of-range input in '+name)
        if not len(u['choices'])==len(u['exports'])==len(u['notes']): raise SystemExit('Mismatched choices')
        if len(set(q['id'] for q in u['quiz']))!=len(u['quiz']): raise SystemExit('Duplicate quiz ID')
        for q in u['quiz']:
            if not (0<=q['key']<len(q['a'])==len(q['why']) and len(set(q['a']))==len(q['a'])):
                raise SystemExit('Invalid quiz in '+name)
    seen.add(name)
    folder=ROOT/'lessons'/name
    obj=assets/(name+'.wasm')
    record=assets/(name+'.json')
    settings={k:u.get(k) for k in ('engine','reject','probe')}
    sha=hashlib.sha256((digest(folder)+json.dumps(settings)).encode()).hexdigest()
    u['src']=(folder/'lesson.blood').read_text().strip()
    u['tests']=(folder/'tests.blood').read_text().strip()
    u['bridge']=(folder/'bridge.blood').read_text().strip()
    print('Checking',name,flush=True)
    if not args.render_only:
        with tempfile.TemporaryDirectory(prefix='blood-lab-') as t:
            p=Path(t)/name
            shutil.copytree(folder,p)
            blood(['check'],p)
            result=blood(['test']+(['--engine',u['engine']] if 'engine' in u else []),p)
            tests=int(re.search(r'passed=(\d+)',result).group(1))
            if not tests: raise SystemExit('No tests executed in '+name)
            blood(['lint'],p)
            blood(['build',name,'--target','wasm32-unknown-unknown','--emit','cdylib','-o',str(p/'out.wasm')],p)
            built=(p/'out.wasm').read_bytes()
            if not built.startswith(b'\0asm'): raise SystemExit('Missing Wasm module')
            rejects={}
            for k,expected in u.get('reject',{}).items():
                snippet=(folder/'reject'/(k+'.txt')).read_text().strip()
                if name=='ticket': bad=u['src'].split('fn board(')[0]+snippet
                else: bad=u['src']+'\n\n'+snippet
                (p/'lesson.blood').write_text(bad+'\n')
                result=blood(['check','--no-color'],p,expected)
                rejects[k]=dict(snippet=snippet,output=result)
            checks=[]
            if "probe" in u:
                template=(p/'probe.tpl').read_text()
                for j,read in enumerate(['0','article.title.len()','article.body.len()','article.title.len() + article.body.len()']):
                    for i,var in enumerate(['headline','fallback','text','sidebar']):
                        text=template.replace('@INPUT@',var).replace('@READ@',read)
                        (p/'probe.blood').write_text(text)
                        result=subprocess.run(['blood','check','--no-color'],cwd=p,env=env,stdout=subprocess.PIPE,
                            stderr=subprocess.STDOUT,text=True,timeout=80)
                        code='ok' if result.returncode==0 else 'live_view' if 'rejected live_view:' in result.stdout else 'LenderKilled' if 'BIR ownership rule LenderKilled' in result.stdout else 'unexpected'
                        if code!=u["probe"][len(checks)] or (result.returncode and '1 definition(s) refused' not in result.stdout):
                            raise SystemExit(f"Borrow outcome changed in {var} / {read}. Review before publishing.\n"+result.stdout)
                        checks.append({"source":text,"outcome":code,"log":result.stdout.strip()})
                print('   verified',len(checks),'borrow combinations')
            obj.write_bytes(built)
            record.write_text(json.dumps(dict(source=sha,version=ver,diagnostics=rejects,probes=checks,tests=tests,
                              wasm=hashlib.sha256(built).hexdigest()),indent=2))
    report=json.loads(record.read_text())
    m=obj.read_bytes()
    if sha!=report['source'] or report['version']!=ver or hashlib.sha256(m).hexdigest()!=report['wasm']:
        raise SystemExit('Stale module. Rebuild without --render-only.')
    u.update(probes=report['probes'],passed=report['tests'],diagnostics=report['diagnostics'],wasm=base64.b64encode(m).decode())
if not args.render_only:
    if not shutil.which('blood'): raise SystemExit('Install Blood and add blood to PATH. See README.md.')
    actual=blood(['--version'],ROOT)
    if not re.search(r'\bblood '+re.escape(ver)+r'(?![.\d])',actual): raise SystemExit('Expected Blood '+ver+' on PATH')
for u in cfg['units']: assemble(u)
if shutil.which('node'):
    subprocess.run(['node','tools/test-wasm.cjs',str(assets)],check=True)
else: raise SystemExit('Install Node.js to verify the browser modules.')
web=ROOT/'web'
src=web/'reader.html'
if src.exists() and all((web/f).exists() for f in ('style.css','app.js')):
    html=src.read_text()
    slots={'STYLE':(web/'style.css').read_text()+'\n'+(web/'syntax.css').read_text(),
           'APP':'"use strict";\n'+(web/'syntax.js').read_text()+'\n'+(web/'app.js').read_text(),'PLAN':(web/'plan.html').read_text() if (web/'plan.html').exists() else '',
           'DATA':json.dumps(cfg,ensure_ascii=False).replace('<','\\u003c'),
           'LICENSE':(ROOT/'licenses/Blood-MIT.txt').read_text(),'VER':ver}
    if slots['PLAN']:
        units=cfg['units']
        counts=f"{len(units)} labs · {sum(len(x['quiz']) for x in units)} questions"
        stages='\n'.join(
            f'<div class="stage"><span class="over">{x["module"]:02}</span>'
            f'<div><h3>{escape(x["concept"])}</h3><a href="#{x["id"]}">{escape(x["title"])} →</a></div>'
            f'<div><p>{escape(x["intro"])}</p></div></div>' for x in units)
        slots['PLAN']=slots['PLAN'].replace('@@STAGES@@',stages).replace('@@COUNTS@@',counts)
    for slot,v in slots.items(): html=html.replace('@@'+slot+'@@',v)
    if re.search(r'@@[A-Z]+@@',html): raise SystemExit('Unfilled slot in the reader')
    name='Power-in-the-Blood' if 'webName' in cfg else 'Blood-by-Example'
    file=out/f"{name}-{ver}{'-candidate' if args.candidate else ''}.html"
    file.write_text(html,encoding='utf8')
    if args.pages:
        dest=ROOT/cfg.get('webName','docs/index.html')
        dest.parent.mkdir(exist_ok=True)
        shutil.copyfile(file,dest)
        (dest.parent/'.nojekyll').touch()
    print('Wrote',file)
else: raise SystemExit('Reader sources missing.')
