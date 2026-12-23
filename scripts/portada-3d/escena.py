import bpy,math,os,sys,json,random,numpy as np; sys.path.insert(0,'.')
from mathutils import Vector,Matrix,Euler
bpy.ops.wm.read_factory_settings(use_empty=True)
import rig; from rig import material
S=bpy.context.scene; C=S.collection; AN,AL=2.7,1.95; ZB,ZH=.13,.17
def liga(o,padre=None):
    if o.name not in C.objects: C.objects.link(o)
    if padre: o.parent=padre
    return o
def vacio(n,p=(0,0,0)): e=bpy.data.objects.new(n,None); e.location=p; return liga(e)
def caja(n,x0,x1,y0,y1,z0,z1,mat,bis=.02,padre=None,seg=3,esq=0):
    # placa con esquinas redondeadas en planta (esq) y filo suavizado (bis)
    import bmesh; bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1)
    for v in bm.verts: v.co=Vector((x0 if v.co.x<0 else x1,y0 if v.co.y<0 else y1,z0 if v.co.z<0 else z1))
    if esq: bmesh.ops.bevel(bm,geom=[e for e in bm.edges if abs(e.verts[0].co.z-e.verts[1].co.z)>1e-6],offset=esq,segments=8,affect='EDGES',profile=.5)
    if bis: bmesh.ops.bevel(bm,geom=[e for e in bm.edges if abs(e.verts[0].co.z-e.verts[1].co.z)<1e-6],offset=bis,segments=seg,affect='EDGES',profile=.5)
    me=bpy.data.meshes.new(n); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new(n,me); me.materials.append(mat); liga(o,padre)
    for p in me.polygons: p.use_smooth=True
    me.set_sharp_from_angle(angle=.6); return o
def marca(o,arriba=False): # s: por dónde va la ola que cambia papel por compu (0 borde de abajo, 1 bisagra, 2 borde de arriba)
    a=o.data.attributes.new('s','FLOAT','POINT')
    for i,v in enumerate(o.data.vertices): a.data[i].value=1+v.co.y/AL
def img(n,nc=False):
    i=bpy.data.images.load(os.path.abspath(f'tex/{n}.png'))
    if nc: i.colorspace_settings.name='Non-Color'
    return i
olas=[]
def ola(m): # el material se deshace por delante de la ola, con el borde encendido
    t=m.node_tree; N=t.nodes; L=t.links; out=N['Material Output']; prev=out.inputs[0].links[0].from_socket
    at=N.new('ShaderNodeAttribute'); at.attribute_name='s'; tc=N.new('ShaderNodeTexCoord'); no=N.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=5; no.inputs['Detail'].default_value=6; L.new(tc.outputs['Object'],no.inputs['Vector'])
    def mt(op,a,b):
        n=N.new('ShaderNodeMath'); n.operation=op
        for i,x in enumerate((a,b)):
            if isinstance(x,(int,float)): n.inputs[i].default_value=x
            else: L.new(x,n.inputs[i])
        return n
    w=N.new('ShaderNodeValue'); w.outputs[0].default_value=-1; olas.append(w.outputs[0])
    s=mt('ADD',at.outputs['Fac'],mt('MULTIPLY',mt('SUBTRACT',no.outputs['Fac'],.5).outputs[0],.34).outputs[0]); d=mt('SUBTRACT',s.outputs[0],w.outputs[0])
    vive=mt('GREATER_THAN',d.outputs[0],0); borde=mt('LESS_THAN',d.outputs[0],.02)
    em=N.new('ShaderNodeEmission'); em.inputs[0].default_value=(1,.9,.72,1); em.inputs[1].default_value=1.3
    m1=N.new('ShaderNodeMixShader'); L.new(borde.outputs[0],m1.inputs[0]); L.new(prev,m1.inputs[1]); L.new(em.outputs[0],m1.inputs[2])
    tr=N.new('ShaderNodeBsdfTransparent'); m2=N.new('ShaderNodeMixShader'); L.new(vive.outputs[0],m2.inputs[0]); L.new(tr.outputs[0],m2.inputs[1]); L.new(m1.outputs[0],m2.inputs[2]); L.new(m2.outputs[0],out.inputs[0]); m.surface_render_method='DITHERED'; return m
