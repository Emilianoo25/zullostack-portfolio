# El local que crece: el mismo negocio en cuatro momentos (1 ordenado, 2 lo encuentran, 3 le compran, 4 vuelven y se agranda).
# python local.py <etapa> [ancho] [muestras]  ->  local-<etapa>.png con fondo transparente (Cycles)
import bpy,bmesh,math,random,sys,os,time
from mathutils import Vector,Matrix
E=int(sys.argv[1]); ANCHO=int(sys.argv[2]) if len(sys.argv)>2 else 700; M=int(sys.argv[3]) if len(sys.argv)>3 else 24
bpy.ops.wm.read_factory_settings(use_empty=True); S=bpy.context.scene; C=S.collection; R=random.Random(4)
def lin(h): h=h.lstrip('#'); return tuple(((int(h[i:i+2],16)/255+.055)/1.055)**2.4 if int(h[i:i+2],16)>10 else int(h[i:i+2],16)/3294.6 for i in(0,2,4))
def mat(n,c,rug=.6,met=0,emi=0,bump=0,esc=30,mancha=0):
    m=bpy.data.materials.new(n); m.use_nodes=True; N=m.node_tree.nodes; L=m.node_tree.links; b=N['Principled BSDF']; c=lin(c) if isinstance(c,str) else c
    b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=rug; b.inputs['Metallic'].default_value=met
    if emi: b.inputs['Emission Color'].default_value=(*c,1); b.inputs['Emission Strength'].default_value=emi
    if bump or mancha:
        tc=N.new('ShaderNodeTexCoord')
    if bump:
        no=N.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=esc; no.inputs['Detail'].default_value=6; L.new(tc.outputs['Object'],no.inputs['Vector']); bu=N.new('ShaderNodeBump'); bu.inputs['Strength'].default_value=bump; bu.inputs['Distance'].default_value=.02; L.new(no.outputs['Fac'],bu.inputs['Height']); L.new(bu.outputs[0],b.inputs['Normal'])
    if mancha:
        n2=N.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value=1.4; n2.inputs['Detail'].default_value=9; n2.inputs['Roughness'].default_value=.65; L.new(tc.outputs['Object'],n2.inputs['Vector']); r=N.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.36; r.color_ramp.elements[1].position=.62; r.color_ramp.elements[0].color=(*[x*(1-mancha) for x in c],1); r.color_ramp.elements[1].color=(*c,1); L.new(n2.outputs['Fac'],r.inputs[0]); L.new(r.outputs[0],b.inputs['Base Color'])
    return m
def obj(n,me,m=None):
    o=bpy.data.objects.new(n,me); C.objects.link(o)
    if m: me.materials.append(m)
    return o
def caja(x0,x1,y0,y1,z0,z1,m,bis=.012,rot=None,n='c'):
    bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); cx,cy,cz=(x0+x1)/2,(y0+y1)/2,(z0+z1)/2
    for v in bm.verts: v.co=Vector((v.co.x*(x1-x0),v.co.y*(y1-y0),v.co.z*(z1-z0)))
    b=min(bis,.45*min(x1-x0,y1-y0,z1-z0))
    if b>0: bmesh.ops.bevel(bm,geom=bm.edges[:],offset=b,segments=2,affect='EDGES',profile=.5)
    me=bpy.data.meshes.new(n); bm.to_mesh(me); bm.free(); o=obj(n,me,m); o.location=(cx,cy,cz)
    if rot: o.rotation_euler=rot
    return o
def tubo(a,b,r,m,v=12):
    a,b=Vector(a),Vector(b); me=bpy.data.meshes.new('t'); bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=v,radius1=r,radius2=r,depth=(b-a).length); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth=len(p.vertices)==4
    o=obj('t',me,m); o.location=(a+b)/2; o.rotation_euler=(b-a).to_track_quat('Z','Y').to_euler(); return o
def cil(x,y,z0,z1,r,m,v=32): return tubo((x,y,z0),(x,y,z1),r,m,v)
def bola(p,r,m,sub=2):
    me=bpy.data.meshes.new('b'); bm=bmesh.new(); bmesh.ops.create_icosphere(bm,subdivisions=sub,radius=r); bm.to_mesh(me); bm.free()
    for q in me.polygons: q.use_smooth=True
    o=obj('b',me,m); o.location=p; return o
