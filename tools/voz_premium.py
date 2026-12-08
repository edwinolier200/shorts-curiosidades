# Premium channel voice (since 2026-12-08, chosen by the user): "Antonio - Young and Expressive" (ElevenLabs via vidIQ,
# voiceId 9iaRiYAiGlZImkI1Ruyh, Spain accent). The session generates it with the vidIQ MCP tool
#   vidiq_voiceover_generate(voiceId=9iaRiYAiGlZImkI1Ruyh, scriptLines=[...])   (~14 credits per 800 characters)
# writing emotion tags in the lines it sends ("[excited] ¿Sabes…", "[curious] Reto: …") but NOT in vo/lines.txt.
# Then save the result's line URLs, one per line, in audio/vo/urls.txt and run from episodes/<slug>/audio:
#   python3 ../../../tools/voz_premium.py [tempo]      → vo/el<i>.mp3 + vo/l<i>.wav (sped up, default 1.12, same pitch)
# and continue with: python3 build_vo.py pre 1 0.12 ; timing ; captions ; score ; mouth (see tools/build_audio.sh).
# Fallback when vidIQ credits are short (< 15): Piper davefx (tools/tts_piper.py), as before.
import subprocess, sys
tempo = sys.argv[1] if len(sys.argv) > 1 else '1.12'
urls = [u.strip() for u in open('vo/urls.txt') if u.strip()]
n = len(open('vo/lines.txt').read().splitlines())
assert len(urls) == n, f'{len(urls)} urls for {n} lines'
for i, u in enumerate(urls, 1):
    subprocess.run(['curl', '-sS', '-f', '-o', f'vo/el{i}.mp3', u], check=True)
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', f'vo/el{i}.mp3', '-af', f'atempo={tempo}', '-ac', '1', '-ar', '44100', f'vo/l{i}.wav'], check=True)
    print(i, 'ok')
