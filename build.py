"""Build dist/e7gezly.html: one self-contained file (used for the claude.ai artifact,
GitHub Pages and offline use). Run: python3 build.py"""
import pathlib
R=pathlib.Path(__file__).parent
src=R/'src'; lf=R/'node_modules/leaflet/dist'
h=(src/'index.html').read_text()
for k,v in {'/*LEAFLET_CSS*/':(lf/'leaflet.css').read_text(),'/*LEAFLET_JS*/':(lf/'leaflet.js').read_text(),
            '/*DATA_JS*/':(src/'data.js').read_text(),'/*LIVE_JS*/':(src/'live.js').read_text(),'/*MAP_JS*/':(src/'map.js').read_text(),'/*APP_JS*/':(src/'app.js').read_text()}.items():
    assert k in h,k; h=h.replace(k,v.replace('</script','<\\/script'))
(R/'dist').mkdir(exist_ok=True); (R/'dist/e7gezly.html').write_text(h); (R/'dist/index.html').write_text(h)
import shutil
for f in ['manifest.webmanifest','sw.js','icon-192.png','icon-512.png']: shutil.copy(src/f, R/'dist'/f)
print('dist/e7gezly.html',len(h)//1024,'KB')