def aro(p,r,g,m,rot=(math.pi/2,0,0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=g,major_segments=48,minor_segments=10,location=p,rotation=rot); o=bpy.context.object; o.data.materials.append(m); [setattr(q,'use_smooth',True) for q in o.data.polygons]; return o
fuente=bpy.data.fonts.load(os.path.abspath('archivo.ttf'))
def letra(t,p,alto,m,fondo=.03,rot=(math.pi/2,0,0),centro='CENTER'):
    cu=bpy.data.curves.new('l','FONT'); cu.body=t; cu.font=fuente; cu.size=alto; cu.extrude=fondo; cu.bevel_depth=.003; cu.align_x=centro; cu.align_y='CENTER'; o=obj('l',cu); cu.materials.append(m); o.location=p; o.rotation_euler=rot; return o
def luz(p,e,col,r=.12):
    d=bpy.data.lights.new('p','POINT'); d.energy=e; d.color=lin(col); d.shadow_soft_size=r; o=bpy.data.objects.new('p',d); C.objects.link(o); o.location=p
NOCHE=E==4; NUEVO=E>=2
# ---------- materiales
pared=mat('pared','#efe6d3' if NUEVO else '#cfc7b6',.85,bump=.25,esc=22,mancha=.06 if NUEVO else .32); verde=mat('verde','#17563a' if NUEVO else '#6d7a70',.45,mancha=0 if NUEVO else .3)
vereda=mat('vereda','#b9b2a4',.9,bump=.3,esc=40,mancha=.12); junta=mat('junta','#8f897d',.95); cordon=mat('cordon','#d8d2c4',.8,bump=.2); calle=mat('calle','#3b3a3c',.95,bump=.6,esc=90,mancha=.15); tierra=mat('tierra','#4a3524',1,bump=.6)
metal=mat('metal','#9a9c9c',.35,1); chapa=mat('chapa','#8d9390',.45,.8,mancha=.2); hierro=mat('hierro','#1c1c1d',.5,.3); madera=mat('madera','#a8743f',.55,bump=.2,esc=14,mancha=.25); blanco=mat('blanco','#f4efe4',.6); negro=mat('negro','#141311',.7); naranja=mat('naranja','#ff5533',.5); piso=mat('piso','#a99c86',.5); fondo=mat('fondo','#e8c994',.9); ladrillo=mat('ladrillo','#a5583c',.9,bump=.4,esc=30,mancha=.25); carton=mat('carton','#b88a57',.85,mancha=.1)
foco=mat('foco','#ffd49a',.4,emi=7 if NOCHE else 5); hoja=mat('hojas','#4d7a35',.6,mancha=.45); tronco=mat('tronco','#7c6a55',.95,bump=.8,esc=16,mancha=.3); goma=mat('goma','#151515',.8)
vid=bpy.data.materials.new('vidrio'); vid.use_nodes=True; N=vid.node_tree.nodes; L=vid.node_tree.links; tr=N.new('ShaderNodeBsdfTransparent'); gl=N.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value=.03; mx=N.new('ShaderNodeMixShader'); mx.inputs[0].default_value=.09; L.new(tr.outputs[0],mx.inputs[1]); L.new(gl.outputs[0],mx.inputs[2]); L.new(mx.outputs[0],N['Material Output'].inputs[0])
colores=[mat('p%d'%i,c,.5) for i,c in enumerate(['#ff5533','#f4efe4','#17563a','#f0b33c','#2f5d8c','#c23b2a','#e9d7b4','#5d8f6a'])]
# ---------- vereda con baldosas, cordón y calle
X0,X1,Y0,Y1=-4.5,4.5,-2.9,2.7
caja(X0,X1,-2.15,Y1,-.32,-.012,junta,.02); caja(X0,X1,Y0-.35,-2.3,-.32,-.17,calle,.02); caja(X0,X1,-2.32,-2.13,-.32,.004,cordon,.025)
bm=bmesh.new(); l=.4
for i in range(int((X1-X0)/l)+1):
    for j in range(5):
        x0=X0+.02+i*l; x1=min(x0+l-.014,X1-.02); y0=-2.12+j*l; y1=y0+l-.014
        if x1-x0<.05: continue
        for k in range(4): # baldosa de cuatro vainillas
            w=(x1-x0)/4; a=bmesh.ops.create_cube(bm,size=1)['verts']
            for v in a: v.co=Vector((x0+w*(k+.5)+v.co.x*(w-.012),(y0+y1)/2+v.co.y*(y1-y0),-.012+v.co.z*.024+R.uniform(-.0006,.0006)))
me=bpy.data.meshes.new('baldosas'); bm.to_mesh(me); bm.free(); obj('baldosas',me,vereda)
# ---------- el local
def cuerpo(x0,x1,vent,puerta,alto=3.05):
    """Un módulo: frente con vidriera y puerta, interior con estantes."""
    F,B=-.35,2.45; g=.16
    caja(x0+.003,x0+g,F+.03,B,0,alto-.003,pared); caja(x1-g,x1-.003,F+.03,B,0,alto-.003,pared); caja(x0,x1,B-g,B,0,alto,fondo); caja(x0+.01,x1-.01,F+g+.01,B-.01,alto-.14,alto-.004,pared); caja(x0+g,x1-g,F,B-g,-.01,.02,piso,0)
    caja(x0+g,x1-g,B-g-.02,B-g,.02,alto-.14,fondo,0)
    cortes=sorted([(*vent,.62),(*puerta,0)]); x=x0
    for a,b,zb in cortes:
        caja(x,a,F-.001,F+g,0,alto,pared,.008)
        if zb: caja(a-.01,b+.01,F,F+g,0,zb,pared,.008); caja(a-.06,b+.06,F-.07,F+.02,zb-.05,zb+.01,verde)
        caja(a-.01,b+.01,F,F+g,2.28,alto,pared,.008); x=b
    caja(x,x1,F-.001,F+g,0,alto,pared,.008)
    # zócalo pintado
    x=x0
    for a,b,zb in cortes: caja(x-.004,a-(.0 if zb else .05),F-.022,F+.01,0,.55,verde,.006); x=b if not zb else a; 
    if cortes[-1][2]==0 or True: caja(x if cortes[-1][2] else x+.05,x1+.004,F-.022,F+.01,0,.55,verde,.006)
    caja(x0-.07,x1+.07,F-.11,B+.05,alto,alto+.1,pared,.02); caja(x0,x1,F-.03,F+.13,alto+.1,alto+.42,pared,.02); caja(x0-.04,x1+.04,F-.07,F+.17,alto+.42,alto+.48,verde,.012)
    # vidriera
    a,b=vent; t=.035
    for q in ((a,a+t),(b-t,b),((a+b)/2-t/2,(a+b)/2+t/2)): caja(*q,F+.05,F+.1,.62,2.28,verde,.005)
    caja(a,b,F+.05,F+.1,.62,.66,verde,.005); caja(a,b,F+.05,F+.1,2.24,2.28,verde,.005); caja(a,b,F+.07,F+.078,.64,2.26,vid,0)
    # puerta de vidrio
    a,b=puerta
    for q in ((a,a+.07),(b-.07,b)): caja(*q,F+.05,F+.1,.02,2.28,verde,.006)
    caja(a,b,F+.05,F+.1,.02,.42,verde,.006); caja(a,b,F+.05,F+.1,2.19,2.28,verde,.006); caja(a,b,F+.07,F+.078,.4,2.2,vid,0); tubo((b-.13,F+.0,.9),(b-.13,F+.0,1.35),.014,metal)
    # estantes con mercadería: llenos y parejos si el negocio está ordenado
    for z in (.55,1.0,1.45,1.9):
        caja(x0+.25,x1-.25,B-.52,B-.18,z-.03,z,madera,.004); x=x0+.3
        while x<x1-.42:
            w=R.choice([.1,.13,.16,.2]); h=R.uniform(.2,.34); m=R.choice(colores)
            if R.random()<.94: 
                if R.random()<.3: cil(x+w/2,B-.36,z,z+h,w*.42,m,16)
                else: caja(x,x+w,B-.46,B-.24,z,z+h,m,.006)
            x+=w+.018
    luz(((x0+x1)/2,1.0,2.5),95 if NOCHE else 60,'#ffcf94',.25)
A0,A1=-3.9,.15
cuerpo(A0,A1,(-3.55,-1.55),(-1.15,-.2))
# mostrador con la compu del sistema, a la vista desde la calle
caja(-3.35,-1.85,.35,.8,.02,.98,madera); caja(-3.4,-1.8,.3,.85,.98,1.03,blanco)
alu=mat('alu','#d5d3ce',.3,1); caja(-2.75,-2.2,.42,.78,1.03,1.045,alu,.004); pt=caja(-2.75,-2.2,.40,.412,1.05,1.42,alu,.004,(-.22,0,0)); pn=caja(-2.72,-2.23,.391,.399,1.07,1.40,mat('pant','#ff8a5c',.4,emi=2.5),0,(-.22,0,0))
caja(-3.2,-2.95,.45,.7,1.03,1.16,negro)
# cajón de la cortina
caja(-3.65,-1.45,-.50,-.34,2.26,2.46,verde,.02)
def cortina(z0):
    bm=bmesh.new(); n=int((2.3-z0)/.011); vs=[]
    for i in range(n+1):
        z=z0+(2.3-z0)*i/n; y=-.43+.014*math.sin((z)*2*math.pi/.085); vs.append((bm.verts.new((-3.56,y,z)),bm.verts.new((-1.54,y,z))))
    for a,b in zip(vs,vs[1:]): bm.faces.new((a[0],a[1],b[1],b[0]))
    me=bpy.data.meshes.new('cortina'); bm.to_mesh(me); bm.free(); obj('cortina',me,chapa); caja(-3.58,-1.52,-.46,-.40,z0-.05,z0+.01,hierro)
if E==1: cortina(1.72)
else: cortina(2.2)
# aire acondicionado en el frente, como en cualquier cuadra
ax,az_=(-.68,2.62) if E==1 else (-.68,2.62)
if E==1: caja(ax-.33,ax+.33,-.68,-.36,az_-.2,az_+.24,blanco,.03); [aro((ax-.06,-.69,az_+.02),r,.006,hierro) for r in(.06,.11,.16)]
# ---------- 2: cartel, toldo, luz y QR en la puerta
def toldo(x0,x1,z=2.42,sale=.95,cae=.42):
    n=int(round((x1-x0)/.19)); w=(x1-x0)/n
    for i in range(n):
        m=naranja if i%2==0 else blanco; bm=bmesh.new(); a,b=x0+i*w,x0+(i+1)*w; y0,y1=-.40,-.40-sale; q=[bm.verts.new(p) for p in((a,y0,z),(b,y0,z),(b,y1,z-cae),(a,y1,z-cae))]; bm.faces.new(q)
        cx=(a+b)/2; k=[bm.verts.new((cx+w/2*math.cos(t),y1,z-cae-.13-.085*math.sin(t))) for t in [math.pi*j/10 for j in range(11)]]; bm.faces.new([q[3],q[2]]+k); me=bpy.data.meshes.new('toldo'); bm.to_mesh(me); bm.free(); o=obj('toldo',me,m); s=o.modifiers.new('s','SOLIDIFY'); s.thickness=.012
    for x in(x0+.03,x1-.03): tubo((x,-.38,z-.5),(x,-.40-sale,z-cae),.012,hierro)
if E>=2:
    toldo(-3.75,-.02)
    caja(-3.72,-.03,-.55,-.36,2.62,3.2,mat('cartel','#12432d',.4),.02); letra('TU NEGOCIO',(-1.875,-.56,2.905),.5,mat('letras','#fff1d6',.4,emi=1.5 if NOCHE else .55),.035)
    for x in(-3.2,-1.875,-.55): tubo((x,-.4,3.34),(x,-.86,3.42),.012,hierro); cil(x,-.86,3.33,3.42,.055,hierro,16); 
    if NOCHE: [luz((x,-.86,3.28),9,'#ffcf94',.05) for x in(-3.2,-1.875,-.55)]
    caja(-.86,-.5,-.305,-.298,1.2,1.62,blanco,.0)
    qr=[(i,j) for i in range(9) for j in range(9) if (i<3 and j<3) or (i>5 and j>5) or (i<3 and j>5) or R.random()<.45]
    for i,j in qr: 
        if (i,j) in((1,1),(7,7),(1,7)): continue
        caja(-.82+i*.031,-.82+(i+1)*.031,-.309,-.304,1.27+j*.031,1.27+(j+1)*.031,negro,0)
    # macetas al lado de la puerta
def hojas(cx,cy,cz,rx,rz,n,t,m=hoja,corte=0):
    bm=bmesh.new()
    for _ in range(n):
        d=Vector((R.gauss(0,1),R.gauss(0,1),R.gauss(0,1))).normalized()*(R.random()**.35); p=Vector((cx+d.x*rx,cy+d.y*rx,cz+d.z*rz)); q=Matrix.Rotation(R.uniform(0,6.3),3,'Z')@Matrix.Rotation(R.uniform(-1.1,1.1),3,'X'); a=t*R.uniform(.7,1.3)
        bm.faces.new([bm.verts.new(p+q@Vector(v)) for v in((0,-a,0),(a*.55,-a*.1,a*.12),(0,a,0),(-a*.55,-a*.1,a*.12))])
    me=bpy.data.meshes.new('hojas'); bm.to_mesh(me); bm.free(); return obj('hojas',me,m)
def maceta(x,y,r=.17,h=.34,n=260): cil(x,y,0,h,r,colores[0] if n<200 else mat('mac','#b5603f',.8,mancha=.15),24); cil(x,y,h-.01,h+.004,r*.88,tierra,24); hojas(x,y,h+.24,r*1.35,.24,n,.075)
if E>=2: maceta(-1.36,-.62); maceta(.02,-.62)
# ---------- 3: pizarra, cajones y la bici de reparto
def cajon(x,y,z,col,rot=0):
    for dy in(-.2,.2): caja(x-.28,x+.28,y+dy-.01,y+dy+.01,z,z+.22,madera,.003)
    for dx in(-.28,.28): caja(x+dx-.01,x+dx+.01,y-.2,y+.2,z,z+.22,madera,.003)
    caja(x-.28,x+.28,y-.2,y+.2,z,z+.02,madera,0)
    for i in range(5):
        for j in range(4): bola((x-.2+i*.1+R.uniform(-.01,.01),y-.14+j*.095,z+.2+R.uniform(0,.035)),.055,col)
if E>=3:
    fr=[mat('tom','#d2351f',.3),mat('nar','#f29a1f',.45),mat('man','#7fae3a',.35)]
    for i,x in enumerate((-3.4,-2.72,-2.04)): caja(x-.3,x+.3,-1.0,-.55,0,.34,madera); cajon(x,-.78,.34,fr[i])
    # pizarra
    for s,y in((1,-1.86),(-1,-1.60)): 
        o=caja(-1.02,-.38,y-.012,y+.012,.0,.98,negro,.004,(s*-.13,0,0)); [caja(a,b,y-.02,y+.02,.0,1.0,madera,.004,(s*-.13,0,0)) for a,b in((-1.05,-1.0),(-.40,-.35))]
    for t,z,h in(('HOY',.78,.17),('PEDÍ',.56,.13),('POR LA WEB',.39,.082)): letra(t,(-.70,-1.885+(z-.49)*.13,z),h,blanco,.002,(math.pi/2-.13,0,0))
    # bici con caja de reparto
    bx,by=1.35,-1.55; rr=.33; rd=mat('cuadro','#ff5533',.3)
    for dx in(-.52,.52):
        aro((bx+dx,by,rr),rr-.02,.021,goma); aro((bx+dx,by,rr),rr-.05,.008,metal)
        for k in range(14): a=k*math.pi/7; tubo((bx+dx,by,rr),(bx+dx+(rr-.05)*math.cos(a),by,rr+(rr-.05)*math.sin(a)),.0022,metal,5)
        cil_=tubo((bx+dx,by-.05,rr),(bx+dx,by+.05,rr),.018,metal)
    P=dict(ped=(bx-.07,by,.29),sil=(bx-.2,by,.78),dir=(bx+.36,by,.80),tra=(bx-.52,by,rr),del_=(bx+.52,by,rr),man=(bx+.33,by,.98))
    for a,b in(('ped','sil'),('ped','dir'),('sil','dir'),('ped','tra'),('sil','tra'),('del_','man')): tubo(P[a],P[b],.016,rd)
    tubo((bx+.33,by-.24,1.0),(bx+.33,by+.24,1.0),.012,metal); [tubo((bx+.33,by+s*.24,1.0),(bx+.24,by+s*.27,1.0),.018,goma) for s in(-1,1)]
    tubo(P['sil'],(bx-.215,by,.88),.013,metal); caja(bx-.34,bx-.08,by-.07,by+.07,.87,.93,negro,.03); aro((bx-.07,by-.03,.29),.085,.008,metal); tubo((bx-.07,by-.05,.29),(bx+.03,by-.1,.17),.01,metal)
    caja(bx-.82,bx-.36,by-.21,by+.21,.72,1.12,naranja,.03); caja(bx-.83,bx-.35,by-.22,by+.22,1.1,1.14,negro,.012); letra('TU NEGOCIO',(bx-.59,by-.212,.93),.066,blanco,.002); tubo((bx-.52,by-.06,rr),(bx-.6,by-.08,.73),.008,metal); tubo((bx-.07,by+.02,.29),(bx-.1,by+.2,0),.009,metal)
# ---------- 4: el local de al lado, mesas y guirnalda
if E>=4:
    cuerpo(.15,4.05,(1.55,3.75),(.45,1.3)); toldo(.32,3.95)
    caja(.36,3.9,-.55,-.36,2.62,3.2,mat('cartel2','#12432d',.4),.02); letra('SALÓN',(2.13,-.56,2.89),.5,mat('letras2','#fff1d6',.4,emi=1.5),.035); caja(1.35,3.95,-.50,-.34,2.26,2.46,verde,.02)
    def silla(x,y,g):
        g0=bpy.data.objects.new('g',None); C.objects.link(g0); n0=set(C.objects)
        caja(-.19,.19,-.19,.19,.44,.465,naranja,.01); caja(-.19,.19,.18,.2,.62,.86,naranja,.01)
        for sx in(-.17,.17): tubo((sx,-.17,0),(sx,-.17,.45),.011,hierro); tubo((sx,.2,0),(sx,.19,.86),.011,hierro)
        for o in set(C.objects)-n0: o.parent=g0
        g0.location=(x,y,0); g0.rotation_euler=(0,0,g)
    def mesa(x,y):
        cil(x,y,.72,.75,.34,blanco,40); cil(x,y,.02,.72,.022,hierro); cil(x,y,0,.025,.2,hierro); cil(x+.1,y-.08,.75,.86,.032,mat('vaso','#f0b33c',.15),16); cil(x-.1,y+.06,.75,.79,.07,colores[1],20); cil(x-.02,y+.12,.75,.99,.034,colores[2],16)
    for x,y in((2.35,-1.2),(3.6,-1.35)): mesa(x,y); silla(x-.5,y+.02,math.pi/2+.2); silla(x+.5,y-.03,-math.pi/2+.15)
    def guirnalda(a,b,n,cae):
        a,b=Vector(a),Vector(b); p=[a.lerp(b,i/(n*3))-Vector((0,0,cae*4*(i/(n*3))*(1-i/(n*3)))) for i in range(n*3+1)]
        for u,v in zip(p,p[1:]): tubo(u,v,.006,hierro,6)
        for q in p[1::3]: bola(q-Vector((0,0,.06)),.042,foco)
    for x in(-4.2,4.25): cil(x,-1.95,0,3.0,.025,hierro)
    guirnalda((-4.2,-1.95,2.95),(-1.9,-.6,3.45),7,.22); guirnalda((4.25,-1.95,2.95),(2.1,-.6,3.45),7,.22); guirnalda((-4.2,-1.95,2.95),(4.25,-1.95,2.95),16,.55)
    for x in(-2.2,.3,2.8): luz((x,-1.7,2.3),14,'#ffc27a',.4)
else: # terreno al lado: pared medianera y lugar para crecer
    n=0
    bm=bmesh.new()
    for f in range(17):
        x=.17+(.11 if f%2 else 0)-.22
        while x<4.05:
            a,b=max(x,.17),min(x+.208,4.05)
            if b-a>.03:
                for v in bmesh.ops.create_cube(bm,size=1)['verts']: v.co=Vector(((a+b)/2+v.co.x*(b-a),.62+v.co.y*.12+R.uniform(-.003,.003),.05+f*.1+v.co.z*.086))
            x+=.22
    me=bpy.data.meshes.new('muro'); bm.to_mesh(me); bm.free(); obj('muro',me,ladrillo); caja(.17,4.05,.58,.66,0,1.74,junta,0); caja(.1,4.1,.52,.72,1.74,1.8,cordon)
    caja(.17,4.1,-.12,.55,-.01,.02,tierra,.0); hojas(2.2,.3,.1,1.7,.12,160 if E==1 else 420,.07)
    caja(3.0,3.55,.545,.556,.75,1.45,blanco,.0); letra('LUGAR\nPARA\nCRECER',(3.275,.54,1.1),.125,negro,.001)
# árbol en su cantero
tx,ty=(3.95,-1.62) if E<4 else (-4.05,-1.35)
if E<4:
    caja(tx-.33,tx+.33,ty-.33,ty+.33,-.02,.012,tierra,0); pts=[Vector((tx,ty,0)),Vector((tx+.03,ty,.8)),Vector((tx-.04,ty+.02,1.6)),Vector((tx+.02,ty,2.3))]
    for i,(a,b) in enumerate(zip(pts,pts[1:])): tubo(a,b,.085-.014*i,tronco,14)
    for d in((-.5,.1,3.0),(.35,-.15,3.05),(.05,.4,3.2),(-.1,-.35,2.95)): tubo(pts[-1],(tx+d[0],ty+d[1],d[2]),.03,tronco,8)
    for d in((-.45,.1,3.1,.62),(.3,-.15,3.15,.58),(0,.3,3.45,.62),(-.1,-.3,2.95,.5)): hojas(tx+d[0],ty+d[1],d[2],d[3],d[3]*.78,900,.085)
# ---------- luz según la hora, cámara y sombra sobre el fondo
hora={1:((-.95,-.55,.62),2.6,'#ffe9cf','#dbe8f2',.75),2:((-.35,-.75,1.15),3.2,'#fff6e6','#dfeaf5',.8),3:((.95,-.6,.62),3.3,'#ffcf9a','#e6dcd8',.7),4:((1.2,-.3,.35),.35,'#ff9d6b','#4f62a8',.42)}[E]
sol=bpy.data.lights.new('sol','SUN'); sol.energy=hora[1]; sol.color=lin(hora[2]); sol.angle=math.radians(3); o=bpy.data.objects.new('sol',sol); C.objects.link(o); o.rotation_euler=Vector(hora[0]).to_track_quat('Z','Y').to_euler()
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(*lin(hora[3]),1); w.node_tree.nodes['Background'].inputs[1].default_value=hora[4]
bpy.ops.mesh.primitive_plane_add(size=60,location=(0,0,-.32)); bpy.context.object.is_shadow_catcher=True
cam=bpy.data.cameras.new('cam'); co=bpy.data.objects.new('cam',cam); C.objects.link(co); S.camera=co; cam.lens=68; az,el,d=math.radians(-24),math.radians(17),21.5; m=Vector((.05,-.2,1.42)); co.location=m+d*Vector((math.sin(az)*math.cos(el),-math.cos(az)*math.cos(el),math.sin(el))); co.rotation_euler=(m-co.location).to_track_quat('-Z','Y').to_euler()
S.render.engine='CYCLES'; S.cycles.device='CPU'; S.cycles.samples=M; S.cycles.use_denoising=True; S.cycles.use_adaptive_sampling=True; S.cycles.adaptive_threshold=.03; S.cycles.max_bounces=6; S.cycles.transparent_max_bounces=12; S.cycles.sample_clamp_indirect=4; S.render.threads_mode='FIXED'; S.render.threads=int(os.environ.get('HILOS','6'))
S.render.film_transparent=True; S.view_settings.view_transform='Standard'; S.view_settings.look='None'; S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGBA'; S.render.resolution_x=ANCHO; S.render.resolution_y=int(ANCHO*.66); S.render.filepath=os.path.abspath(f'local-{E}.png'); z=time.time(); bpy.ops.render.render(write_still=True); print('listo',E,round(time.time()-z))