tinta_t=[]
def papel(n,tinta,orden=None):
    m=material(n,(1,1,1),.82); t=m.node_tree; N=t.nodes; L=t.links; b=N['Principled BSDF']; b.inputs['Specular IOR Level'].default_value=.18
    uv=N.new('ShaderNodeUVMap'); uv.uv_map='UV'
    def tx(i): x=N.new('ShaderNodeTexImage'); x.image=i; x.extension='EXTEND'; L.new(uv.outputs[0],x.inputs[0]); return x
    h=tx(img('hoja')); ti=tx(img(tinta)); tc=N.new('ShaderNodeTexCoord')
    def ruido(esc,det,rug=.6):
        x=N.new('ShaderNodeTexNoise'); x.inputs['Scale'].default_value=esc; x.inputs['Detail'].default_value=det; x.inputs['Roughness'].default_value=rug; L.new(tc.outputs['Object'],x.inputs['Vector']); return x.outputs['Fac']
    def rampa(f,a,b_,c0,c1):
        r=N.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=a; r.color_ramp.elements[1].position=b_; r.color_ramp.elements[0].color=(*c0,1); r.color_ramp.elements[1].color=(*c1,1); L.new(f,r.inputs[0]); return r.outputs[0]
    def mul(a,b_,f=1):
        x=N.new('ShaderNodeMix'); x.data_type='RGBA'; x.blend_type='MULTIPLY'; x.inputs[0].default_value=f; L.new(a,x.inputs[6]); L.new(b_,x.inputs[7]); return x.outputs[2]
    c=mul(h.outputs[0],rampa(ruido(1.3,8),.3,.72,(.91,.85,.72),(1,1,1))) # manchas de uso
    c=mul(c,rampa(ruido(95,3),.3,.7,(.93,.91,.87),(1,1,1)))              # fibra
    ed=N.new('ShaderNodeAttribute'); ed.attribute_name='borde'; c=mul(c,rampa(ed.outputs['Fac'],0,1,(.84,.74,.57),(1,1,1)))
    fa=ti.outputs['Alpha']
    if orden is not None:
        im=bpy.data.images.new('orden',orden.shape[1],orden.shape[0],float_buffer=True,is_data=True); px=np.ones((*orden.shape,4),np.float32); px[...,0]=orden[::-1]; im.pixels.foreach_set(px.ravel()); im.update(); im.pack()
        o=tx(im); o.interpolation='Closest'; v=N.new('ShaderNodeValue'); tinta_t.append(v.outputs[0]); sp=N.new('ShaderNodeSeparateColor'); L.new(o.outputs[0],sp.inputs[0])
        lt=N.new('ShaderNodeMath'); lt.operation='LESS_THAN'; L.new(sp.outputs[0],lt.inputs[0]); L.new(v.outputs[0],lt.inputs[1]); mm=N.new('ShaderNodeMath'); mm.operation='MULTIPLY'; L.new(fa,mm.inputs[0]); L.new(lt.outputs[0],mm.inputs[1]); fa=mm.outputs[0]
    x=N.new('ShaderNodeMix'); x.data_type='RGBA'; L.new(fa,x.inputs[0]); L.new(c,x.inputs[6]); L.new(ti.outputs[0],x.inputs[7]); L.new(x.outputs[2],b.inputs['Base Color'])
    rg=N.new('ShaderNodeMix'); L.new(fa,rg.inputs[0]); rg.inputs[2].default_value=.84; rg.inputs[3].default_value=.38; L.new(rg.outputs[0],b.inputs['Roughness'])
    # relieve: fibra, ondas de humedad y el surco de la birome
    su=N.new('ShaderNodeMath'); su.operation='MULTIPLY_ADD'; L.new(ruido(60,4),su.inputs[0]); su.inputs[1].default_value=.25; L.new(ruido(2.2,3),su.inputs[2]); sb=N.new('ShaderNodeMath'); sb.operation='MULTIPLY_ADD'; L.new(fa,sb.inputs[0]); sb.inputs[1].default_value=-.25; L.new(su.outputs[0],sb.inputs[2])
    bu=N.new('ShaderNodeBump'); bu.inputs['Strength'].default_value=.35; bu.inputs['Distance'].default_value=.02; L.new(sb.outputs[0],bu.inputs['Height']); L.new(bu.outputs[0],b.inputs['Normal'])
    return ola(m)
