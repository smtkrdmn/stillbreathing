# V2 Stage 5: scene JSON from STAGE4_script_v1.md (run from this folder)
import re, json
from collections import Counter
src=open('../STAGE4_script_v1.md').read()
body=src[src.index('### B01'):src.index('## Self-review')]
beats=[];cur=None
for l in body.splitlines():
    l=l.rstrip()
    if l.startswith('### '):
        m=re.match(r'### (B\d+) — (.*)',l);cur={'id':m.group(1),'name':m.group(2),'items':[]};beats.append(cur)
    elif l.startswith('> VISUAL:'):cur['items'].append(('V',l[9:].strip()))
    elif re.match(r'> F\d',l):cur['items'].append(('F',l[2:].strip()))
    elif l.strip() and not l.startswith('---'):cur['items'].append(('N',l.strip()))
WPM=167
QUESTIONS={'Be seen, or be safe.','Send or warm.','Fire or wait.','Stove or pond.','Stay or cross.','Hold or run.','Wait or edge.'}
NUM={'seventy feet':'70 FT','seven-story':'7-STORY','nine times more':'9× MORE','nine you can\'t':'9 YOU CAN\'T','two days':'2 DAYS','Ten forty':'10:40','three hours':'3 HRS','Three hours':'3 HRS','Twenty-four':'24','Twenty ounces':'20 OZ','Three thousand calories':'3,000 CAL','forty-one percent':'41%','Forty-one percent':'41%','six percent':'6%','is now six':'IS NOW 6%','Nineteen percent':'19%','eleven minutes':'11 MIN','Eleven ten':'23:10','Three twenty':'03:20','fifty feet':'50 FT','Nine in the morning':'09:00','Three ounces':'3 OZ','Six hundred calories':'600 CAL','Fifteen hundred calories':'1,500 CAL','Three more ounces':'3 MORE OZ','three hundred calories':'300 CAL','Forty minutes':'40 MIN','Six forty':'18:40','Forty seconds':'40 SEC','One forty':'13:40','Two forty':'14:40','At four':'16:00','Ten past two':'14:10','Nine thirty':'21:30','Eleven in the morning':'11:00','one minute':'1 MIN','Ten, roughly':'~10 MIN','nine straight':'9 DAYS','Two hours':'2 HRS','Two flares':'2 FLARES','One flare left':'1 FLARE LEFT','Day one':'DAY 1','Day two':'DAY 2','Day three':'DAY 3'}
def caption(t):
    c=t
    for k,v in sorted(NUM.items(),key=lambda x:-len(x[0])):c=c.replace(k,v)
    words=c.rstrip('.').split();chunks=[];i=0
    while i<len(words):
        n=3 if len(words)-i>4 else (len(words)-i if len(words)-i<=3 else 2)
        chunks.append(' '.join(words[i:i+n]).upper().strip(',.'));i+=n
    hl=next((ch for ch in chunks if re.search(r'\d',ch)),None) or max(chunks,key=lambda x:max(len(w) for w in x.split()))
    return {'chunks':chunks,'highlight':hl}
