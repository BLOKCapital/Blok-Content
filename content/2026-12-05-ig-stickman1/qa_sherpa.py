import sys,json,subprocess,difflib,numpy as np,os,sherpa_onnx
sys.path.insert(0,'/mnt/project-files/brand/voice/brooks-chatterbox'); from common import norm
M=os.path.expanduser('~/.cache/blok-models/sherpa-onnx-whisper-small.en')
rec=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=f'{M}/small.en-encoder.int8.onnx',decoder=f'{M}/small.en-decoder.int8.onnx',tokens=f'{M}/small.en-tokens.txt',num_threads=4)
mp4,L,T=sys.argv[1],json.load(open(sys.argv[2])),json.loads(open(sys.argv[3]).read().split('=',1)[1].strip().rstrip(';'))
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',mp4,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
bad=0
for i,(l,t) in enumerate(zip(L,T)):
    seg=a[int(max(0,t['start']-0.15)*16000):int((t['end']+0.25)*16000)]
    st=rec.create_stream(); st.accept_waveform(16000,seg); rec.decode_stream(st); h=st.result.text.strip()
    r=difflib.SequenceMatcher(None,norm(l['say']),norm(h)).ratio(); ok=r>=0.85; bad+=not ok
    print(f"{'OK ' if ok else 'BAD'} {i:2d} {t['start']:6.2f}s {r:.2f} | {h}")
print('lines flagged:',bad)
