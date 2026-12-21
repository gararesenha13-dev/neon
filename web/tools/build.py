#!/usr/bin/env python3
"""Monta index.html: junta src/*, baixa os modelos livres listados em tools/assets.json e embute tudo.
Uso: python3 tools/build.py   (precisa de internet e de: pip install pillow)"""
import base64,io,json,os,sys,urllib.parse,urllib.request
from PIL import Image
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
cfg=json.load(open(R+'/tools/assets.json',encoding='utf-8'))
def get(url):
    print('baixando',url[-70:]);return urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'neon-build'}),timeout=120).read()
def raw(repo,path,br='main'):return get('https://raw.githubusercontent.com/%s/%s/%s'%(repo,br,urllib.parse.quote(path)))
def jpg(data,q):
    b=io.BytesIO();Image.open(io.BytesIO(data)).convert('RGB').resize((512,512)).save(b,'JPEG',quality=q);return b
b64=lambda d:base64.b64encode(d).decode()
html=''.join(open(R+'/src/'+f,encoding='utf-8').read() for f in sorted(os.listdir(R+'/src')))
for key,(rk,path,kind) in cfg['assets'].items():
    d=raw(cfg['repos'][rk],path);v=b64(jpg(d,82).getvalue()) if kind=='textura512' else b64(d)
    old='"%s":"@@A@@"'%key;assert html.count(old)==1,key;html=html.replace(old,'"%s":"%s"'%(key,v))
T3='https://raw.githubusercontent.com/mrdoob/three.js/r128/examples/'
html=html.replace("'@@TRUCK@@'","'%s'"%b64(get(T3+'models/gltf/CesiumMilkTruck/glTF-Binary/CesiumMilkTruck.glb')))
html=html.replace('@@GRASSDT@@','data:image/jpeg;base64,'+b64(jpg(get(T3+'textures/terrain/grasslight-big.jpg'),78).getvalue()))
libs=get(T3+'js/loaders/GLTFLoader.js').decode()+'\n'+get(T3+'js/utils/SkeletonUtils.js').decode()
html=html.replace('/*@@LIBS@@*/',libs)
assert '@@' not in html.replace('@@A@@','')
open(R+'/index.html','w',encoding='utf-8').write(html);print('pronto: index.html',len(html)//1024,'KB')