def hoja(n,mat,y0,z,padre,rulo):
    nx,ny=90,66; vs=[];uv=[];bo=[]
    for j in range(ny+1):
        for i in range(nx+1):
            u,v=i/nx,j/ny; x=(u-.5)*AN; y=y0+v*AL; d=max(0,(u-.72)/.28)*max(0,(.36-v)/.36) if rulo else max(0,(u-.8)/.2)*max(0,(v-.75)/.25)
            zz=z+.004+.02*(1+math.sin(u*5+v*3))*math.sin(v*3.14)*(u*(1-u)*4)**.5+(.55 if rulo else .16)*d**2.0
            vs.append((x,y,zz)); uv.append((u,v)); bo.append(min(1,min(u,1-u,v if rulo else 1-v)*14))
    fs=[(j*(nx+1)+i,j*(nx+1)+i+1,(j+1)*(nx+1)+i+1,(j+1)*(nx+1)+i) for j in range(ny) for i in range(nx)]
    me=bpy.data.meshes.new(n); me.from_pydata(vs,[],fs); l=me.uv_layers.new(name='UV')
    for lo in me.loops: l.data[lo.index].uv=uv[lo.vertex_index]
    a=me.attributes.new('borde','FLOAT','POINT'); [setattr(a.data[i],'value',b) for i,b in enumerate(bo)]
    for p in me.polygons: p.use_smooth=True
    o=bpy.data.objects.new(n,me); me.materials.append(mat); liga(o,padre); marca(o)
    if rulo: # con el brazo encima, la punta queda aplastada
        o.shape_key_add(name='b'); k=o.shape_key_add(name='plana')
        for i,v in enumerate(vs):
            u,q=uv[i]; d=max(0,(u-.72)/.28)*max(0,(.36-q)/.36); k.data[i].co.z=v[2]-.5*d**2.0
    return o
# ---------- escritura: recorrido de la birome y orden en que aparece la tinta
cajas=json.load(open('tex/cajas.json')); im=bpy.data.images.load(os.path.abspath('tex/tinta_inf.png')); iw,ih=im.size; al=np.array(im.pixels[:],dtype=np.float32).reshape(ih,iw,4)[::-1,:,3]
orden=np.zeros((ih,iw),np.float32); tramos=[]; T=.35
for (k,x0,y0,x1,y1),dur in zip(cajas,(.62,.72,.55,.72,1.55)):
    x0,x1,y0,y1=int(x0),int(x1)+8,int(y0)-6,int(y1)+6; zona=al[y0:y1,x0:x1]>.3; cx=np.where(zona.any(0))[0]; a,b=x0+cx[0],x0+cx[-1]
    xs=np.arange(iw); orden[y0:y1,x0-10:x1+10]=(T+dur*np.clip((xs[x0-10:x1+10]-a)/(b-a),0,1))[None,:]
    cen=[]
    for x in range(a,b+1):
        q=np.where(al[y0:y1,max(0,x-9):x+10].max(1)>.3)[0]; cen.append((y0+q[0],y0+q[-1]) if len(q) else (cen[-1] if cen else (y0+90,y0+110)))
    tramos.append((T,T+dur,a,b,cen)); T+=dur+.2
