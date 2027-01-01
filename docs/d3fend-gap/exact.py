import json,os,csv
S=json.load(open('data/site.json'))['i']
rows=[];ex=pa=un=nodata=0
for t,v in sorted(S['techniques'].items()):
    p=f'data/api/{t}.json'
    if not os.path.exists(p): print('NO DATA',t); nodata+=1; continue
    b=json.load(open(p))['off_to_def']['results']['bindings']
    exact={x['def_tech']['value'].split('#')[-1] for x in b if 'def_tech' in x and 'value' in x['def_tech']}
    anyd={x[k]['value'].split('#')[-1] for x in b for k in x if k.startswith('def_') and 'value' in x[k]}
    for q in v['d3fend']:
        name=S['d3fend'][q][1]
        if name in exact: st='exact'; ex+=1
        elif name in anyd: st='parent-only'; pa+=1
        else: st='unbacked'; un+=1
        rows.append([t,q,name,st])
with open('exact-pairs.csv','w',newline='') as f:
    w=csv.writer(f); w.writerow(['technique','d3fend_id','d3fend_name','status']); w.writerows(rows)
tot=len(rows)
print(f'total pairings tested: {tot}')
print(f'exact match: {ex}  parent-only: {pa}  unbacked: {un}  techniques without data: {nodata}')
print(f'exact share: {ex/tot:.1%}')
