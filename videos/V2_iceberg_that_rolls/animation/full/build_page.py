import sys
B=sys.argv[1];shots=sys.argv[2:]
head=open('../f1/f1_test.html').read().split('<script>')[0]
js='\n'.join(open(f).read() for f in ['lib_a.js','lib_b.js','timeline.js'])+'\nconst TRACK='+open(f'track_{B}.json').read()+';\n'+open('common.js').read()+'\n'+open('main.js').read()+'\n'+'\n'.join(open(f).read() for f in shots)+'\nrender(TL.beats["'+B+'"]+0.5);'
open(f'page_{B}.html','w').write(head+'<script>\n'+js+'\n</script></body></html>')