FIN=T-.2
def birome_en(t):
    def p(tr,t):
        a,b=tr[2],tr[3]; f=min(1,max(0,(t-tr[0])/(tr[1]-tr[0]))); x=a+f*(b-a); lo,hi=tr[4][int(f*(b-a))]; fase=(x-a)/62*2*math.pi
        return Vector((x+7*math.cos(fase),(lo+hi)/2+(hi-lo)*.42*math.sin(fase),0))
    z=0
    if t<=tramos[0][0]: q=p(tramos[0],0); z=.1*min(1,(tramos[0][0]-t)/.35)
    else:
        for i,tr in enumerate(tramos):
            if t<=tr[1]: q=p(tr,t); break
            if i+1<len(tramos) and t<tramos[i+1][0]:
                f=(t-tr[1])/(tramos[i+1][0]-tr[1]); g=f*f*(3-2*f); q=p(tr,tr[1]).lerp(p(tramos[i+1],tramos[i+1][0]),g); z=.13*math.sin(math.pi*f); break
        else: q=p(tramos[-1],9)
    return Vector(((q.x/iw-.5)*AN,-q.y/ih*AL,ZH+.03+z))
# ---------- libreta
lomo=ola(material('lomo',(.78,.69,.52),.9)); N=lomo.node_tree.nodes; L=lomo.node_tree.links; tc=N.new('ShaderNodeTexCoord'); wv=N.new('ShaderNodeTexWave'); wv.bands_direction='Z'; wv.inputs['Scale'].default_value=26; wv.inputs['Distortion'].default_value=1.2; L.new(tc.outputs['Object'],wv.inputs[0]); r=N.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color=(.42,.33,.21,1); r.color_ramp.elements[1].color=(.86,.78,.62,1); L.new(wv.outputs['Fac'],r.inputs[0]); L.new(r.outputs[0],N['Principled BSDF'].inputs['Base Color'])
carton=ola(material('carton',(.03,.035,.045),.6)); alambre=ola(material('alambre',(.62,.62,.64),.22,1))
tapa_sup=vacio('bisagra',(0,0,ZB))
o=caja('tapaInf',-AN/2-.05,AN/2+.05,-AL-.05,-.07,0,.035,carton,.008,esq=.07); marca(o)
o=caja('taco',-AN/2,AN/2,-AL,-.09,.035,ZH-.004,lomo,.004,esq=.03); marca(o)
hoja('hojaInf',papel('papelInf','tinta_inf',orden),-AL,ZH+.002,None,True)
o=caja('tapaSup',-AN/2-.05,AN/2+.05,.07,AL+.05,-ZB,-ZB+.035,carton,.008,tapa_sup,esq=.07); marca(o)
o=caja('tacoSup',-AN/2,AN/2,.09,AL,-ZB+.035,.018,lomo,.004,tapa_sup,esq=.03); marca(o)
hoja('hojaSup',papel('papelSup','tinta_sup'),0,.024,tapa_sup,False)
for ob in ('hojaSup','hojaInf'): # la hoja termina antes del espiral
    me=bpy.data.objects[ob].data
    for capa in [me.vertices]+([k.data for k in me.shape_keys.key_blocks] if me.shape_keys else []):
        for v in capa:
            if abs(v.co.y)<.085: v.co.y=.085 if ob=='hojaSup' else -.085
nl=24
for i in range(nl):
    x=(i+.5)/nl*(AN-.24)-(AN-.24)/2
    for dx in(-.017,.017):
        bpy.ops.mesh.primitive_torus_add(major_radius=.125,minor_radius=.0095,major_segments=28,minor_segments=8,location=(x+dx,0,.115),rotation=(0,math.pi/2,0)); o=bpy.context.object; o.data.materials.append(alambre); bpy.ops.object.transform_apply(location=False,rotation=True)
        for p in o.data.polygons: p.use_smooth=True
        marca(o)
