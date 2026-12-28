# Tres animaciones: la página que se arma a medida, el sistema que se arma a medida y los dos juntos, con un pedido que pasa solo.
# python armados.py <web|sistema|juntos> <q segundos... | r desde hasta>   ->  armado-<nombre>/0000.png con el fondo del color de su sección
# Variables: ANCHO (píxeles), M (muestras), HILOS. Después: ver LEEME.md.
import sys,os
Q,MODO,*RESTO=sys.argv[1:]; AN=os.environ.get('ANCHO','800'); sys.argv=['local.py','2',AN,os.environ.get('M','12')]
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'local.py'),encoding='utf8').read().split('# ---------- vereda con baldosas')[0])
FPS=24; DUR={'web':5.4,'sistema':5.8,'juntos':7.6}[Q]
crema=mat('crema','#fbf4e4',.55); pino=mat('pino','#1a5f41',.5); pino2=mat('pino2','#12432d',.6); barra=mat('barra','#221b16',.5); rojo=mat('rojo','#ff5533',.42); amar=mat('amar','#f5b91f',.4); oro=mat('oro','#f0b02e',.3,.15); oro2=mat('oro2','#c4801a',.35,.15); papel=mat('papel','#fffdf6',.8); tomate=mat('tomate','#d2351f',.3); cielo=mat('cielo','#bcd3dc',.6); arena=mat('arena','#f2d9ae',.7)
luzv=mat('luzv','#7be08a',.4,emi=1.2)
def grupo(f,padre=None):
    n=bpy.data.objects.new('g',None); C.objects.link(n); a=set(C.objects); f()
    for o in set(C.objects)-a:
        if o.parent is None: o.parent=n
    n.parent=padre; return n
def tapar(n,si): # el vacío no esconde a sus hijos: hay que esconderlos de a uno
    for o in n.children: o.hide_render=si
def placa(x0,x1,z0,z1,y0,y1,r,m): # plancha parada, con las puntas redondas
    bm=bmesh.new(); v=[]
    for cx,cz,a in((x1-r,z1-r,0),(x0+r,z1-r,1),(x0+r,z0+r,2),(x1-r,z0+r,3)):
        for k in range(9): t=(a+k/8)*math.pi/2; v.append(bm.verts.new((cx+r*math.cos(t),y0,cz+r*math.sin(t))))
    f=bm.faces.new(v); e=bmesh.ops.extrude_face_region(bm,geom=[f])['geom']; bmesh.ops.translate(bm,verts=[q for q in e if isinstance(q,bmesh.types.BMVert)],vec=(0,y1-y0,0)); bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:])
    me=bpy.data.meshes.new('placa'); bm.to_mesh(me); bm.free(); o=obj('placa',me,m); b=o.modifiers.new('b','BEVEL'); b.width=min(.014,(y1-y0)*.3); b.segments=2; b.limit_method='ANGLE'; return o
def moneda(p):
    def f(): cil(0,0,-.018,.018,.17,oro,36); cil(0,0,-.024,.024,.155,oro2,36); aro((0,0,.024),.146,.009,oro2,(0,0,0))
    n=grupo(f); n.location=p; return n
A=1.0; F=-.07 # media plancha y su cara de adelante
class Pieza:
    def __init__(s,n,casa,piso,giro=0,cuando=0): s.n,s.casa,s.piso,s.giro,s.cuando=n,Vector(casa),Vector(piso),giro,cuando; s.gl=0
def plancha(m,x): # la base, con su pie
    n=bpy.data.objects.new('plancha',None); C.objects.link(n)
    grupo(lambda:(placa(-A,A,.06,2.7,-.07,.07,.1,m),caja(-.8,.8,-.26,.3,0,.07,m,.02)),n); n.location.x=x; return n
def toldito(lado=1):
    n=9; w=2*A/n
    for i in range(n):
        m=(pino if (i%2==0)==(lado==1) else crema); a,b=-A+i*w,-A+(i+1)*w; bm=bmesh.new(); q=[bm.verts.new(p) for p in((a,0,0),(b,0,0),(b,-.42,-.2),(a,-.42,-.2))]; bm.faces.new(q)
        c=(a+b)/2; e=[bm.verts.new((c+w/2*math.cos(t),-.42,-.27-.055*math.sin(t))) for t in [math.pi*j/10 for j in range(11)]]; bm.faces.new([q[3],q[2]]+e); me=bpy.data.meshes.new('t'); bm.to_mesh(me); bm.free(); obj('t',me,m).modifiers.new('s','SOLIDIFY').thickness=.014