st={'stamp':'DAY 1 — 10:52','tip':'green','fuel_oz':None,'food_cal':None,'msg_pct':None,'flares':None}
triggers=[
 ('Day one. Ten forty',{'stamp':'DAY 1 — 10:40'}),
 ('One forty. No helicopter.',{'stamp':'DAY 1 — 13:40'}),
 ('At four, the messenger',{'stamp':'DAY 1 — 16:00'}),
 ('Twenty ounces of stove fuel',{'fuel_oz':20}),
 ('Three thousand calories',{'food_cal':3000}),
 ('forty-one percent.',{'msg_pct':41}),
 ('Two flares.',{'flares':2}),
 ('Eleven ten at night',{'stamp':'DAY 1 — 23:10'}),
 ('Forty-one percent is now six.',{'msg_pct':6}),
 ('Nineteen percent.',{'msg_pct':19}),
 ('Then the screen goes dark',{'msg_pct':0}),
 ('Day two. Three twenty',{'stamp':'DAY 2 — 03:20'}),
 ('A red glow climbs',{'flares':1}),
 ('Nine in the morning.',{'stamp':'DAY 2 — 09:00'}),
 ('Three ounces of fuel.',{'fuel_oz':17,'food_cal':2400}),
 ('Ten past two.',{'stamp':'DAY 2 — 14:10'}),
 ('Every slab that falls off',{'tip':'amber'}),
 ('Nine thirty at night.',{'stamp':'DAY 2 — 21:30'}),
 ('Fifteen hundred calories.',{'food_cal':900}),
 ('Three more ounces.',{'fuel_oz':14}),
 ('Day three. Eleven',{'stamp':'DAY 3 — 11:05'}),
 ('Breakfast is the last',{'food_cal':600}),
 ("It's leaning.",{'tip':'red_edge'}),
 ('Six forty.',{'stamp':'DAY 3 — 18:40'}),
 ('A slow lean.',{'tip':'red'}),
 ('You light it so the helicopter',{'flares':0}),
 ('Behind you, the berg finishes',{'tip':'off'}),
]
BEATSET={'B01':'plateau_top','B02':'plateau_top','B03':'trench','B04':'trench','B05':'trench','B06':'pond','B07':'berg_xsec','B08':'trench','B09':'plateau_top','B10':'berg_xsec','B11':'shelf_edge'}
LIGHT={'B01':'midnight_sun_gold','B02':'midnight_sun_gold','B03':'grey_fog','B04':'grey_fog_bright','B05':'grey_fog','B06':'pale_sun','B07':'pale_sun','B08':'gold_low_sun','B09':'thinning_fog','B10':'grey_fog','B11':'grey_fog'}
MUSIC={'B01':'cold_open_pulse','B02':'quiet_setup','B03':'fog_drone','B04':'tension_a_small','B05':'tension_a_rising','B06':'quiet_warm','B07':'impact_then_drone','B08':'predator_slow','B09':'hope_false','B10':'roll_build','B11':'release_then_resolve'}
SHOTS=['WIDE','MED','CU','MED','XSEC','CU','WIDE','ECU']
scenes=[];rot=0;choice=0;ghost=False;last=[];flies=[]
for b in beats:
    bs=BEATSET[b['id']];n=0;pend=[];first=True;pendF=None
    for kind,t in b['items']:
        if kind=='V':pend.append(t);continue
        if kind=='F':pendF=t;continue
        n+=1;changes={}
        for k,v in triggers:
            if k in t:
                for kk,vv in v.items():
                    if st.get(kk)!=vv:changes[kk]=(st.get(kk),vv)
                st.update(v)
        lt=LIGHT[b['id']]
        if b['id']=='B11' and ('cold hits' in t or 'Your lungs' in t or 'Roughly one' in t or 'Ten, roughly' in t or "you don't fight" in t or 'Then you reach' in t):bs,lt='underwater_berg','underwater'
        elif b['id']=='B11' and ('fingers find' in t or 'Hands grab' in t or 'blanket' in t or 'teeth' in t or 'says it for you' in t or 'last flare' in t or 'light it' in t):bs='boat_deck'
        elif b['id']=='B11' and ('berg finishes' in t or 'plateau goes under' in t or 'blue belly' in t or 'hasn\'t seen the sun' in t or 'tracker is still blinking' in t or 'Still telling' in t):bs='berg_xsec'
        elif b['id']=='B11' and ('dock' in t or 'laptop' in t or 'still sending' in t or 'keeps counting' in t or 'drifting again' in t or 'roll again' in t or 'best data' in t or 'never get it' in t or 'photo' in t or 'upside down' in t or 'still breathing' in t):bs='dock'
        if b['id']=='B02' and ('helicopter' in t.lower() or 'pilot' in t.lower() or 'fog comes' in t):bs='open_sea_fog' if 'lifts off' in t or 'shrink' in t or 'sound' in t.lower() or 'nothing' in t.lower() or 'fog comes' in t else bs
        if b['id']=='B03' and t.startswith(('The low shelf','Any boat','But it\'s the edge')):bs='shelf_edge'
        if b['id']=='B05' and ('engine' in t.lower() or 'boats' in t or 'grey' in t or 'smear' in t):bs='open_sea_fog'
        if b['id']=='B08' and ('white head' in t or 'swimming' in t or 'swim' in t or 'climbs out' in t):bs='shelf_edge'
        if b['id']=='B09' and ('circles' in t or 'land' in t or 'winch' in t or 'bag' in t):bs='plateau_top'
        if t.startswith('On the other path'):ghost=True
        fx=[];sfx=[];trans='cut';shot=None
        words=len(t.split());dur=round(max(1.1,words*60/WPM+0.25),2)
        isq=t in QUESTIONS
        if any('CHOICE card' in v for v in pend):choice=1
        if isq:shot='CHOICE';dur=round(dur+0.7,2);sfx.append('choice_card_thud');choice=0
        elif re.match(r'^(Day (one|two|three)\.|One forty\.|Eleven ten|Nine in the|Ten past two|Nine thirty|Six forty)',t):shot='TIMELAPSE';trans='whip';sfx.append('typewriter_stamp')
        elif any(v.startswith('DIAGRAM') for v in pend):shot='DIAGRAM'
        elif any(v.startswith('fact card') for v in pend):shot='DIAGRAM' if 'percent' in t or 'width' in t else 'MED'
        if not shot:
            shot=SHOTS[rot%len(SHOTS)];rot+=1
            if len(last)>=2 and last[-1]==last[-2]==shot:shot=SHOTS[rot%len(SHOTS)];rot+=1
        if pendF:trans='flythrough';flies.append((pendF.split(':')[0],b['id']))
        last.append(shot)
        chars=[{'id':'hero','pose':'auto','expression':'auto'}]
        if b['id'] not in('B01',) or 'photo' in t:chars.append({'id':'lena','pose':'splint' if b['id']!='B01' else 'auto','expression':'auto'})
        if b['id']=='B08' and not t.startswith(('You heat','Three more','She stops','Lena talks','She tells','Every berg','Melting','Nobody','That\'s the part','You tell her','She laughs','Late in','Lower','You feel','Lena whispers','That\'s the whole','The groans','You don\'t sleep')):chars.append({'id':'bear','pose':'auto'})
        if b['id'] in('B02','B09') and 'helicopter' in t.lower():chars.append({'id':'helicopter','pose':'auto'})
        if b['id']=='B11' and bs in('boat_deck','shelf_edge'):chars.append({'id':'boat_crew','pose':'auto'})
        if ghost:fx.append('ghost_branch_pencil')
        if t.startswith(('Back in your trench','You moved','Lena on your back','The plateau becomes','There\'s nothing to hold')) or 'snap back' in ' '.join(pend):pass
        if bs in('open_sea_fog','trench','plateau_top','shelf_edge') and 'fog' in lt:fx.append('fog_drift')
        if bs=='underwater_berg':fx+=['bubbles','light_rays']
        if any(k in changes for k in('fuel_oz','food_cal','msg_pct','flares','tip')):sfx.append('hud_tick')
        hud={'stamp':st['stamp'],'tip_gauge':st['tip'],'ledger':{k:st[k] for k in('fuel_oz','food_cal','msg_pct','flares') if st[k] is not None}}
        sc={'id':f"{b['id'].lower()}_s{n:03d}",'beat':f"{b['id']} {b['name']}",'narration':t,'tts_text':t,'target_sec':dur,'shot':shot,'set':bs,'lighting':lt,
            'characters':chars,'camera':{'move':'flythrough' if pendF else ('push_in' if shot in('CU','ECU') else ('pan' if shot in('WIDE','XSEC') else 'parallax_drift')),'amount':0.03},
            'caption':caption(t),'hud':hud,'fx':fx,'sfx':sfx,'music':MUSIC[b['id']] if first else None,'transition_in':trans}
        if pendF:sc['flythrough']=pendF;pendF=None
        if changes:sc['ledger_changes']={k:{'from':v[0],'to':v[1]} for k,v in changes.items()}
        if pend:sc['visual_note']=pend;pend=[]
        if t.startswith(('Back in your trench','There\'s nothing to hold')):ghost=False
        first=False;scenes.append(sc)
