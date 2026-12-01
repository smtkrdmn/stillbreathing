import re, json
src=open('../STAGE4_script_v1.md').read()
body=src[src.index('### B01'):src.index('## Self-review')]
beats=[]; cur=None
for l in body.splitlines():
    l=l.rstrip()
    if l.startswith('### '):
        m=re.match(r'### (B\d+) — (.*)',l); cur={'id':m.group(1),'name':m.group(2),'items':[]}; beats.append(cur)
    elif l.startswith('> VISUAL:'): cur['items'].append(('V',l[9:].strip()))
    elif l.strip() and not l.startswith('---'): cur['items'].append(('N',l.strip()))
WPM=170
NUM={'fifty-six degrees':'56°F','five hundred fifty feet':'550 FT','one hundred eighty feet':'180 FT','ninety feet':'90 FT','Ninety feet':'90 FT','ten twelve':'10:12','three forty':'3:40','eleven thirty':'11:30','Fifteen feet':'15 FT','forty-pound':'40-LB','Twenty-five degrees':'25°','Fifteen minutes':'15 MIN','fifteen minutes':'15 MIN','Thirty-eight minutes':'38 MIN','ten minutes':'10 MIN','Ten minutes':'10 MIN','Twenty.':'20 MIN','Thirty.':'30 MIN','ten hours':'10 HRS','six hours':'6 HRS','two hours':'2 HRS','Hour one':'HOUR 1','Hour two':'HOUR 2','Hour three':'HOUR 3','Hour four':'HOUR 4','Hour five':'HOUR 5','Hour seventeen':'HOUR 17','Hour nineteen':'HOUR 19','Hour twenty-eight':'HOUR 28','Hour twenty':'HOUR 20','hour twenty-two':'HOUR 22','nineteen seventy-two':'1972','forty-eight-hour':'48-HOUR','four percent':'4%','three percent':'3%','one twenty':'120 FT','about ninety':'~90 FT','Two hundred calories':'200 CAL','twenty seconds':'20 SEC','twenty hours':'20 HRS','Four hundred feet':'400 FT','ninety minutes':'90 MIN','Ten feet':'10 FT','Twenty.':'20 FT','Thirty feet':'30 FT','Forty.':'40 FT','Fifty.':'50 FT','Sixty feet':'60 FT','Seventy.':'70 FT','Eighty.':'80 FT','one story every ten minutes':'1 STORY / 10 MIN','a quarter mile':'¼ MILE','six months':'6 MONTHS','about a minute':'~1 MIN','up to a quarter':'-25%'}
def caption(t):
    c=t
    for k,v in sorted(NUM.items(),key=lambda x:-len(x[0])):
        c=c.replace(k,v)
    words=c.rstrip('.').split()
    chunks=[];i=0
    while i<len(words):
        n=3 if len(words)-i>4 else (len(words)-i if len(words)-i<=3 else 2)
        chunks.append(' '.join(words[i:i+n]).upper().strip(',.')); i+=n
    hl=None
    for ch in chunks:
        if re.search(r'\d',ch): hl=ch;break
    if not hl: hl=max(chunks,key=lambda x:max(len(w) for w in x.split()))
    return {'chunks':chunks,'highlight':hl}
