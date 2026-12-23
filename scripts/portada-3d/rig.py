# Mano con esqueleto y agarre de birome. Unidades: 1 = 10 cm. crear() devuelve un Empty: su origen es la punta de la birome, Z arriba, la hoja es el plano XY.
import bpy,os,math,numpy as np
from mathutils import Vector,Matrix
from mathutils.bvhtree import BVHTree
from scipy.optimize import minimize
K=10
def px(a,b): return (.0193+(a-300)*.000517,-.0635-(b-300)*.000517)
J={'wrist':[px(270,190)],'forearm':[px(270,40)],
 'index':[px(325,372),px(349,450),px(363,500),px(371,538)],'middle':[px(285,370),px(293,470),px(299,522),px(303,567)],
 'ring':[px(244,372),px(240,455),px(242,505),px(243,545)],'pinky':[px(207,365),px(183,430),px(172,465),px(166,494)],
 'thumb':[px(318,222),px(376,286),px(408,335),px(442,388)]}
def rot(eje,a): return np.array(Matrix.Rotation(a,3,Vector(eje)))
def crear():
    f=os.path.abspath('humanos/human_base_meshes_bundle.blend')
    with bpy.data.libraries.load(f) as (a,b): b.objects=[o for o in a.objects if o.startswith('Hand') and 'Real' in o]
    o=b.objects[0]; o.name='Mano'; bpy.context.scene.collection.objects.link(o); o.location=(0,0,0)
    try: o.asset_clear()
    except: pass
    bpy.context.view_layer.objects.active=o; o.select_set(True); bpy.ops.object.modifier_apply(modifier=o.modifiers[0].name)
    me=o.data; tree=BVHTree.FromPolygons([v.co.copy() for v in me.vertices],[p.vertices[:] for p in me.polygons])
    def medio(x,z):
        h1=tree.ray_cast(Vector((x,-1,z)),Vector((0,1,0)))[0]; h2=tree.ray_cast(Vector((x,1,z)),Vector((0,-1,0)))[0]
        if h1 is None:
            q=tree.find_nearest(Vector((x,0,z)))[0]; return (q.x,q.y,z)
        return (x,(h1.y+h2.y)/2,z)
    P={k:[np.array(medio(*p)) for p in v] for k,v in J.items()}
    # Pose: cada hueso es una transformación rígida (R,t) sobre la posición original
    def dedo(n,abd,fl):
        p=P[n]; d=p[1]-p[0]; d/=np.linalg.norm(d); eje=np.cross(d,[0,1,0]); eje/=np.linalg.norm(eje)
        R=rot((0,1,0),abd); T=[]; pos=p[0].copy()
        for i in range(3):
            R=R@rot(eje,fl[i]); t=pos-R@p[i]; T.append((R,t)); pos=R@p[i+1]+t
        return T
    def pulgar(v):
        p=P['thumb']; d=p[1]-p[0]; d/=np.linalg.norm(d)
        # abre hacia la palma, cruza hacia los dedos, rota sobre sí mismo y flexiona
        R=rot(np.cross(d,[0,1,0])/np.linalg.norm(np.cross(d,[0,1,0])),v[0])@rot((0,1,0),v[1])@rot(d,v[2]); T=[]; pos=p[0].copy()
        fl=np.cross(d,[0,1,0]); fl=np.cross(fl,d); fl/=np.linalg.norm(fl)
        for i,a in enumerate((0,v[3],v[4])):
            R=R@rot(fl,a); t=pos-R@p[i]; T.append((R,t)); pos=R@p[i+1]+t
        return T
    ap=lambda T,q:T[0]@q+T[1]
    r=math.radians
    ind=dedo('index',r(-3),[r(48),r(42),r(14)])
    pi=P['index']; yema=ap(ind[2],pi[2]*.35+pi[3]*.65+np.array([0,.0075,0])); radio=.0042
    apoyo=P['index'][0]+np.array([.0205,.0035,-.012])
    n_ind=ind[2][0]@np.array([0,1,0]); G=yema+n_ind*radio
    u=(G-apoyo); u/=np.linalg.norm(u); punta=G+u*.031
    def linea(q): # distancia al eje de la birome y dirección hacia afuera
        s=(q-punta)@-u; c=punta-u*s; v=q-c; return np.linalg.norm(v),v/ (np.linalg.norm(v)+1e-9),s
    fi=-n_ind-((-n_ind)@u)*u; fi/=np.linalg.norm(fi); lado=np.cross(u,fi) # marco alrededor de la birome
    if lado@np.array([1,0,0])<0: lado=-lado
    pt=P['thumb']
    d_=pt[3]-pt[2]; d_/=np.linalg.norm(d_)
    def costo_p(v):
        T=pulgar(v); yem=pt[2]*.3+pt[3]*.7; n=T[2][0]@(np.cross(np.cross(d_,[0,1,0]),d_)*0+np.array([0,1,0])-d_*(d_[1])); c=ap(T[2],yem)
        n/=np.linalg.norm(n); obj=G+u*-.006+(lado*.86-fi*.5)*(radio+.0085)
        sep=max(0,.0135-np.linalg.norm(ap(T[2],pt[3])-ap(ind[2],pi[3])))
        return 1e5*np.sum((c-obj)**2)+6*np.sum((n+(lado*.86-fi*.5))**2)+.35*np.sum(np.array(v)**2*[.6,.6,.8,1,1])+3e5*sep**2+20*max(0,-v[3])**2+20*max(0,-v[4])**2
    mejor=min((minimize(costo_p,x0,method='Nelder-Mead',options=dict(maxiter=3000,xatol=1e-4,fatol=1e-5)) for x0 in ([.5,.3,.5,.3,.3],[.8,-.3,-.5,.3,.3],[.3,.5,0,.5,.3],[.9,.2,.9,.2,.5])),key=lambda q:q.fun)
    pul=pulgar(mejor.x)
    pm=P['middle']
    def costo_m(v):
        T=dedo('middle',v[0],[v[1],v[2],v[2]*.55]); c=ap(T[2],pm[2]*.45+pm[3]*.55); obj=G+u*.004+(-lado*.55-fi*.84)*(radio+.0078)
        return 1e5*np.sum((c-obj)**2)+2*v[0]**2+.2*(v[1]-r(50))**2
    mm=minimize(costo_m,[0,r(50),r(60)],method='Nelder-Mead',options=dict(maxiter=2000)).x
    med=dedo('middle',mm[0],[mm[1],mm[2],mm[2]*.55])
    ani=dedo('ring',r(2),[mm[1]+r(6),mm[2]+r(12),r(38)]); men=dedo('pinky',r(9),[mm[1]+r(4),mm[2]+r(12),r(36)])
    print('pulgar',np.degrees(mejor.x).round(),round(mejor.fun,2),'medio',np.degrees(mm).round())
    # La hoja: pasa por la punta, el costado del meñique y el talón de la mano
    a=ap(men[1],P['pinky'][1]*.5+P['pinky'][2]*.5); w=P['wrist'][0]+np.array([-.022,.006,-.03])
    n=np.cross(a-punta,w-punta); n/=np.linalg.norm(n)
    if n@(P['index'][0]-punta)<0: n=-n
    for _ in range(12):
        a2=a-n*.0085; w2=w-n*.012; n=np.cross(a2-punta,w2-punta); n/=np.linalg.norm(n)
        if n@(P['index'][0]-punta)<0: n=-n
    ante=P['forearm'][0]-P['wrist'][0]; y=-(ante-(ante@n)*n); y/=np.linalg.norm(y); x=np.cross(y,n)
    B=np.array([x,y,n]) # mano -> hoja: el antebrazo va hacia -Y
    print('birome inclinada',round(math.degrees(math.asin(-u@n)),1))
    # Esqueleto sin padres: cada hueso se ubica directo
    ad=bpy.data.armatures.new('Esq'); arm=bpy.data.objects.new('Esq',ad); bpy.context.scene.collection.objects.link(arm)
    bpy.context.view_layer.objects.active=arm; bpy.ops.object.mode_set(mode='EDIT')
    def hueso(n,a,b): e=ad.edit_bones.new(n); e.head=Vector(a); e.tail=Vector(b)
    hueso('brazo',P['forearm'][0],P['wrist'][0]+np.array([0,0,.005])); 
    for k in('index','middle','ring','pinky'): hueso('p_'+k,P['wrist'][0]*.85+P[k][0]*.15,P[k][0])
    huesos={}
    for k,T in(('index',ind),('middle',med),('ring',ani),('pinky',men),('thumb',pul)):
        for i in range(3): hueso(f'{k}{i}',P[k][i],P[k][i+1]); huesos[f'{k}{i}']=T[i]
    bpy.ops.object.mode_set(mode='OBJECT')
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); arm.select_set(True); bpy.context.view_layer.objects.active=arm; bpy.ops.object.parent_set(type='ARMATURE_AUTO')
    sin=[v.index for v in me.vertices if not v.groups]; print('sin peso',len(sin))
    for n_,(R,t) in huesos.items():
        M=Matrix([list(R[i])+[t[i]] for i in range(3)]+[[0,0,0,1]]); pb=arm.pose.bones[n_]; pb.matrix=M@ad.bones[n_].matrix_local
    bpy.context.view_layer.update()
    m=o.modifiers[0]; m.use_deform_preserve_volume=True
    cs=o.modifiers.new('suave','CORRECTIVE_SMOOTH'); cs.iterations=6; cs.factor=.5; cs.smooth_type='LENGTH_WEIGHTED'; cs.use_only_smooth=False
    bpy.context.view_layer.objects.active=o
    bpy.ops.object.modifier_apply(modifier=m.name); bpy.ops.object.modifier_apply(modifier='suave')
    raiz=bpy.data.objects.new('ManoRaiz',None); bpy.context.scene.collection.objects.link(raiz)
    o.parent=None; M=Matrix([list(B[i]*K)+[-(B[i]@punta)*K] for i in range(3)]+[[0,0,0,1]])
    me.transform(M); o.matrix_world=Matrix(); o.parent=raiz; bpy.data.objects.remove(arm)
    ss=o.modifiers.new('sub','SUBSURF'); ss.levels=ss.render_levels=1
    for p in me.polygons: p.use_smooth=True
    eje=Vector(B@-u) # de la punta hacia arriba
    return raiz,o,eje,radio*K