ALT={'WIDE':'MED','MED':'CU','CU':'WIDE','ECU':'MED','XSEC':'MED','DIAGRAM':'CU','CHOICE':'MED','TIMELAPSE':'WIDE'}
for i in range(2,len(scenes)):
    if scenes[i]['shot']==scenes[i-1]['shot']==scenes[i-2]['shot'] and scenes[i]['shot']!='CHOICE':scenes[i]['shot']=ALT[scenes[i]['shot']]
out={'video_id':'v002','title_working':'The Iceberg That Rolls','fps':30,'resolution':[1920,1080],'voice':{'engine':'Kokoro-82M','voice':'am_michael','speed':0.93},'scenes':scenes}
json.dump(out,open('v002_scenes.json','w'),indent=1,ensure_ascii=False)
tot=sum(s['target_sec'] for s in scenes);mx=max(scenes,key=lambda s:s['target_sec'])
silent=[(s['id'],k) for s in scenes for k in s.get('ledger_changes',{}) if k=='tip']
print(json.dumps({'scenes':len(scenes),'runtime_est':f"{int(tot//60)}:{int(tot%60):02d}",'avg':round(tot/len(scenes),2),'longest':[mx['id'],mx['target_sec']],'over5':[s['id'] for s in scenes if s['target_sec']>5],'shots':Counter(s['shot'] for s in scenes),'sets':Counter(s['set'] for s in scenes),'flythroughs':flies,'questions':[s['narration'] for s in scenes if s['narration'] in QUESTIONS],'tip_changes':silent},default=str,indent=1))
print('3-in-a-row',[scenes[i]['id'] for i in range(2,len(scenes)) if scenes[i]['shot']==scenes[i-1]['shot']==scenes[i-2]['shot']])