def tarjeta(k):
    def f():
        placa(-.275,.275,-.41,.41,-.05,0,.05,papel); placa(-.235,.235,-.1,.37,-.062,-.045,.035,(cielo,arena,cielo)[k])
        if k==0: [bola((x,-.15,z),r,tomate,4) for x,z,r in((-.09,.03,.105),(.1,.02,.095),(.0,.17,.1))]; [tubo((x,-.16,z),(x+.015,-.17,z+.045),.012,hoja,8) for x,z in((-.09,.12),(.1,.1),(0,.26))]
        if k==1: cil(0,-.16,-.08,.14,.085,pino,32); cil(0,-.16,.14,.22,.045,pino,32); cil(0,-.16,.22,.3,.032,pino,24); cil(0,-.16,.28,.325,.037,rojo,24); cil(0,-.16,-.03,.09,.0865,crema,32)
        if k==2: caja(-.13,.13,-.24,-.08,-.08,.17,rojo,.012); caja(-.135,.135,-.245,-.075,.1,.18,amar,.012); letra('$',(0,-.245,.0),.15,crema,.004)
        caja(-.2,.08,-.058,-.045,-.2,-.165,barra,0); letra('$',(-.17,-.055,-.3),.13,rojo,.004); caja(-.09,.2,-.058,-.045,-.325,-.275,rojo,0)
    return grupo(f)
def armar_web(b):
    P=[]
    P.append(Pieza(grupo(lambda:(placa(-A+.005,A-.005,-.12,.12,-.03,0,.09,barra),[bola((-.84+i*.11,-.035,0),.032,m,3) for i,m in enumerate((rojo,amar,luzv))],placa(-.42,.86,-.07,.07,-.045,-.02,.069,papel),letra('tunegocio.com.ar',(.22,-.047,-.004),.105,barra,.002)),b),(0,F,2.575),(-.75,-1.02,.03),.1,1.25))
    P.append(Pieza(grupo(toldito,b),(0,F-.0,2.45),(.15,-1.75,.2),-.05,1.55))
    P.append(Pieza(grupo(lambda:letra('TU NEGOCIO',(0,-.02,0),.33,barra,.03),b),(0,F,1.83),(-.1,-2.5,.03),.04,1.9))
    for k,(x,pi,g) in enumerate(((-.6,(-1.62,-1.75,.02),.3),(0,(1.62,-2.2,.02),-.2),(.6,(1.75,-1.0,.02),-.35))): c=tarjeta(k); c.parent=b; P.append(Pieza(c,(x,F,1.13),pi,g,2.2+k*.26))
    bo=grupo(lambda:(placa(-.86,.86,-.17,.17,-.09,0,.08,rojo),letra('HACÉ TU PEDIDO',(0,-.095,0),.165,crema,.008)),b); P.append(Pieza(bo,(0,F,.42),(-.1,-3.05,.02),-.05,3.0)); return P,bo
