# Las imágenes del método: caja, lupa, etiqueta, pilas, persianas y frascos, con los materiales del local.
# python metodo.py <nombre> [ancho] [muestras]  ->  metodo-<nombre>.png con fondo transparente
import sys,os
Q=sys.argv[1]; W=sys.argv[2] if len(sys.argv)>2 else '500'; K=sys.argv[3] if len(sys.argv)>3 else '24'; sys.argv=['local.py','2',W,K]
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'local.py'),encoding='utf8').read().split('# ---------- vereda con baldosas')[0])
oro=mat('oro','#e2a32e',.32,.75); oro2=mat('oro2','#c98a1f',.35,.75); papel=mat('papel','#fffaf0',.8); renglon=mat('renglon','#9db4c8',.8); tinta=mat('tinta','#25408f',.6); alu=mat('alu','#d5d3ce',.3,1); rojo=mat('rojo','#ff5533',.42); osc=mat('osc','#17120e',.95); lona=mat('lona','#17563a',.5)
def moneda(p,r=.13,g=.032,rot=(0,0,0)):
    m=R.choice((oro,oro,oro2)); n=bpy.data.objects.new('m',None); C.objects.link(n); a=set(C.objects)
    cil(0,0,-g/2,g/2,r,m,40); aro((0,0,g/2),r*.86,r*.05,m,(0,0,0)); letra('$',(0,0,g/2+.001),r*1.15,oro2,.004,(0,0,0))
    for o in set(C.objects)-a: o.parent=n
    n.location=p; n.rotation_euler=rot
def pila(x,y,z,n,r=.13):
    for i in range(n): moneda((x+R.uniform(-.008,.008),y+R.uniform(-.008,.008),z+.017+i*.034),r,.032,(0,0,R.uniform(0,6)))
def corte(o,p,r,largo=1,eje='Y'):
    bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=largo,location=p,rotation=(math.pi/2,0,0) if eje=='Y' else (0,0,0),vertices=48); c=bpy.context.object; c.hide_render=True; c.hide_viewport=False; b=o.modifiers.new('b','BOOLEAN'); b.object=c; b.operation='DIFFERENCE'; b.solver='EXACT'
def libreta(x,y,g=0):
    n=bpy.data.objects.new('n',None); C.objects.link(n); a=set(C.objects)
    caja(-.62,.62,-.85,.85,0,.03,lona,.012); caja(-.58,.58,-.82,.82,.03,.1,papel,.006)
    for i in range(12): caja(-.52,.52,.55-i*.115,.556-i*.115,.1,.1015,renglon,0)
    for i,l in enumerate((.72,.5,.85,.6,.78,.42,.66)):
        px=-.5; 
        while px<-.5+l*.72: w=R.uniform(.05,.13); caja(px,px+w,.565-i*.115+R.uniform(-.004,.004),.59-i*.115+R.uniform(0,.02),.1015,.103,tinta,0); px+=w+.03
        caja(.33,.33+R.uniform(.1,.17),.567-i*.115,.6-i*.115,.1015,.103,rojo if i==3 else tinta,0)
    for i in range(13): aro((-.5+i*.083,.83,.06),.06,.009,metal,(0,math.pi/2,0))
    for o in set(C.objects)-a: o.parent=n
    n.location=(x,y,0); n.rotation_euler=(0,0,g)
