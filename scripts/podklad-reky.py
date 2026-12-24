# Řeky a jezera pro mini mapy: výběr z Natural Earth 1:10m (volné dílo) s českými jmény a stupněm důležitosti.
# Stupeň 1 se kreslí vždy, 2 od středního přiblížení, 3 jen na podrobných výřezech (src/lib/vodstvo.ts).
# Použití: python3 scripts/podklad-reky.py <složka se staženými .geojson> src/data/podklad/reky.json
# Soubory ne_10m_rivers_lake_centerlines, ne_10m_rivers_europe, ne_10m_lakes a ne_10m_lakes_europe jsou na
# https://github.com/nvkelso/natural-earth-vector (složka geojson).
import json
import math
import os
import sys

D = sys.argv[1].rstrip('/') + '/'
CIL = sys.argv[2]
# české jméno: (stupeň, cizí jména)
R={
'Dunaj':(1,['Danube','Donau','Duna','Dunărea']),'Rýn':(1,['Rhine','Rhein','Rhin','Waal','Nederrijn','Lek','Thielle0']),
'Eufrat':(1,['Euphrates','Firat','Al Furat','Fırat','Karasu0']),'Tigris':(1,['Tigris','Dicle','Shatt al Arab']),'Nil':(1,['Nile','Damietta Branch','Rosetta Branch']),
'Seina':(1,['Seine']),'Loira':(1,['Loire']),'Rhôna':(1,['Rhône','Rhne']),'Labe':(1,['Elbe']),'Odra':(1,['Oder']),'Pád':(1,['Po']),
'Visla':(1,['Vistula']),'Amudarja':(1,['Amu  Darya','Amu Darya','Amu Darya ']),'Dněpr':(1,['Dnipro','Dnepre','Dnepr']),'Don':(1,['Don']),
'Garonna':(1,['Garonne']),'Ebro':(1,['Ebro']),'Tajo':(1,['Tajo','Tejo']),'Duero':(1,['Duero']),'Guadalquivir':(1,['Guadalquivir']),'Guadiana':(2,['Guadiana']),
'Tibera':(1,['Tevere','Tiber']),'Arno':(2,['Arno']),'Temže':(1,['Thames']),'Severn':(2,['Severn']),'Trent':(2,['Trent']),
'Vltava':(2,['Vltava']),'Morava':(2,['Morava']),'Inn':(2,['Inn']),'Mohan':(2,['Main']),'Mosela':(2,['Mosel','Moselle']),'Neckar':(2,['Neckar']),
'Vezera':(2,['Weser']),'Máza':(2,['Maas','Meuse']),'Isar':(3,['Isar']),'Enže':(3,['Enns']),'Salzach':(3,['Salzach']),'Aara':(3,['Aare']),'Ohře':(3,['Eger','Ohře']),
'Sázava':(3,['Sázava']),'Dyje':(3,['Dyje']),'Sála':(3,['Saale']),
'Marna':(2,['Marne']),'Yonna':(3,['Yonne']),'Saôna':(2,['Saône','Sane']),'Cher':(3,['Cher']),'Vienne':(3,['Vienne']),'Allier':(3,['Allier']),'Dordogne':(2,['Dordogne']),'Eura':(3,['Eure']),'Mayenne':(3,['Mayenne']),'Sarthe':(3,['Sarthe']),
'Adiže':(2,['Adige']),'Adda':(3,['Adda']),'Ticino':(3,['Ticino']),'Tanaro':(3,['Tanaro']),'Dora Baltea':(3,['Dora Baltea']),'Volturno':(3,['Volturno']),
'Dráva':(2,['Drava','Drau']),'Sáva':(2,['Sava']),'Tisa':(2,['Tisa','Tisza']),'Váh':(3,['Váh']),'Mures':(3,['Mures']),
'Hebros':(2,['Maritsa','Evros']),'Strymón':(2,['Strimonas','Strymnas','Struma']),'Axios':(2,['Vardar','Axios']),'Haliakmón':(3,['Haliacmon']),'Acheloos':(3,['Acheloos']),
'Halys':(2,['Kızılırmak','Kiz?lirmak','Kizilirmak']),'Sangarios':(3,['Sakarya']),'Maiandros':(3,['Büyük Menderes','Byk Menderes']),'Hermos':(3,['Gediz']),
'Jordán':(2,['Jordan']),'Sebú':(3,['Oued Sebou']),'Dněstr':(2,['Dniester']),'Prut':(3,['Prut']),
'Zeravšan':(2,['Zeravshan','Zarafshon','Zeravshon']),'Murgab':(2,['Murghab','Murgap','Morghab']),'Harírúd':(2,['Harirud','Tejen']),'Karche':(3,['Karkheh']),'Sefídrúd':(3,['Sefid','Qezel Owzan'])}
# Velké řeky Asie pro okno Mezitím jinde (docs/podklady/mapa-orientace.md › Okno do Asie). Zvlášť, protože jména úseků
# (Huang, Chang Jiang) platí jen tam a stačí jim hrubší obrys: kreslí se na výřezu od Athén po Luo-jang.
ASIE={'Indus':['Shiquan','Indus'],'Ganga':['Ganges'],'Žlutá řeka':['Huang'],'Jang-c’':['Tuotuo','Tongtian','Jinsha','Chang Jiang','Yangtze']}
alias={a:(c,s) for c,(s,l) in R.items() for a in l}
def lines(g):
  c=g['coordinates'] if g else []
  if not c: return []
  return [c] if g['type']=='LineString' else [x for x in c if x]