def armar_sistema(b):
    P=[]; X={}
    P.append(Pieza(grupo(lambda:(placa(-A+.005,A-.005,-.12,.12,-.03,0,.09,barra),bola((-.84,-.035,0),.04,luzv,3),letra('HOY',(-.62,-.032,-.004),.12,crema,.002),[caja(.5+i*.13,.58+i*.13,-.036,-.02,-.035,.035,(amar,rojo,crema)[i],.004) for i in range(3)]),b),(0,F,2.575),(-.75,-1.02,.03),.1,1.25))
    P.append(Pieza(grupo(lambda:letra('TU SISTEMA',(0,-.02,0),.33,crema,.03),b),(0,F,1.83),(.3,-2.6,.03),.06,1.6))
    ba=[]
    def ventas():
        placa(-.42,.42,-.36,.36,-.05,0,.05,papel); letra('VENTAS',(-.36,-.055,.26),.12,barra,.003,centro='LEFT'); caja(-.36,.36,-.17,-.05,-.31,-.285,barra,.004)
        for i in range(5):
            q=grupo(lambda:caja(-.05,.05,-.15,-.06,0,.4,rojo if i==4 else pino,.01)); q.location=(-.28+i*.14,0,-.285); ba.append(q)
    P.append(Pieza(grupo(ventas,b),(-.455,F,1.235),(-1.5,-1.8,.02),.25,1.95)); X['barras']=ba
    P.append(Pieza(grupo(lambda:(placa(-.42,.42,-.36,.36,-.05,0,.05,papel),letra('CAJA',(-.36,-.055,.26),.12,barra,.003,centro='LEFT'),caja(-.36,.36,-.42,-.04,-.33,-.285,madera,.008)),b),(.455,F,1.235),(1.6,-1.0,.02),-.3,2.25))
    X['monedas']=[moneda((x,F-.24,.975+.05*k)) for x,n in((.26,5),(.64,5)) for k in range(n)]; [setattr(m,'parent',b) for m in X['monedas']]
    P.append(Pieza(grupo(lambda:(caja(-.88,.88,-.36,0,-.03,.02,madera,.008),caja(-.88,.88,-.03,0,-.0,.3,madera,.006),caja(-.88,-.84,-.36,0,-.03,.3,madera,.006),caja(.84,.88,-.36,0,-.03,.3,madera,.006)),b),(0,F,.51),(.55,-1.75,.03),-.1,2.55))
    cj=[]; x=-.8; RR=random.Random(7)
    while x<.7:
        w=RR.choice((.13,.16,.2)); h=RR.uniform(.17,.27); m=RR.choice((rojo,amar,crema,cielo,pino2,arena)); o=grupo(lambda:(caja(0,w,-.13,.09,0,h,m,.01),caja(w*.2,w*.8,-.136,-.128,h*.3,h*.62,papel,0)),b); o.location=(x,F-.18,.535); cj.append(o); x+=w+.02
    X['cajas']=cj
    P.append(Pieza(grupo(lambda:(placa(-.88,.88,-.12,.12,-.05,0,.05,pino2),letra('PEDIDOS',(-.8,-.055,-.005),.12,crema,.003,centro='LEFT'),[placa(.02+i*.29,.25+i*.29,-.075,.075,-.056,-.045,.03,pino) for i in range(3)]),b),(0,F,.29),(.1,-3.0,.02),.05,2.85))
    return P,X
def suave(a,b,t): t=min(1,max(0,(t-a)/(b-a))); return t*t*(3-2*t)
def rebote(a,b,t): # llega, se pasa apenas y vuelve
    t=min(1,max(0,(t-a)/(b-a))); return 1+2.2*(t-1)**3+1.2*(t-1)**2
def poner(P,t): # del piso a su lugar: salta, se para y encastra
    for p in P:
        if t is None: p.n.location=p.casa; p.n.rotation_euler=(0,0,0); continue
        k=rebote(p.cuando,p.cuando+.62,t); s=suave(p.cuando,p.cuando+.5,t); q=p.piso.lerp(p.casa,s); av=math.sin(math.pi*min(1,max(0,(t-p.cuando)/.62)))
        p.n.location=(q.x,p.piso.y+(p.casa.y-p.piso.y)*k-.25*av,q.z+.45*av); p.n.rotation_euler=(-math.pi/2*(1-k),0,p.giro*(1-s))
# ---------- la cinta métrica
def cinta():
    hoja_=grupo(lambda:caja(0,1,-.004,.004,-.07,.07,amar,0)); ma=[]
    for i in range(1,20): x=i*.1; l=.09 if i%5==0 else .05; ma.append((x,caja(x-.004,x+.004,-.0075,-.003,.07-l,.07,barra,0)))
    for i in (5,10,15): ma.append((i*.1+.05,letra(str(i*10),(i*.1+.055,-.0045,-.03),.065,barra,.001)))
    g=caja(-.02,.0,-.02,.02,-.1,.08,metal,.004); cu=grupo(lambda:(placa(0,.42,-.15,.27,-.11,.11,.09,barra),placa(.06,.36,-.09,.21,-.122,.122,.07,amar),letra('m',(.21,-.124,.06),.2,barra,.003)))
    n=bpy.data.objects.new('cinta',None); C.objects.link(n)
    for o in [hoja_,g,cu]+[m for _,m in ma]: o.parent=n
    return n,hoja_,ma,cu