if Q=='caja':   # la caja del negocio con un agujero: se van las monedas
    f=caja(-1.35,1.35,-.75,-.67,.0,.62,madera,.012); corte(f,(.62,-.7,.2),.17)
    fo=caja(-1.35,1.35,.67,.75,0,.62,madera,.012); caja(-1.35,-1.27,-.68,.68,0,.62,madera); caja(1.27,1.35,-.68,.68,0,.62,madera); caja(-1.3,1.3,-.7,.7,0,.04,madera,0)
    for x in(-.62,0,.66): caja(x-.02,x+.02,-.66,.66,.04,.5,madera,.004)
    caja(-1.27,1.27,-.04,.0,.04,.5,madera,.004)
    caja(-.98,-.12,-.775,-.75,.16,.46,blanco,.01); letra('CAJA',(-.55,-.778,.31),.24,negro,.004)
    caja(.36,.88,-.66,-.1,.05,.055,osc,0)
    bi=[mat('b%d'%i,c,.8) for i,c in enumerate(('#7f9f86','#b98a9b','#8aa3bd'))]
    for i,x in enumerate((-.95,-.31,.33)):
        for k in range(9): caja(x-.25,x+.25,.08,.6,.3+k*.012,.31+k*.012,bi[i],0,(0,0,R.uniform(-.05,.05)))
        caja(x-.05,x+.05,.07,.61,.412,.416,papel,0)
    for x0,x1,n in((-1.22,-.68,46),(-.56,-.06,40),(.05,.6,16),(.72,1.2,30)):
        for i in range(n): moneda((R.uniform(x0+.12,x1-.12),R.uniform(-.52,-.16),.1+.26*i/n+R.uniform(0,.03)),.12,.03,(R.uniform(-.35,.35),R.uniform(-.35,.35),R.uniform(0,6)))
    for x,y,z,rx,ry in((.62,-.78,.16,1.2,.2),(.58,-.98,.13,1.25,.5),(.70,-1.2,.125,1.45,-.3)): moneda((x,y,z),.12,.03,(rx,ry,0))
    for x,y in((.42,-1.05),(.55,-1.42),(.83,-1.33),(.72,-1.68),(1.02,-1.62),(.98,-1.98),(1.28,-1.9),(1.42,-2.25),(1.7,-2.12)): moneda((x,y,.017),.12,.032,(0,0,R.uniform(0,6)))
    moneda((1.95,-2.45,.12),.12,.032,(math.pi/2,0,.7)); mira,az,el,d=(.22,-.7,.12),-22,30,9.6; res=.72
elif Q=='lupa':
    libreta(-.05,0,.12); aro((.16,.1,.42),.44,.05,rojo,(.12,-.1,0)); bpy.ops.mesh.primitive_uv_sphere_add(radius=1,location=(.16,.1,.42),segments=48,ring_count=24); o=bpy.context.object; o.scale=(.42,.42,.05); o.rotation_euler=(.12,-.1,0); [setattr(q,'use_smooth',True) for q in o.data.polygons]
    vi=mat('lente','#ffffff',.0); vi.node_tree.nodes['Principled BSDF'].inputs['Transmission Weight'].default_value=1; vi.node_tree.nodes['Principled BSDF'].inputs['IOR'].default_value=1.5; o.data.materials.append(vi); o.visible_shadow=False
    a=Vector((.16,.1,.42)); u=Vector((.72,-.72,-.17)).normalized(); tubo(a+u*.47,a+u*.62,.035,metal); tubo(a+u*.6,a+u*1.28,.066,negro,24); bola(a+u*1.28,.066,negro,3); mira,az,el,d=(.12,-.1,.1),-14,46,7.4; res=.86
elif Q=='etiqueta':
    def et(x,y,z,w,h,t,m,rz,ml):
        n=bpy.data.objects.new('n',None); C.objects.link(n); a=set(C.objects); o=caja(-w/2,w/2,-.02,.02,-h/2,h/2,m,.018); corte(o,(-w/2+.17,0,0),.06)
        aro((-w/2+.17,-.022,0),.075,.013,metal); letra(t,(.12,-.024,0),h*.62,ml,.01)
        for o in set(C.objects)-a: o.parent=n
        n.location=(x,y,z); n.rotation_euler=(-.16,rz,0)
    et(-.08,.42,1.42,1.5,.62,'$',mat('v','#17563a',.5),.06,blanco); et(.12,.18,.98,1.9,.78,'$$',mat('am','#f0b33c',.5),-.05,negro); et(-.02,-.1,.44,2.4,.94,'$$$',rojo,.03,blanco)
    mira,az,el,d=(0,0,.86),-18,13,8.8; res=.86
