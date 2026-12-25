# The Greek names of the buttons, straight from the files of every installed iPhone system.
for R in /Library/Developer/CoreSimulator/Volumes/*/Library/Developer/CoreSimulator/Profiles/Runtimes/iOS*.simruntime/Contents/Resources/RuntimeRoot /Library/Developer/CoreSimulator/Profiles/Runtimes/iOS*.simruntime/Contents/Resources/RuntimeRoot; do
  [ -d "$R" ] || continue; echo "=== $R"
  find "$R/Applications" "$R/System/Library" -name "*.loctable" 2>/dev/null | grep -i "safari\|share\|sharing\|webapp\|webclip\|DocumentManager" | while read -r f; do
    plutil -convert json -o /tmp/x.json "$f" 2>/dev/null || continue
    python3 - "$f" <<'PY'
import json,sys
want=['add to home screen','open as web app','save to files','share','share…','share...','view more','page menu','more','add','edit actions…','edit actions']
try: d=json.load(open('/tmp/x.json'))
except Exception: sys.exit()
el=d.get('el') or d.get('el_GR') or {}; en=d.get('en') or {}
for k,v in el.items():
    e=en.get(k,k)
    if isinstance(v,str) and isinstance(e,str) and (e.lower() in want or k.lower() in want or 'home screen' in e.lower() and len(e)<40): print(sys.argv[1].split('RuntimeRoot')[-1][-70:],'|',e,'=>',v)
PY
  done | sort -u | head -80
done
