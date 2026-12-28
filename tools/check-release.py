"""Fetch public anomalyco/blood release metadata. For the Linux CI job only."""
import hashlib,json,os,re,subprocess,sys
from pathlib import Path
from urllib.request import Request, urlopen
from shutil import copyfileobj

BASE="https://github.com/anomalyco/blood/releases/download/"
def check(data,force=False):
    tag=data["tag_name"]
    if not re.fullmatch(r'v\d+\.\d+\.\d+', tag): raise ValueError("Unsupported tag")
    version=tag[1:]
    pin=json.loads(Path("course.json").read_text())["version"]
    if version==pin and not force:
        print("Upstream is on the course pin",pin)
        return
    print("Testing",version,"alongside the current pin",pin,flush=True)
    name="blood-"+version+"-linux-x86_64.tar.gz"
    info=next(i for i in data["assets"] if i["name"]==name)
    if not re.fullmatch("sha256:[a-f0-9]{64}",info.get("digest") or ""):
        raise ValueError("No GitHub SHA-256 digest")
    import tempfile
    with tempfile.TemporaryDirectory(prefix="verify-blood-") as temp:
        folder=Path(temp)
        archive=folder/name
        with urlopen(BASE+tag+"/"+name,timeout=120) as src,archive.open("wb") as dst:
            copyfileobj(src,dst)
        with archive.open("rb") as handle:
            if "sha256:"+hashlib.file_digest(handle,"sha256").hexdigest()!=info["digest"]:
                raise ValueError("Unexpected toolchain digest")
        import tarfile
        with tarfile.open(archive) as pkg: pkg.extractall(folder,filter="data")
        env=dict(os.environ,PATH=str(folder)+os.pathsep+os.environ["PATH"])
        candidate=Path("candidate")
        candidate.mkdir(exist_ok=True)
        (candidate/"upstream.json").write_text(json.dumps({"release":data["html_url"],"version":version,
                        "asset":name,"digest":info["digest"],"compiler_baseline":pin,
                        "course_commit":os.environ.get("GITHUB_SHA"),"released_at":data.get("published_at")},indent=2))
        for doc in ["UPGRADE.md","api-diff.txt"]:
            f=folder/"share"/"migrations"/doc
            if f.is_file(): (candidate/doc).write_bytes(f.read_bytes())
        subprocess.run([sys.executable,"build.py","--candidate",version,"--out","candidate"],env=env,check=True)
if __name__=="__main__":
    if not (sys.platform.startswith("linux") and os.uname().machine=="x86_64"):
        raise SystemExit("For Linux x86_64 CI. Use build.py for local builds.")
    req=Request("https://api.github.com/repos/anomalyco/blood/releases/latest",headers={"User-Agent":"blood-by-example-check"})
    with urlopen(req,timeout=30) as response: upstream=json.load(response)
    check(upstream,"--force" in sys.argv)