elif Q=='pilas':
    caja(-1.35,1.35,-.5,.5,-.06,0,madera,.02)
    for x,n in((.85,5),(.12,13)): pila(x,0,0,n,.27)
    pila(-.72,0,0,34,.27); tubo((-.72,0,1.15),(-.72,0,1.95),.018,metal); bm=bmesh.new(); N1=14; vs=[[bm.verts.new((-.72+.62*i/N1,.05*math.sin(i*.75),1.92-k*.42)) for i in range(N1+1)] for k in(0,1)]
    for i in range(N1): bm.faces.new((vs[0][i],vs[0][i+1],vs[1][i+1],vs[1][i]))
    me=bpy.data.meshes.new('b'); bm.to_mesh(me); bm.free(); o=obj('b',me,rojo); o.modifiers.new('s','SOLIDIFY').thickness=.012; letra('1',(-.4,-.07,1.71),.34,blanco,.006); mira,az,el,d=(0,0,.84),-20,16,8.9; res=.86
elif Q=='persianas':
    caja(-2.1,2.1,-1.0,1.0,-.1,0,vereda,.02); caja(-2.1,2.1,-1.12,-1.0,-.1,.012,cordon,.02)
    for i,x in enumerate((-1.3,0,1.3)):
        ab=i==1; caja(x-.62,x-.5,-.3,.9,0,1.7,pared); caja(x+.5,x+.62,-.3,.9,0,1.7,pared); caja(x-.505,x+.505,-.297,.89,1.38,1.698,pared); caja(x-.505,x+.505,.8,.89,0,1.39,fondo); caja(x-.68,x+.68,-.36,.94,1.7,1.78,verde); caja(x-.5,x+.5,-.4,-.28,1.3,1.42,verde)
        z0=1.18 if ab else .02; bm=bmesh.new(); vs=[]
        for k in range(int((1.32-z0)/.008)+1): z=z0+k*.008; y=-.3+.012*math.sin(z*2*math.pi/.07); vs.append((bm.verts.new((x-.5,y,z)),bm.verts.new((x+.5,y,z))))
        for a,b in zip(vs,vs[1:]): bm.faces.new((a[0],a[1],b[1],b[0]))
        me=bpy.data.meshes.new('p'); bm.to_mesh(me); bm.free(); obj('p',me,chapa); caja(x-.5,x+.5,-.33,-.27,z0-.03,z0+.01,hierro)
        if ab:
            caja(x-.42,x+.42,.0,.3,0,.5,madera); caja(x-.45,x+.45,-.03,.33,.5,.54,blanco); luz((x,.1,1.15),26,'#ffcf94',.15)
            for z in(.72,1.0):
                caja(x-.48,x+.48,.6,.8,z-.02,z,madera,0); q=x-.44
                while q<x+.34: w=R.choice((.08,.1,.13)); caja(q,q+w,.62,.76,z,z+R.uniform(.12,.2),R.choice(colores),.004); q+=w+.015
            nT=7; w=1.16/nT
            for k in range(nT):
                bm=bmesh.new(); a,b=x-.58+k*w,x-.58+(k+1)*w; q=[bm.verts.new(p) for p in((a,-.36,1.5),(b,-.36,1.5),(b,-.86,1.26),(a,-.86,1.26))]; bm.faces.new(q); c=(a+b)/2; e=[bm.verts.new((c+w/2*math.cos(t),-.86,1.19-.05*math.sin(t))) for t in [math.pi*j/8 for j in range(9)]]; bm.faces.new([q[3],q[2]]+e); me=bpy.data.meshes.new('t'); bm.to_mesh(me); bm.free(); o=obj('t',me,naranja if k%2==0 else blanco); o.modifiers.new('s','SOLIDIFY').thickness=.01
    mira,az,el,d=(0,-.1,.76),-20,18,12.9; res=.86
