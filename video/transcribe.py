import subprocess,sys,numpy as np,json
from faster_whisper import WhisperModel
model=WhisperModel('small',device='cpu',compute_type='int8',local_files_only=True)
audio=subprocess.check_output(['ffmpeg','-loglevel','error','-i',sys.argv[1],'-ac','1','-ar','16000','-f','f32le','-'])
segs,_=model.transcribe(np.frombuffer(audio,np.float32),language='en',word_timestamps=True,beam_size=5)
out=[]
for s in segs:
 print(round(s.start,2),s.text,flush=True)
 out.extend([[round(w.start,2),round(w.end,2),w.word] for w in s.words])
json.dump(out,open(sys.argv[2],'w'))