/* Runs a skill's own Python files, unchanged, inside the browser. Used in a worker; if a worker isn't allowed, on the page itself. */
async function makePy(base){
  if(self.PYSTDLIB && !self.pyFetch_){ const real = self.pyFetch_ = self.fetch.bind(self), raw = atob(self.PYSTDLIB), u8 = new Uint8Array(raw.length); for(let i = 0; i < raw.length; i++) u8[i] = raw.charCodeAt(i); self.PYSTDLIB = null; self.fetch = (u, o) => String(u?.url || u).endsWith("/python_stdlib.zip") ? Promise.resolve(new Response(u8.slice())) : real(u, o); }
  const py = await loadPyodide({indexURL:base});
  py.runPython(`
import sys, os, runpy, io, traceback, contextlib
sys.dont_write_bytecode = True
_path = list(sys.path)
def _run_skill(root, script, args):
    os.chdir(root)
    for name, m in list(sys.modules.items()):
        if (getattr(m, "__file__", None) or "").startswith("/skill/"):
            del sys.modules[name]
    sys.path[:] = _path
    sys.argv = [script] + list(args)
    out = io.StringIO()
    try:
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
            runpy.run_path(os.path.join(root, script), run_name="__main__")
        return ["", out.getvalue()]
    except SystemExit as e:
        return ["" if not e.code else str(e.code), out.getvalue()]
    except BaseException:
        return ["\\n".join(traceback.format_exc().splitlines()[-7:]), out.getvalue()]
`);
  const run = py.globals.get("_run_skill"), FS = py.FS;
  const put = (root, f, t) => { const p = root + "/" + f; let d = ""; for(const x of p.split("/").slice(1, -1)){ d += "/" + x; if(!FS.analyzePath(d).exists) FS.mkdir(d); } FS.writeFile(p, t); };
  return {run(job){ /* {root, files:{path:text or null}, script, args, read:[paths]} */
    for(const [f, t] of Object.entries(job.files || {})){ if(t == null){ try{ FS.unlink(job.root + "/" + f); }catch(e){} } else put(job.root, f, t); }
    const r = run(job.root, job.script, py.toPy(job.args || [])), [err, out] = r.toJs(); r.destroy(); const files = {};
    if(!err) for(const f of job.read || []) try{ files[f] = FS.readFile(job.root + "/" + f, {encoding:"utf8"}); }catch(e){}
    return {err, out, files};
  }};
}
if(typeof importScripts === "function"){
  let ready = null;
  onmessage = async e => { const {id, base, job} = e.data; try{ ready = ready || (importScripts(base + "stdlib.js", base + "pyodide.js"), makePy(base)); const p = await ready; postMessage({id, res:job ? p.run(job) : {}}); }catch(x){ postMessage({id, fail:String(x && x.message || x)}); } };
}
