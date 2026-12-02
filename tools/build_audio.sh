#!/usr/bin/env bash
# Voice (Piper es_ES davefx, Spain, by default; VOICE=chatterbox or VOICE=kokoro for the older voices) -> word alignment -> timing.json -> captions.json -> music + beats.json -> film.json duration.
#   bash tools/build_audio.sh episodes/<slug>
set -eo pipefail; export HF_HUB_DISABLE_XET=1; R=$PWD; E=$1
cd $E/audio
if [ "${VOICE:-piper}" = piper ]; then            # channel voice since 2026-12-02: Piper es_ES davefx (Spain, man)
  python3 $R/tools/tts_piper.py 2>&1 | grep -E "^[0-9]+ |WARNING|Error|error"
elif [ "${VOICE}" = kokoro ]; then
  $R/.kenv/bin/python kokoro_lines.py 2>&1 | grep -E "^[0-9]+ |Error"
else
  PYTHONPATH=$R/tools/shim python3 $R/tools/tts_chatterbox.py 2>&1 | grep -E "^[0-9]+ |Error|error"
fi
python3 build_vo.py pre 1 0.12 2>&1 | grep -v -i warn
cd ..
 python3 audio/timing.py && python3 audio/captions.py >/dev/null && python3 audio/score.py
python3 -c "
import json;f=json.load(open('film.json'));t=json.load(open('timing.json'));f['duration']=t['T']['end'];f['poster']=round(t['T']['end']*0.85,2);json.dump(f,open('film.json','w'),indent=1,ensure_ascii=False);print('duration',f['duration'])"