def medir(ct,t,vertical=False):
    n,h,ma,cu=ct; l=2*A if not vertical else 2.64; e=suave(.12,.8,t)*(1-suave(1.12,1.42,t)); L_=max(.02,l*e); h.scale.x=L_
    for x,m in ma: m.hide_render=x>L_-.01
    cu.location.x=L_; s=1-suave(1.4,1.62,t); n.scale=(max(s,.001),)*3
    for o in n.children_recursive: 
        if o not in [m for _,m in ma]: o.hide_render=s<.01
    if s<.01: [setattr(m,'hide_render',True) for _,m in ma]
    n.location=(-A,F-.05,2.1) if not vertical else (-.45,F-.05,.06); n.rotation_euler=(0,0,0) if not vertical else (0,-math.pi/2,0)
# ---------- cada escena
if Q in('web','sistema'):
    base=plancha(crema if Q=='web' else pino,0); ct=cinta()
    if Q=='web': P,bo=armar_web(base)
    else: P,X=armar_sistema(base)
def vivo(X,t,t0,extra=0): # las barras suben, las monedas caen y las cajas se acomodan
    alt=(.4,.62,.5,.8,1.0)
    for i,b in enumerate(X['barras']): b.scale.z=max(.03,alt[i]*(.72 if i==4 else 1)*rebote(t0+i*.09,t0+.55+i*.09,t)+(extra*.3 if i==4 else 0))
    for i,m in enumerate(X['monedas']):
        a=t0+.1+i*.05; k=suave(a,a+.3,t)**1.6; tapar(m,t<a); z=.975+.05*(i%5); m.location.z=z+1.0*(1-k)
    for i,c in enumerate(X['cajas']): a=t0+.05+i*.07; k=suave(a,a+.35,t); tapar(c,t<a); c.location=(c['x'],F-.18-.5*(1-k),.535+.12*math.sin(math.pi*k))
if Q!='web':
    if Q=='juntos':
        izq=plancha(crema,0); der=plancha(pino,0); PW,bo=armar_web(izq); PS,X=armar_sistema(der); poner(PW,None); poner(PS,None)
        for z in(.85,1.95): grupo(lambda:placa(A-.02,A+.13,z-.13,z+.13,-.045,.045,.05,rojo),izq)
        td=grupo(lambda:toldito(-1),der)
        def tk(): placa(-.115,.115,-.075,.075,-.012,0,.015,papel); caja(-.08,.03,-.016,-.011,.02,.036,barra,0); caja(-.08,.07,-.016,-.011,-.012,.004,barra,0); caja(-.08,.0,-.016,-.011,-.045,-.03,rojo,0)
        tks=[grupo(tk) for _ in range(3)]; mon2=[moneda((0,0,0)) for _ in range(6)]
        ab=grupo(lambda:(placa(-.78,.78,.1,.6,-.05,.05,.08,crema),letra('ABIERTO',(0,-.06,.345),.32,rojo,.02),[caja(x-.03,x+.03,-.03,.03,-.02,.14,barra,.004) for x in(-.5,.5)]))
    for c in X['cajas']: c['x']=c.location.x