# state
st={'hour':None,'clock':'10:12','co2':None,'light_h':20,'lamps':2,'food_bars':2.0,'blanket':1,'sump_ft':0,'flood':None}
triggers=[
 ('It is eleven thirty.',{'clock':'11:30'}),
 ('Then the creek changes color.',{'clock':'11:31','hour':0}),
 ('It is climbing a story every ten minutes.',{'flood':'40:00'}),
 ('The dip fills first.',{'sump_ft':300}),
 ('Ten minutes. The floor is gone.',{'flood':'30:00'}),
 ('Twenty. The boulders',{'flood':'20:00'}),
 ('Thirty. The water',{'flood':'10:00'}),
 ('Thirty-eight minutes.',{'flood':'02:00'}),
 ('And then it stops.',{'flood':None}),
 ('Your own breathing.',{'co2':0.04}),
 ('Hour one.',{'hour':1,'co2':0.1}),
 ('You eat half a bar.',{'food_bars':1.5}),
 ('Wrap the foil',{'blanket':0}),
 ('Hour two.',{'hour':2,'co2':0.25}),
 ('Hour three.',{'hour':3,'co2':0.35}),
 ('Hour four.',{'hour':4,'co2':0.45}),
 ('Hour five.',{'hour':5,'co2':0.55}),
 ('The spare headlamp is gone.',{'lamps':1}),
 ('Maybe six hours of light.',{'light_h':6}),
 ('Half a bar, gone.',{'food_bars':1.0}),
 ("It's coming from below.",{'hour':6,'co2':0.8}),
 ('splits your last bar',{'food_bars':0}),
 ('Hour seventeen.',{'hour':17,'co2':2.9}),
 ('The gauge in your head drops by half.',{'co2':1.5}),
 ('Hour nineteen.',{'hour':19,'co2':1.7}),
 ('Hour twenty.',{'hour':20,'co2':1.9}),
 ('Now it\'s maybe one hundred eighty feet.',{'sump_ft':180}),
 ('Hour twenty-eight.',{'hour':28,'co2':3.8}),
 ('Your lamp has maybe two hours left.',{'light_h':2}),
 ('Then one twenty.',{'sump_ft':120}),
 ('Now about ninety.',{'sump_ft':90}),
]
spoken_ok={'clock','hour','flood','food_bars','blanket','lamps','light_h','sump_ft'}
SET_KW=[('gate','gate_exterior'),('clipboard','gate_exterior'),('creek','stream_walk'),('dip','the_dip'),('boulders','breakdown_hall'),('cord','breakdown_hall'),('chamber','bell_chamber'),('Bell','bell_chamber'),('ledge','bell_chamber'),('dome','bell_chamber')]
BEATSET={'B01':'cave_xsec','B02':'gate_exterior','B03':'stream_walk','B04':'bell_chamber','B05':'bell_chamber','B06':'bell_chamber','B07':'bell_chamber','B08':'bell_chamber','B09':'bell_chamber','B10':'bell_chamber','B11':'bell_chamber','B12':'sump_tunnel'}
LIGHT={'B01':'flood_teal','B02':'headlamp_warm','B03':'headlamp_warm','B04':'headlamp_warm','B05':'headlamp_warm','B06':'headlamp_warm','B07':'dive_light','B08':'dive_light','B09':'storm_roar','B10':'dive_light','B11':'headlamp_low','B12':'underwater_headlamp'}
MUSIC={'B01':'cold_open_pulse','B02':'quiet_setup','B03':'tension_a_rising','B04':'eerie_still','B05':'cold_drone','B06':'dark_silence','B07':'tension_b_human','B08':'air_tension','B09':'surge_storm','B10':'tension_b_human','B11':'resolve_build','B12':'dive_heartbeat_then_release'}
SHOTS=['WIDE','MED','CU','MED','XSEC','CU','WIDE','ECU']
scenes=[];sid=0;rot=0;choice_mode=0;ghost=False;dark=False;lastshots=[]
for b in beats:
    bs=BEATSET[b['id']];light=LIGHT[b['id']];n=0;pending_vis=None;first=True
    for kind,t in b['items']:
        if kind=='V': 
            if scenes and scenes[-1]['beat'].startswith(b['id']): scenes[-1].setdefault('visual_note',[]).append(t)
            else: pending_vis=t
            continue
        n+=1;sid+=1
        changes={}
        for k,v in triggers:
            if k in t:
                for kk,vv in v.items():
                    if st.get(kk)!=vv: changes[kk]=(st.get(kk),vv)
                st.update(v)
        for k,s2 in SET_KW:
            if k in t and b['id'] in('B02','B03','B11','B12'): bs=s2
        if b['id']=='B12' and ('surface' in t or 'daylight' in t.lower() or 'gate' in t): bs='gate_exterior'
        if b['id']=='B11' and t.startswith('Follow her line'): bs='sump_tunnel'
        if 'switch off everything' in t or 'You click off the lamp' in t: dark=True
        if 'You switch on the first lamp' in t: dark=False
        if 'You switch the lamp off.' in t: dark=True
        if "It's coming from below." in t: dark=False
        if t.startswith('In another version of today'): ghost=True
        if t.startswith('This one does.'): ghost=False
        shot=None;fx=[];sfx=[];trans='cut'
        words=len(t.split());dur=round(max(1.1,words*60/WPM+0.25),2)
        if t=='Two choices.' or t.startswith('Two choices'): choice_mode=1
        is_q=bool(re.fullmatch(r"[A-Z][a-z]+ or [a-z]+\.",t)) or t in('Light or dark.','Air or floor.','Now or later.','Share or refuse.','Wait or dive.','Alone or together.','Run or climb.')
        if is_q: shot='CHOICE';dur=round(dur+0.7,2);choice_mode=0;sfx.append('choice_card_thud')
        elif choice_mode: shot='CHOICE' if n%2 else 'MED'
        elif re.search(r'\d|percent|feet|degrees|liters|bottles|calories|hour|story|stories|minutes|quarter',t.lower()) and not t.startswith('Hour'): shot='DIAGRAM' if any(w in t.lower() for w in ['percent','degrees','heat','heart','carbon','liters']) else 'XSEC'
        elif t.startswith('Hour') or t in('Two hours earlier.','That night.'): shot='TIMELAPSE';trans='whip';sfx.append('typewriter_stamp')
        if not shot:
            shot=SHOTS[rot%len(SHOTS)];rot+=1
            if len(lastshots)>=2 and lastshots[-1]==lastshots[-2]==shot: shot=SHOTS[rot%len(SHOTS)];rot+=1
        lastshots.append(shot)
        if 'Two choices' in t: choice_mode=1
        lt='total_dark' if dark else light
        if bs=='gate_exterior': lt='daylight' if b['id'] in('B02','B12') else lt
        chars=[{'id':'hero','pose':'auto','expression':'auto'}]
        if b['id'] in('B02',) and ('dog' in t or 'Pilot' in t or 'He ' in t): chars.append({'id':'pilot','pose':'auto'})
        if b['id'] in('B03','B04','B05','B06','B07','B08','B09','B10','B11'): chars.append({'id':'pilot','pose':'auto'})
        if b['id'] in('B07','B08','B09','B10') : chars.append({'id':'reyes','pose':'auto'})
        if b['id']=='B10' and ('Then she\'s under' in t): pass
        if b['id']=='B12' and ('Reyes' in t or 'She made' in t): chars.append({'id':'reyes','pose':'blanket'})
        if b['id']=='B12' and ('walks out' in t or 'Pilot sniffs' in t): chars.append({'id':'pilot','pose':'muddy'})
        if ghost: fx.append('ghost_branch_pencil')
        if 'water' in t.lower() or bs in('the_dip','sump_tunnel'): fx.append('water_ripple')
        if b['id']=='B12' and bs=='sump_tunnel': fx.append('bubbles')
        if 'breath' in t.lower() and b['id']=='B04': fx.append('teal_exhale_puff')
        if any(k in changes for k in ('co2','food_bars','blanket','lamps','light_h','sump_ft')): sfx.append('hud_tick')
        hud={'stamp':(f"HOUR {st['hour']}" if st['hour'] is not None else st['clock']),
             'ledger':{k:st[k] for k in ('co2','light_h','food_bars','blanket','sump_ft') if st[k] is not None},
             'flood_clock':st['flood']}
        sc={'id':f"{b['id'].lower()}_s{n:03d}",'beat':f"{b['id']} {b['name']}",'narration':t,'tts_text':t,'target_sec':dur,'shot':shot,'set':bs,'lighting':lt,
            'characters':chars,'camera':{'move':'push_in' if shot in('CU','ECU') else ('pan' if shot in('WIDE','XSEC') else 'parallax_drift'),'amount':0.03},
            'caption':caption(t),'hud':hud,'fx':fx,'sfx':sfx,'music':MUSIC[b['id']] if first else None,'transition_in':trans}
        if changes: sc['ledger_changes']={k:{'from':v[0],'to':v[1]} for k,v in changes.items()}
        if pending_vis: sc['visual_note']=[pending_vis];pending_vis=None
        first=False
        scenes.append(sc)