def cilindro(nombre,perfil,seg=32):
    vs=[];fs=[]
    for z,r_ in perfil: vs+=[(r_*math.cos(2*math.pi*i/seg),r_*math.sin(2*math.pi*i/seg),z) for i in range(seg)]
    for j in range(len(perfil)-1): fs+=[(j*seg+i,j*seg+(i+1)%seg,(j+1)*seg+(i+1)%seg,(j+1)*seg+i) for i in range(seg)]
    me=bpy.data.meshes.new(nombre); me.from_pydata(vs,[],fs); ob=bpy.data.objects.new(nombre,me); bpy.context.scene.collection.objects.link(ob)
    for p in me.polygons: p.use_smooth=True
    return ob
def material(nombre,color,rug=.5,met=0,**kw):
    m=bpy.data.materials.new(nombre); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*color,1); b.inputs['Roughness'].default_value=rug; b.inputs['Metallic'].default_value=met
    for k,v in kw.items(): b.inputs[k].default_value=v
    return m
def birome(raiz,eje,r):
    q=eje.to_track_quat('Z','Y'); partes=[]
    for n,per,mat in [('punta',[(0,.004),(.02,.012),(.1,.022),(.11,.028)],material('laton',(.75,.55,.25),.25,1)),
      ('cono',[(.1,.026),(.13,.03),(.33,r*.93),(.36,r)],material('azul',(.01,.03,.22),.25)),
      ('cuerpo',[(.355,r*.96),(.37,r),(1.5,r),(1.51,r*.9)],material('cristal',(.95,.62,.08),.18,**{'Coat Weight':.5})),
      ('tapa',[(1.45,r*1.08),(1.5,r*1.1),(1.62,r*1.05),(1.66,r*.7),(1.665,.001)],material('azul2',(.01,.03,.22),.25))]:
        ob=cilindro(n,per); ob.data.materials.append(mat); ob.rotation_mode='QUATERNION'; ob.rotation_quaternion=q; ob.parent=raiz; partes.append(ob)
    return partes