def estado(t):
    if Q=='web':
        poner(P,t); medir(ct,t); ap=suave(4.0,4.12,t)-suave(4.16,4.4,t); bo.scale=(1-.04*ap,1-.55*ap,1-.04*ap); z=.05*math.sin(math.pi*min(1,max(0,(t-3.62)/.25))); base.location.z=z; return
    if Q=='sistema': poner(P,t); medir(ct,t,True); vivo(X,t,3.35); return
    vivo(X,99,0); j=suave(.35,1.25,t)**1.5; g=1-j; re=.045*math.sin(math.pi*min(1,max(0,(t-1.25)/.3)))
    izq.location=(-A-1.25*g-re,0,0); der.location=(A+1.25*g+re,0,0); ya=math.radians(5)*j-math.radians(26)*g; izq.rotation_euler.z=-ya; der.rotation_euler.z=ya
    bpy.context.view_layer.update(); n=0
    for i,tq in enumerate(tks): # pedido: sale del botón, cruza y queda anotado
        a=1.75+i*.72; k=suave(a,a+.8,t); o=izq.matrix_world@Vector((.55,F-.2,.45)); d=der.matrix_world@Vector((.135+i*.29,F-.06,.29)); tq.location=o.lerp(d,k)+Vector((0,-.55,.75))*math.sin(math.pi*k); s=1+1.3*math.sin(math.pi*k); tq.scale=(s,)*3; tq.rotation_euler=(0,-.25*math.sin(math.pi*k),ya*(2*k-1)); tapar(tq,t<a); n+=suave(a+.8,a+1.1,t)
        c=X['cajas'][(6,3,5)[i]]; e=suave(a+.82,a+1.2,t); c.location.y=F-.18-.45*e; c.location.z=.535-.1*e; c.scale=(max(.001,1-e),)*3; tapar(c,e>.97)
        for q in range(2):
            m=mon2[i*2+q]; b=a+.85+q*.12; e=suave(b,b+.32,t)**1.6; tapar(m,t<b); m.location=der.matrix_world@Vector(((.26,.64)[q],F-.24,.975+.05*(5+i)+.9*(1-e))); m.rotation_euler.z=ya
    vivo_b=X['barras'][4]; vivo_b.scale.z=.55+.18*n
    ap=sum(suave(1.62+i*.72,1.72+i*.72,t)-suave(1.76+i*.72,1.95+i*.72,t) for i in range(3)); bo.scale=(1-.04*ap,1-.55*ap,1-.04*ap)
    k=rebote(4.7,5.25,t) if t>4.7 else 0; td.location=(0,F,2.45); td.scale=(1,max(.02,k),max(.02,k)); [setattr(o,'hide_render',t<4.7) for o in td.children]
    b=suave(5.2,5.55,t)**1.5; r=max(0,t-5.55); q=.16*math.exp(-6*r)*math.cos(16*r) if t>5.55 else 0; ab.location=(0,0,2.7+2.2*(1-b)); ab.scale=(1+q,1,1-q); tapar(ab,t<5.2)
def unir(): # cada pieza queda en una sola malla: con cientos de objetos sueltos, rearmar la escena tarda más que dibujarla
    dg=bpy.context.evaluated_depsgraph_get(); suelto={m for _,m in ct[2]} if Q!='juntos' else set()
    for n in [o for o in C.objects if o.type=='EMPTY']:
        h=[o for o in n.children if o.type in('MESH','FONT') and o not in suelto and not (n.name.startswith('cinta'))]
        if not h: continue
        bm=bmesh.new(); ms=[]
        for o in h:
            me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); me.transform(o.matrix_local); idx=[]
            for m in me.materials: (m in ms) or ms.append(m); idx.append(ms.index(m))
            for q in me.polygons: q.material_index=idx[q.material_index] if idx else 0
            bm.from_mesh(me); bpy.data.objects.remove(o)
        me=bpy.data.meshes.new('pieza'); bm.to_mesh(me); bm.free(); [me.materials.append(m) for m in ms]; obj('pieza',me).parent=n