def inside(l): return any(-12<p[0]<72 and 18<p[1]<60 for p in l)
def dp(p,t):
  if len(p)<3: return p
  a,b=p[0],p[-1]; k=math.cos(math.radians(a[1])); dx=(b[0]-a[0])*k; dy=b[1]-a[1]; n=math.hypot(dx,dy); m=-1;mi=0
  for i in range(1,len(p)-1):
    x=(p[i][0]-a[0])*k;y=p[i][1]-a[1]
    d=abs(x*dy-y*dx)/n if n else math.hypot(x,y)
    if d>m:m=d;mi=i
  if m<=t: return [a,b]
  return dp(p[:mi+1],t)[:-1]+dp(p[mi:],t)
feats=[]
for f in ['ne_10m_rivers_lake_centerlines','ne_10m_rivers_europe']:
  for x in json.load(open(D + f+'.geojson'))['features']: feats.append((f,x['properties'],[l for l in lines(x['geometry']) if inside(l)]))
num={}
for f,p,ls in feats:
  if not ls: continue
  if p.get('name') in alias and p.get('rivernum') and p['name'] not in('Morava','Belaya'): num.setdefault((f,p['rivernum']),alias[p['name']][0])
out={}
seen=set()
for f,p,ls in feats:
  n=p.get('name'); c=alias[n][0] if n in alias else (num.get((f,p.get('rivernum'))) if not n else None)
  if not c: continue
  for l in ls:
    q=[[round(a[0],3),round(a[1],3)] for a in l]
    if c=='Morava' and not(48<q[0][1]<51): continue
    if c=='Don' and q[0][0]<30: continue
    k=(tuple(q[0]),tuple(q[-1]))
    if k in seen or k[::-1] in seen: continue
    seen.add(k); q=dp(q,0.006); out.setdefault(c,[]).append(q)
for c in R:
  if c not in out: print('chybí',c)
# řetězení úseků, které na sebe navazují
def chain(ls):
  ls=[l[:] for l in ls]; z=True
  while z:
    z=False
    for i in range(len(ls)):
      for j in range(len(ls)):
        if i!=j and ls[i][-1]==ls[j][0]: ls[i]+=ls[j][1:]; del ls[j]; z=True; break
      if z: break
  return ls
reky=[{'nazev':c,'stupen':R[c][0],'cary':chain(out[c])} for c in R if c in out]
aliasA={a:c for c,l in ASIE.items() for a in l}
vAsii=lambda l: 65<l[0][0]<125
useky=[(x['properties'],[l for l in lines(x['geometry']) if vAsii(l)]) for x in json.load(open(D+'ne_10m_rivers_lake_centerlines.geojson'))['features']]
numA={p['rivernum']:aliasA[p['name']] for p,ls in useky if ls and p.get('rivernum') and p['name'] in aliasA}
asie={}
for p,ls in useky:
  c=aliasA.get(p['name']) or (numA.get(p.get('rivernum')) if not p['name'] else None)
  for l in ls:
    if c and math.dist(l[0],l[-1])>0.1: asie.setdefault(c,[]).append(dp([[round(a[0],3),round(a[1],3)] for a in l],0.02))
# Úseky velkých asijských řek na sebe v datech navazují jen přibližně a některé jdou proti proudu: spojí se do jednoho toku.
def spoj(ls):
  ls=[l[:] for l in ls]; z=True
  while z:
    z=False
    for i in range(len(ls)):
      for j in range(len(ls)):
        if i==j: continue
        for a,b in ((ls[i],ls[j]),(ls[i],ls[j][::-1]),(ls[i][::-1],ls[j])):
          if math.dist(a[-1],b[0])<0.05: ls[i]=a+b[1:]; del ls[j]; z=True; break
        if z: break
      if z: break
  return ls
reky+=[{'nazev':c,'stupen':1,'cary':spoj(asie[c])} for c in ASIE]
J={'Bodamské jezero':['Bodensee'],'Ženevské jezero':['Lake Geneva','Lac Léman'],'Balaton':['Lake Balaton'],'Lago di Garda':['Lago di Garda','Lake Garda'],'Mrtvé moře':['Dead Sea'],'Galilejské jezero':['Sea of Galilee'],'Vanské jezero':['Lake Van'],'Urmijské jezero':['Lake Urmia'],'Tuz':['Lake Tuz'],'Sevan':['Lake Sevan'],'Trasimeno':['Trasimeno'],'Lago di Como':['Lago di Como'],'Bolsenské jezero':['Lago di Bolsena'],'Neuchâtelské jezero':['Neuchâtel'],'Chiemsee':['CHIEMSEE'],'Curyšské jezero':['Zürichsee'],'Lucernské jezero':['Vierwaldstättersee']}
ja={a:c for c,l in J.items() for a in l}; jez={}
for f in ['ne_10m_lakes','ne_10m_lakes_europe']:
  for x in json.load(open(D + f+'.geojson'))['features']:
    n=x['properties'].get('name'); g=x['geometry']
    if not g: continue
    ps=[g['coordinates']] if g['type']=='Polygon' else g['coordinates']
    if n in ja and ja[n] not in jez:
      r=ps[0][0]; q=[[round(a[0],3),round(a[1],3)] for a in r]; h=len(q)//2; jez[ja[n]]=dp(q[:h+1],.004)[:-1]+dp(q[h:],.004)
json.dump({'zdroj':'Natural Earth 1:10m (volné dílo), výběr a česká jména: scripts/podklad-reky.py','reky':reky,'jezera':[{'nazev':c,'obrys':o} for c,o in jez.items()]},open(CIL,'w'),ensure_ascii=False,separators=(',',':'))
print(os.path.getsize(CIL),len(reky))