# ---------- compu
alu=material('alu',(.62,.61,.6),.32,.9); alu2=material('alu2',(.5,.49,.48),.4,.9); negro=material('negro',(.012,.012,.013),.3); tecla=material('tecla',(.022,.021,.021),.5)
LW,LD=AN/2-.02,AL-.02
base=caja('base',-LW,LW,-LD,-.03,.02,ZB,alu,.018,esq=.1)
caja('pozo',-LW+.16,LW-.16,-1.12,-.2,ZB-.004,ZB+.001,negro,0,esq=.03)
caja('panel',-.46,.46,-1.83,-1.24,ZB-.004,ZB+.0022,alu2,.001,esq=.04)
teclas=[]; an=(2*LW-.36)/14; al_=.92/5
for f in range(5):
    cols=[(1,)]*14 if f<4 else [(1,),(1,),(1,),(1.25,),(5.5,),(1.25,),(1,),(1,),(1,)]; x=-LW+.18
    for (w,) in cols:
        k=caja('t',-w*an/2+.011,w*an/2-.011,-al_/2+.012,al_/2-.012,-.02,.016,tecla,.007,seg=2,esq=.02); k.location=(x+w*an/2,-.2-al_*(f+.5),ZB); x+=w*an; teclas.append(k)
tapa=caja('tapa',-LW,LW,.03,LD,-.055,0,alu,.014,tapa_sup,esq=.1); caja('marco',-LW+.012,LW-.012,.04,LD-.012,-.004,.003,negro,.001,tapa_sup,esq=.09)
pant=material('pantalla',(0,0,0),.25); t=pant.node_tree; x=t.nodes.new('ShaderNodeTexImage'); x.image=img('ui'); b=t.nodes['Principled BSDF']; b.inputs['Specular IOR Level'].default_value=.12; t.links.new(x.outputs[0],b.inputs['Emission Color']); brillo=b.inputs['Emission Strength']
me=bpy.data.meshes.new('pant'); a,b_,c,d=-LW+.07,LW-.07,.13,LD-.075; me.from_pydata([(a,c,.0045),(b_,c,.0045),(b_,d,.0045),(a,d,.0045)],[],[(0,1,2,3)]); u=me.uv_layers.new(); [setattr(u.data[i],'uv',q) for i,q in enumerate([(0,0),(1,0),(1,1),(0,1)])]; me.materials.append(pant); liga(bpy.data.objects.new('pant',me),tapa_sup)
bis=caja('bisagraM',-1.05,1.05,-.035,.035,ZB-.06,ZB+.004,negro,.02)
# ---------- mano, birome y manga
raiz,mano,eje,radio=rig.crear(); rig.birome(raiz,eje,radio)
piel=material('piel',(.6,.33,.21),.47,**{'Subsurface Weight':.18,'Subsurface Radius':(.12,.045,.02),'Subsurface Scale':.6,'Specular IOR Level':.4}); t=piel.node_tree; N=t.nodes; L=t.links; b=N['Principled BSDF']; tc=N.new('ShaderNodeTexCoord')
n1=N.new('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value=3.2; n1.inputs['Detail'].default_value=7; L.new(tc.outputs['Object'],n1.inputs[0]); r=N.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.3; r.color_ramp.elements[1].position=.72; r.color_ramp.elements[0].color=(.5,.235,.14,1); r.color_ramp.elements[1].color=(.68,.4,.265,1); L.new(n1.outputs['Fac'],r.inputs[0]); L.new(r.outputs[0],b.inputs['Base Color'])
vo=N.new('ShaderNodeTexVoronoi'); vo.inputs['Scale'].default_value=34; L.new(tc.outputs['Object'],vo.inputs[0]); bu=N.new('ShaderNodeBump'); bu.inputs['Strength'].default_value=.16; bu.inputs['Distance'].default_value=.012; L.new(vo.outputs['Distance'],bu.inputs['Height']); L.new(bu.outputs[0],b.inputs['Normal'])
mano.data.materials.clear(); mano.data.materials.append(piel)
ys=sorted((v.co.copy() for v in mano.data.vertices),key=lambda v:v.y); fin=sum(ys[:30],Vector())/30; med=[v for v in ys if fin.y+.55<v.y<fin.y+.75]; med=sum(med,Vector())/len(med); dr=(fin-med).normalized(); dr.z*=.4; dr.normalize()
def tubo(n,ini,largo,r0,r1,mat,pliegue):
    q=dr.to_track_quat('Z','Y'); vs=[];fs=[];A,B=64,70
    for j in range(B+1):
        f=j/B; rr=r0+(r1-r0)*f
        for i in range(A):
            g=2*math.pi*i/A; h=pliegue*(math.sin(f*34+2.2*math.sin(g+f*5))*.6+math.sin(f*61+3*math.cos(g*2))*.3)*(.35+f) if 0<j else 0
            vs.append(ini+q@Vector(((rr+h)*math.cos(g),(rr+h)*math.sin(g)*.86,f*largo)))
    fs=[(j*A+i,j*A+(i+1)%A,(j+1)*A+(i+1)%A,(j+1)*A+i) for j in range(B) for i in range(A)]
    me=bpy.data.meshes.new(n); me.from_pydata(vs,[],fs); o=bpy.data.objects.new(n,me); me.materials.append(mat); liga(o,raiz)
    for p in me.polygons: p.use_smooth=True
    so=o.modifiers.new('g','SOLIDIFY'); so.thickness=.03; return o
tela=material('tela',(.035,.055,.11),.9); t=tela.node_tree; N=t.nodes; L=t.links; tc=N.new('ShaderNodeTexCoord'); no=N.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=70; L.new(tc.outputs['Object'],no.inputs[0]); bu=N.new('ShaderNodeBump'); bu.inputs['Strength'].default_value=.4; bu.inputs['Distance'].default_value=.01; L.new(no.outputs['Fac'],bu.inputs['Height']); L.new(bu.outputs[0],N['Principled BSDF'].inputs['Normal'])
ini=fin-dr*.62; tubo('puno',ini,.34,.41,.42,tela,0); tubo('manga',ini+dr*.26,6,.43,.62,tela,.03)
# ---------- piso naranja, luz y cámara
bpy.ops.mesh.primitive_plane_add(size=200); piso=bpy.context.object; mp=material('piso',(.5,.5,.5),1); mp.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=0; piso.data.materials.append(mp)
sol=bpy.data.objects.new('sol',bpy.data.lights.new('sol','SUN')); sol.data.energy=2.6; sol.data.angle=math.radians(9); sol.data.color=(1,.95,.88); sol.rotation_euler=(Vector((-.62,.55,1))).to_track_quat('Z','Y').to_euler(); liga(sol)
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; t=w.node_tree; N=t.nodes; L=t.links; tc=N.new('ShaderNodeTexCoord'); g=N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Generated'],g.inputs[0]); r=N.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.0; r.color_ramp.elements[0].color=(.75,.3,.18,1); r.color_ramp.elements[1].position=.9; r.color_ramp.elements[1].color=(1,1,1,1); e=r.color_ramp.elements.new(.3); e.color=(.5,.48,.47,1); L.new(g.outputs[2],r.inputs[0]); L.new(r.outputs[0],N['Background'].inputs[0]); N['Background'].inputs[1].default_value=.75
cam=liga(bpy.data.objects.new('cam',bpy.data.cameras.new('cam'))); S.camera=cam; cam.data.lens=70
S.render.engine='BLENDER_EEVEE_NEXT'; S.view_settings.view_transform='Standard'; S.render.image_settings.file_format='PNG'
S.eevee.taa_render_samples=int(os.environ.get('M','24')); S.eevee.use_raytracing=False; S.eevee.shadow_ray_count=1; S.eevee.shadow_step_count=8; S.eevee.use_shadow_jitter_viewport=False
S.render.resolution_x=S.render.resolution_y=int(os.environ.get('R','960'))
NARANJA=[((c/255+.055)/1.055)**2.4 for c in (255,85,51)]
def ss(a,b,t): f=min(1,max(0,(t-a)/(b-a))); return f*f*f*(f*(6*f-15)+10)
OLA0=FIN+.55; DUR=OLA0+4.0
def estado(t):
    tinta_t[0].default_value=min(t,FIN+.1) if t<FIN else 99
    if t<=0: tinta_t[0].default_value=.001
    p=birome_en(t); s=ss(FIN+.05,FIN+1.15,t); base_=birome_en(0)
    giro=math.radians(27+4*(p.x-base_.x)/.8*0+3*math.sin(t*1.7)*(1-s)); raiz.location=(p.x*1.0,p.y,p.z)
    raiz.location+=Vector((3.6*s,-4.2*s,1.1*math.sin(math.pi*min(1,s*1.2))*.6+.2*s)); raiz.rotation_euler=(-.12*s,0,giro)
    bpy.data.objects['hojaInf'].data.shape_keys.key_blocks['plana'].value=1-ss(FIN+.25,FIN+.8,t)
    for o in [raiz]+list(raiz.children): o.hide_render=s>=.999
    w_=-.25+2.5*ss(OLA0,OLA0+2.0,t)*1.0
    for x in olas: x.default_value=w_
    tapa_sup.rotation_euler=(math.radians(72)*(ss(OLA0+.55,OLA0+2.5,t)+.02*math.sin(math.pi*ss(OLA0+2.3,OLA0+2.9,t))),0,0)
    for k in teclas: k.location.z=ZB-.03+.03*ss(-.02,.35,w_-(1+k.location.y/AL)-.05)
    brillo.default_value=ss(OLA0+1.0,OLA0+2.2,t)*1.0
    c=ss(OLA0+.1,OLA0+2.9,t); el=math.radians(56+(24-56)*c); az=math.radians(-9-9*c-1.5*ss(OLA0+2.6,DUR,t)); d=9.2+(8.35-9.2)*c-.25*ss(0,FIN,t)
    m=Vector((.16,-.3,.1)).lerp(Vector((.02,-.42,.74)),c); cam.location=m+d*Vector((math.sin(az)*math.cos(el),-math.cos(az)*math.cos(el),math.sin(el))); cam.rotation_euler=(m-cam.location).to_track_quat('-Z','Y').to_euler()
def render(t,f): estado(t); S.render.filepath=os.path.abspath(f); bpy.ops.render.render(write_still=True)
def calibra():
    fuera=[o for o in S.objects if o.type=='MESH' and o!=piso]; est=[o.hide_render for o in fuera]
    for o in fuera: o.hide_render=True
    r=S.render.resolution_x; S.render.resolution_x=S.render.resolution_y=64; estado(0)
    for o in fuera: o.hide_render=True
    S.render.image_settings.file_format='OPEN_EXR'; S.render.filepath=os.path.abspath('cal.exr'); bpy.ops.render.render(write_still=True); S.render.image_settings.file_format='PNG'
    i=bpy.data.images.load(os.path.abspath('cal.exr')); q=np.array(i.pixels[:]).reshape(-1,4)[:,:3].mean(0); bpy.data.images.remove(i)
    c=[.5*a/b*(1.004 if k==0 else 1) for k,(a,b) in enumerate(zip(NARANJA,q))]; mp.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(*c,1); print('piso',c,'FIN',round(FIN,2),'DUR',round(DUR,2))
    for o,e in zip(fuera,est): o.hide_render=e
    S.render.resolution_x=S.render.resolution_y=r
calibra()
if __name__=='__main__':
    import time
    if sys.argv[1]=='q':
        for i,t in enumerate(sys.argv[2:]): z=time.time(); render(float(t),f'q{i}.png'); print('t',t,round(time.time()-z,1))
    else:
        a,b=int(sys.argv[2]),int(sys.argv[3]); fps=30; os.makedirs('cuadros',exist_ok=True); z=time.time()
        for i in range(a,b):
            f=f'cuadros/{i:04d}.png'
            if not os.path.exists(f): render(i/fps,f)
        print('listo',a,b,round(time.time()-z))