bpy.context.view_layer.update(); unir()
# ---------- luz, piso que solo toma la sombra y cámara
sol=bpy.data.lights.new('sol','SUN'); sol.energy=2.55; sol.color=lin('#fff0da'); sol.angle=math.radians(6); o=bpy.data.objects.new('sol',sol); C.objects.link(o); o.rotation_euler=Vector((-.7,-1.1,1.25)).to_track_quat('Z','Y').to_euler()
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(*lin('#ece8e0'),1); w.node_tree.nodes['Background'].inputs[1].default_value=.62
CIELO={'web':'#f7c948','sistema':'#8fb3a4','juntos':'#ff5533'}[Q]
bpy.ops.mesh.primitive_plane_add(size=3000,location=(0,0,0)); piso_=bpy.context.object
# El piso sale del color exacto de la sección: se mide cuánta luz recibe sin sombra y se divide por eso.
def piso_mat(blanco_):
    m=bpy.data.materials.new('suelo'); m.use_nodes=True; N=m.node_tree.nodes; L=m.node_tree.links; N.clear(); d=N.new('ShaderNodeBsdfDiffuse'); d.inputs[0].default_value=(.8,.8,.8,1); r_=N.new('ShaderNodeShaderToRGB'); L.new(d.outputs[0],r_.inputs[0]); e=N.new('ShaderNodeEmission'); o=N.new('ShaderNodeOutputMaterial'); L.new(e.outputs[0],o.inputs[0]); v=r_.outputs[0]
    if blanco_:
        v2=N.new('ShaderNodeVectorMath'); v2.operation='DIVIDE'; L.new(v,v2.inputs[0]); v2.inputs[1].default_value=blanco_; v3=N.new('ShaderNodeVectorMath'); v3.operation='MINIMUM'; L.new(v2.outputs[0],v3.inputs[0]); v3.inputs[1].default_value=(1,1,1); v4=N.new('ShaderNodeVectorMath'); v4.operation='MULTIPLY'; L.new(v3.outputs[0],v4.inputs[0]); v4.inputs[1].default_value=lin(CIELO); v=v4.outputs[0]
    L.new(v,e.inputs[0]); return m
cam=bpy.data.cameras.new('cam'); co=bpy.data.objects.new('cam',cam); C.objects.link(co); S.camera=co; cam.lens=90
def camara(t):
    k=suave(3.1,4.7,t); g=suave(0,DUR*.85,t)
    if Q=='juntos': k=suave(.3,1.8,t); az,el,d,m=-6+6*k,12,15.6-2.2*k,Vector((0,-.2,1.3+.3*k))
    else: az,el,d,m=(-24+12*g if Q=='web' else 24-12*g),28-14*k,12.9-3.4*k,Vector((0,-.95+.8*k,.72+.6*k))
    az,el=math.radians(az),math.radians(el); co.location=m+d*Vector((math.sin(az)*math.cos(el),-math.cos(az)*math.cos(el),math.sin(el))); co.rotation_euler=(m-co.location).to_track_quat('-Z','Y').to_euler()
S.render.engine='BLENDER_EEVEE_NEXT'; S.eevee.taa_render_samples=M; S.eevee.use_raytracing=False; S.eevee.use_fast_gi=True; S.eevee.shadow_ray_count=2; S.eevee.shadow_step_count=16; S.render.threads_mode='FIXED'; S.render.threads=2
S.view_settings.view_transform='Standard'; S.view_settings.look='None'; S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGB'; S.render.resolution_x=ANCHO; S.render.resolution_y=ANCHO if Q!='juntos' else ANCHO*3//4
D=f'armado-{Q}'; os.makedirs(D,exist_ok=True)
def render(t,f): estado(t); camara(t); S.render.filepath=os.path.abspath(f'{D}/{f}'); z=time.time(); bpy.ops.render.render(write_still=True); return round(time.time()-z,1)
piso_.data.materials.append(piso_mat(None)); vis={o:o.hide_render for o in C.objects if o.type=='MESH' and o!=piso_}
for o in vis: o.hide_render=True
rx,ry=S.render.resolution_x,S.render.resolution_y; S.render.resolution_x=S.render.resolution_y=64; camara(0); S.render.image_settings.file_format='OPEN_EXR'; S.render.filepath=os.path.abspath(f'{D}/cal.exr'); bpy.ops.render.render(write_still=True)
im=bpy.data.images.load(S.render.filepath); px=list(im.pixels); q=(32*64+32)*im.channels; luz_=px[q:q+3]; print('piso',luz_)
for o,h in vis.items(): o.hide_render=h
S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGB'; S.render.resolution_x,S.render.resolution_y=rx,ry; piso_.data.materials[0]=piso_mat(luz_)
if MODO=='q':
    for t in RESTO: print('listo',t,render(float(t),f'q{t}.png'),flush=True)
else:
    a,b=map(int,RESTO); N_=round(DUR*FPS)
    for i in range(a,min(b,N_)):
        if not os.path.exists(f'{D}/{i:04d}.png'): s=render(i/FPS,f'{i:04d}.png'); (i%10==0) and print('cuadro',i,s,flush=True)
    print('listo',Q,a,b)