ALT={'WIDE':'MED','MED':'CU','CU':'WIDE','ECU':'MED','XSEC':'MED','DIAGRAM':'CU','CHOICE':'MED','TIMELAPSE':'WIDE'}
for i in range(2,len(scenes)):
    if scenes[i]['shot']==scenes[i-1]['shot']==scenes[i-2]['shot']:
        scenes[i]['shot']=ALT[scenes[i]['shot']]
out={'video_id':'v001','title_working':'The Flooding Cave','fps':30,'resolution':[1920,1080],'voice':{'voice_id':'t0eCaS57KWbQQc1wRkah','model':'eleven_v4'},'scenes':scenes}
json.dump(out,open('../scenes/v001_scenes.json','w'),indent=1,ensure_ascii=False)
# report
tot=sum(s['target_sec'] for s in scenes);mx=max(scenes,key=lambda s:s['target_sec'])
unspoken=[(s['id'],k) for s in scenes for k in s.get('ledger_changes',{}) if k=='co2' and not re.search(r'percent|half|gauge|breath',s['narration'])]
from collections import Counter
print(json.dumps({'scenes':len(scenes),'runtime_sec':round(tot,1),'runtime_min':f"{int(tot//60)}:{int(tot%60):02d}",'avg_sec':round(tot/len(scenes),2),'longest':[mx['id'],mx['target_sec']],'over5':[s['id'] for s in scenes if s['target_sec']>5],'shots':Counter(s['shot'] for s in scenes),'sets':Counter(s['set'] for s in scenes),'co2_unspoken':unspoken},indent=1,default=str))
# three identical shots in a row
bad=[scenes[i]['id'] for i in range(2,len(scenes)) if scenes[i]['shot']==scenes[i-1]['shot']==scenes[i-2]['shot']]
print('3-in-a-row',bad)