elif Q=='frascos':
    caja(-1.35,1.35,-.55,.55,-.06,0,madera,.02)
    for x,n,t in((-.66,6,'ANTES'),(.66,20,'DESPUÉS')):
        cil(x,0,0,.03,.5,vid,48); aro((x,0,.03),.49,.018,vid,(0,0,0)); aro((x,0,1.42),.49,.028,alu,(0,0,0))
        me=bpy.data.meshes.new('f'); bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=False,segments=64,radius1=.5,radius2=.5,depth=1.4); bm.to_mesh(me); bm.free(); [setattr(q,'use_smooth',True) for q in me.polygons]; o=obj('f',me,vid); o.location=(x,0,.72)
        for i in range(n): # capas de siete monedas, casi acostadas
            for k in range(7): a=k*math.pi/3+i*.52; q=0 if k==6 else .3; moneda((x+q*math.cos(a),q*math.sin(a),.05+i*.036+R.uniform(0,.012)),.145,.032,(R.uniform(-.13,.13),R.uniform(-.13,.13),a))
        for k in range(4): a=k*1.7; moneda((x+.2*math.cos(a),.2*math.sin(a),.09+n*.036),.145,.032,(R.uniform(-.5,.5),R.uniform(-.5,.5),a))
        w=.42; bm=bmesh.new(); ang=[-math.pi/2-w/.51+2*w/.51*k/16 for k in range(17)]; v=[[bm.verts.new((x+.51*math.cos(a),.51*math.sin(a),z)) for a in ang] for z in(.5,.82)]
        for k in range(16): bm.faces.new((v[0][k],v[0][k+1],v[1][k+1],v[1][k]))
        me=bpy.data.meshes.new('e'); bm.to_mesh(me); bm.free(); obj('e',me,papel); l=letra(t,(x,-.53,.66),.125,negro,.001)
    mira,az,el,d=(0,0,.68),-12,16,8.6; res=.86
sol=bpy.data.lights.new('sol','SUN'); sol.energy=3.1; sol.color=lin('#fff0da'); sol.angle=math.radians(5); o=bpy.data.objects.new('sol',sol); C.objects.link(o); o.rotation_euler=Vector((-.6,-.75,1.15)).to_track_quat('Z','Y').to_euler()
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(*lin('#e9e6e0'),1); w.node_tree.nodes['Background'].inputs[1].default_value=.8
bajo={'caja':0,'lupa':0,'etiqueta':-.04,'pilas':-.06,'persianas':-.1,'frascos':-.06}[Q]
bpy.ops.mesh.primitive_plane_add(size=60,location=(0,0,bajo)); bpy.context.object.is_shadow_catcher=True
cam=bpy.data.cameras.new('cam'); co=bpy.data.objects.new('cam',cam); C.objects.link(co); S.camera=co; cam.lens=90; az,el=math.radians(az),math.radians(el); m=Vector(mira); co.location=m+d*Vector((math.sin(az)*math.cos(el),-math.cos(az)*math.cos(el),math.sin(el))); co.rotation_euler=(m-co.location).to_track_quat('-Z','Y').to_euler()
S.render.engine='CYCLES'; S.cycles.device='CPU'; S.cycles.samples=M; S.cycles.use_denoising=True; S.cycles.use_adaptive_sampling=True; S.cycles.adaptive_threshold=.03; S.cycles.max_bounces=8; S.cycles.transparent_max_bounces=16; S.cycles.sample_clamp_indirect=4; S.render.threads_mode='FIXED'; S.render.threads=int(os.environ.get('HILOS','3'))
S.render.film_transparent=True; S.view_settings.view_transform='Standard'; S.view_settings.look='None'; S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGBA'; S.render.resolution_x=ANCHO; S.render.resolution_y=int(ANCHO*res); S.render.filepath=os.path.abspath(f'metodo-{Q}.png'); z=time.time(); bpy.ops.render.render(write_still=True); print('listo',Q,round(time.time()-z))
