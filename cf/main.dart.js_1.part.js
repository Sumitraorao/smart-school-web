((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={aVr:function aVr(d,e){this.a=d
this.b=e},a14:function a14(d,e,f,g){var _=this
_.d=d
_.r=e
_.w=f
_.a=g},aYS:function aYS(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5,a6){var _=this
_.fr=d
_.fx=e
_.fy=f
_.go=g
_.k1=_.id=$
_.a=h
_.b=i
_.c=j
_.d=k
_.e=l
_.f=m
_.r=n
_.w=o
_.x=p
_.y=q
_.z=r
_.Q=s
_.as=t
_.at=u
_.ax=v
_.ay=w
_.ch=a0
_.CW=a1
_.cx=a2
_.cy=a3
_.db=a4
_.dx=a5
_.dy=a6},aYT:function aYT(d){this.a=d},ahq:function ahq(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},agt:function agt(d,e,f,g,h,i,j,k,l,m){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.a=m},b_H:function b_H(d,e,f){this.a=d
this.b=e
this.c=f},b_I:function b_I(d,e,f){this.a=d
this.b=e
this.c=f},b_J:function b_J(){},LF:function LF(d,e,f,g,h,i,j,k){var _=this
_.y=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.a=k},agu:function agu(d,e){var _=this
_.d=$
_.eI$=d
_.c5$=e
_.c=_.a=null},b_K:function b_K(d,e){this.a=d
this.b=e},b_F:function b_F(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var _=this
_.ch=d
_.CW=$
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i
_.f=j
_.r=k
_.w=l
_.x=m
_.y=n
_.z=o
_.Q=p
_.as=q
_.at=r
_.ax=s
_.ay=t},b_G:function b_G(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t){var _=this
_.ch=d
_.CW=$
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i
_.f=j
_.r=k
_.w=l
_.x=m
_.y=n
_.z=o
_.Q=p
_.as=q
_.at=r
_.ax=s
_.ay=t},W1:function W1(){},
bhX(d,e,f){return new B.a9a(f,d,e,null)},
b8v:function b8v(d,e){this.a=d
this.b=e},
a9a:function a9a(d,e,f,g){var _=this
_.c=d
_.d=e
_.id=f
_.a=g},
aQf:function aQf(d){this.a=d},
a6W:function a6W(d,e,f){var _=this
_.F$=d
_.dy=e
_.b=_.fy=null
_.c=0
_.y=_.d=null
_.z=!0
_.Q=null
_.as=!1
_.at=null
_.ay=$
_.ch=f
_.CW=!1
_.cx=$
_.cy=!0
_.db=!1
_.dx=$},
aOv:function aOv(){},
a52:function a52(d,e){this.c=d
this.a=e},
a5k:function a5k(d){this.a=d},
jF:function jF(d,e,f){this.a=d
this.b=e
this.c=f},
bBH(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=C.n.lE(d,A.bm("\\r?\\n",!0,!1,!1))
h=new A.a7(h,new B.auy(),A.a3(h).i("a7<1,h>")).zs(0,new B.auz())
w=A.a9(h,h.$ti.i("z.E"))
if(w.length<2)return D.a61
h=x.s
v=x.dv
u=v.i("aJ.E")
t=A.a9(new A.a7(A.a(C.l.gR(w).split(","),h),new B.auA(),v),u)
s=x.cc
r=A.a9(new A.aW(D.b1t,new B.auB(t),s),s.i("z.E"))
if(r.length!==0)return new B.Jq(D.Lq,A.a(["Missing required columns: "+C.l.bS(r,", ")],h))
q=A.a([],x.m)
p=A.a([],h)
for(s=x.N,o=1;o<w.length;++o){n=A.a9(new A.a7(A.a(w[o].split(","),h),new B.auC(),v),u)
if(n.length<t.length){p.push("Row "+(o+1)+": column count mismatch.")
continue}m=A.x(s,s)
for(l=0;l<t.length;++l)m.m(0,t[l],n[l])
k=m.h(0,"email")
if(k==null)k=""
j=m.h(0,"role")
if(j==null)j=""
i=j.toLowerCase()
if(!A.bet(k,"@",0))p.push("Row "+(o+1)+': invalid email "'+k+'".')
else if(!D.bfo.n(0,i))p.push("Row "+(o+1)+': unsupported role "'+i+'".')
else q.push(m)}return new B.Jq(q,p)},
Jq:function Jq(d,e){this.a=d
this.b=e},
uw:function uw(d,e,f){this.a=d
this.c=e
this.d=f},
aux:function aux(){},
auy:function auy(){},
auz:function auz(){},
auA:function auA(){},
auB:function auB(d){this.a=d},
auC:function auC(){},
aur:function aur(){},
aus:function aus(d,e){this.a=d
this.b=e},
aut:function aut(){},
auu:function auu(d){this.a=d},
aup:function aup(){},
auq:function auq(){},
auv:function auv(d){this.a=d},
auw:function auw(){},
bnz(d){var w,v,u,t,s,r,q,p,o,n,m='""'
for(w=J.aj(d),v=x.e3,u="Invoice ID,Student Name,Class,Guardian Phone,Due (INR),Days Overdue,Last Reminded\n";w.p();){t=w.gI(w)
s=C.p.ae(t.e/100,2)
r=t.a
q=A.b4(r,'"',m)
r=t.b
p=A.b4(r,'"',m)
r=t.c
o=A.b4(r,'"',m)
r=t.d
n=A.b4(r,'"',m)
r=t.f
t=t.r
if(t==null)t="Never"
u+=C.l.bS(A.a(['"'+q+'"','"'+p+'"','"'+o+'"','"'+n+'"',s,r,'"'+A.b4(t,'"',m)+'"'],v),",")+"\n"}return u.charCodeAt(0)==0?u:u},
axy(d,e,f){var w=0,v=A.r(x.gc),u,t
var $async$axy=A.n(function(g,h){if(g===1)return A.o(h,v)
for(;;)switch(w){case 0:t=E.bgp()
t.RS(E.bhr(new B.axz(f,new B.axA(),e,d),G.ua,G.wD))
u=t.iB(0)
w=1
break
case 1:return A.p(u,v)}})
return A.q($async$axy,v)},
axx(d,e){var w=null
return E.Co(A.a([E.eb(d,G.YU,w),new E.fu(w,3,w),E.eb(e,E.hn(w,G.cR,w,w,w,w,w,w,w,G.bC,w,w,12,w,G.cs,w,!0,w,w,w,w),w)],x.n),G.iy)},
axw(d,e,f){var w=null,v=e?G.hd:G.jE
return new E.iJ(G.e1,E.eb(d,E.hn(w,G.cR,w,w,w,w,w,w,w,G.bC,w,w,9.5,w,f?G.cs:G.ex,w,!0,w,w,w,w),v))},
axA:function axA(){},
axz:function axz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bQh(d,e){H.k1(null,new B.be8(),d,!0,null,!0,x.H)},
be8:function be8(){},
be7:function be7(){},
be6:function be6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
be3:function be3(d){this.a=d},
be4:function be4(d){this.a=d},
be5:function be5(d,e){this.a=d
this.b=e},
km:function km(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
rK:function rK(d,e){this.a=d
this.f=e},
aIz:function aIz(d){this.a=d},
bdy:function bdy(){},
a0q:function a0q(d){this.a=d},
auj:function auj(d,e,f){this.a=d
this.b=e
this.c=f},
aui:function aui(d,e){this.a=d
this.b=e},
auk:function auk(d,e){this.a=d
this.b=e},
aul:function aul(d,e){this.a=d
this.b=e},
aum:function aum(d,e){this.a=d
this.b=e},
aun:function aun(d,e){this.a=d
this.b=e},
auo:function auo(d,e){this.a=d
this.b=e},
FR:function FR(d,e){this.a=d
this.b=e},
JS:function JS(d){this.a=d},
aez:function aez(d,e,f){var _=this
_.w=d
_.y=_.x=null
_.z=e
_.Q=f
_.as="all"
_.at="normal"
_.d=$
_.c=_.a=null},
aXn:function aXn(d){this.a=d},
aXm:function aXm(d){this.a=d},
aXo:function aXo(d){this.a=d},
aXl:function aXl(d){this.a=d},
aXp:function aXp(d){this.a=d},
aXk:function aXk(d){this.a=d},
aXq:function aXq(d){this.a=d},
aXj:function aXj(d){this.a=d},
aXc:function aXc(d,e){this.a=d
this.b=e},
aXf:function aXf(d){this.a=d},
aXe:function aXe(d){this.a=d},
aXg:function aXg(d){this.a=d},
aXd:function aXd(d){this.a=d},
aX9:function aX9(d){this.a=d},
aX8:function aX8(d,e){this.a=d
this.b=e},
aXa:function aXa(d){this.a=d},
aX7:function aX7(d,e){this.a=d
this.b=e},
aXb:function aXb(d){this.a=d},
aX1:function aX1(d){this.a=d},
aX2:function aX2(d){this.a=d},
aX0:function aX0(d){this.a=d},
aX3:function aX3(d){this.a=d},
aX_:function aX_(d){this.a=d},
aX4:function aX4(d){this.a=d},
aWZ:function aWZ(d){this.a=d},
aX5:function aX5(d){this.a=d},
aWY:function aWY(d){this.a=d},
aX6:function aX6(d){this.a=d},
aWX:function aWX(d){this.a=d},
aXi:function aXi(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aXh:function aXh(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
nx:function nx(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
oE:function oE(d,e){this.a=d
this.b=e},
JT:function JT(d){this.a=d},
aeA:function aeA(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
aXs:function aXs(d){this.a=d},
aXt:function aXt(d,e){this.a=d
this.b=e},
aXu:function aXu(d){this.a=d},
aXv:function aXv(d){this.a=d},
aXw:function aXw(d){this.a=d},
aXx:function aXx(d){this.a=d},
aXy:function aXy(d){this.a=d},
aXr:function aXr(d,e){this.a=d
this.b=e},
aXz:function aXz(d){this.a=d},
aXA:function aXA(d){this.a=d},
aXB:function aXB(d){this.a=d},
aXC:function aXC(d){this.a=d},
GP:function GP(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
G3:function G3(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
JU:function JU(d){this.a=d},
aeB:function aeB(d){var _=this
_.w=d
_.x=!1
_.d=$
_.c=_.a=null},
aXR:function aXR(){},
aXS:function aXS(d,e){this.a=d
this.b=e},
aXT:function aXT(d,e){this.a=d
this.b=e},
aXU:function aXU(d,e){this.a=d
this.b=e},
aXV:function aXV(d,e){this.a=d
this.b=e},
aXW:function aXW(d){this.a=d},
aXQ:function aXQ(d,e){this.a=d
this.b=e},
aXY:function aXY(d,e){this.a=d
this.b=e},
aXO:function aXO(d,e){this.a=d
this.b=e},
aXX:function aXX(d,e){this.a=d
this.b=e},
aXP:function aXP(d,e,f){this.a=d
this.b=e
this.c=f},
aXZ:function aXZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aXN:function aXN(){},
aXM:function aXM(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aXL:function aXL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aXH:function aXH(d,e){this.a=d
this.b=e},
aXG:function aXG(d,e){this.a=d
this.b=e},
aXI:function aXI(d,e){this.a=d
this.b=e},
aXF:function aXF(d,e){this.a=d
this.b=e},
aXJ:function aXJ(d,e){this.a=d
this.b=e},
aXE:function aXE(d,e){this.a=d
this.b=e},
aXK:function aXK(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aXD:function aXD(d){this.a=d},
ads:function ads(d,e){this.c=d
this.a=e},
aVz:function aVz(){},
aVA:function aVA(){},
QZ:function QZ(d,e,f){this.c=d
this.d=e
this.a=f},
aUc:function aUc(d){this.a=d},
SE:function SE(d,e,f){this.c=d
this.d=e
this.a=f},
bne(){return new B.xY(null)},
bcz:function bcz(){},
xY:function xY(d){this.a=d},
auD:function auD(d){this.a=d},
auF:function auF(d){this.a=d},
auG:function auG(d,e){this.a=d
this.b=e},
auE:function auE(d){this.a=d},
bcG:function bcG(){},
bcE:function bcE(){},
bcK:function bcK(){},
bcD:function bcD(){},
r_:function r_(d,e){this.a=d
this.f=e},
bcd:function bcd(){},
beK:function beK(){},
bco:function bco(){},
bcC:function bcC(){},
qZ:function qZ(d,e){this.a=d
this.f=e},
bcB:function bcB(){},
qY:function qY(d,e){this.a=d
this.f=e},
bcA:function bcA(){},
bcF:function bcF(){}},D,H,F,I,K,E,G
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[3],B)
D=c[10]
H=c[9]
F=c[11]
I=c[6]
K=c[12]
E=c[7]
G=c[13]
B.aVr.prototype={
G(){return"_ChipVariant."+this.b}}
B.a14.prototype={
J(d){var w,v=null
A.B(d)
w=this.r
A.B(d)
return H.bhH(!1,v,C.eu,v,v,v,v,C.H,v,new B.aYS(d,!0,w,D.hi,v,v,v,v,v,v,v,v,v,!0,v,v,v,v,F.qp,v,v,v,v,v,v,v,v),v,D.aaX,v,v,v,v,v,v,!0,this.d,v,v,v,v,v,v,this.w,v,v,w,v,v,v,v,v,v,v,v,v)}}
B.aYS.prototype={
ghn(){var w,v=this,u=v.id
if(u===$){w=A.B(v.fr)
v.id!==$&&A.aK()
u=v.id=w.ax}return u},
ge0(d){var w
if(this.go===D.hi)w=0
else w=this.fx?1:0
return w},
gvc(){return 1},
gi9(){var w,v,u,t=this,s=t.k1
if(s===$){w=A.B(t.fr)
t.k1!==$&&A.aK()
s=t.k1=w.ok}w=s.as
if(w==null)w=null
else{if(t.fx)if(t.fy){v=t.ghn()
u=v.as
v=u==null?v.z:u}else{v=t.ghn()
u=v.rx
v=u==null?v.k3:u}else v=t.ghn().k3
v=w.bs(v)
w=v}return w},
gdl(d){return new A.bc(new B.aYT(this),x.a7)},
gcj(d){var w
if(this.go===D.hi)w=C.a0
else{w=this.ghn().x1
if(w==null)w=C.U}return w},
gcJ(){return C.a0},
gr7(){var w,v,u=this
if(u.fx)if(u.fy){w=u.ghn()
v=w.as
w=v==null?w.z:v}else w=u.ghn().b
else w=u.ghn().k3
return w},
gut(){var w,v,u=this
if(u.fx)if(u.fy){w=u.ghn()
v=w.as
w=v==null?w.z:v}else{w=u.ghn()
v=w.rx
w=v==null?w.k3:v}else w=u.ghn().k3
return w},
geE(){var w,v,u=this
if(u.go===D.hi&&!u.fy)if(u.fx){w=u.ghn()
v=w.to
if(v==null){v=w.u
w=v==null?w.k3:v}else w=v
w=new A.b0(w,1,C.Y,-1)}else{w=u.ghn().k3
w=new A.b0(A.aP(31,w.B()>>>16&255,w.B()>>>8&255,w.B()&255),1,C.Y,-1)}else w=F.rW
return w},
ghe(){var w,v,u=this,t=null
if(u.fx)if(u.fy){w=u.ghn()
v=w.as
w=v==null?w.z:v}else w=u.ghn().b
else w=u.ghn().k3
return new A.ej(18,t,t,t,t,w,t,t,t)},
gcM(d){return C.fU},
grL(){var w=this.gi9(),v=w==null?null:w.r
if(v==null)v=14
w=A.bz(this.fr,C.bg)
w=w==null?null:w.gcO()
w=A.pg(C.fT,C.f2,A.N((w==null?C.b0:w).b7(0,v)/14-1,0,1))
w.toString
return w}}
B.ahq.prototype={
J(d){var w,v=A.bz(d,C.bg)
v=v==null?null:v.gcO()
v=A.N((v==null?C.b0:v).b7(0,14)/14,1,2)
E.bp7(d)
v=A.ah(8,4,v-1)
v.toString
w=A.a([this.d,new A.iF(1,C.dt,this.c,null)],x.p)
return A.ar(w,C.G,C.y,C.aM,v,null)}}
B.agt.prototype={
aK(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.y
if(k==null)k=0
w=new B.b_H(l,e,d)
v=new B.b_J()
u=k/e.a
t=l.d
s=t==null?null:A.N(t,0,1)
if(s!=null){r=u>0?s+v.$2(s,u):0
if(r<1)w.$3$color$endFraction$startFraction(l.b,1,r)
v=l.x
if(v!=null&&v>0)new B.b_I(l,e,d).$0()
if(s>0)w.$3$color$endFraction$startFraction(l.c,s,0)
return}t=l.e
q=D.abH.az(0,t)
p=D.abv.az(0,t)
o=D.abu.az(0,t)
n=D.abt.az(0,t)
if(q<1-u){r=q>0?q+v.$2(q,u):0
w.$3$color$endFraction$startFraction(l.b,1,r)}if(q-p>0)w.$3$color$endFraction$startFraction(l.c,q,p)
if(p>u){r=o>0?o+v.$2(o,u):0
m=p<1?p-v.$2(1-p,u):1
w.$3$color$endFraction$startFraction(l.b,m,r)}if(o-n>0)w.$3$color$endFraction$startFraction(l.c,o,n)
if(n>u){m=n<1?n-v.$2(1-n,u):1
w.$3$color$endFraction$startFraction(l.b,m,0)}},
ew(d){var w=this
return!d.b.k(0,w.b)||!d.c.k(0,w.c)||d.d!=w.d||d.e!==w.e||d.f!==w.f||!J.c(d.r,w.r)||!J.c(d.w,w.w)||d.x!=w.x||d.y!=w.y}}
B.LF.prototype={
ai(){return new B.agu(null,null)}}
B.agu.prototype={
aG(){var w,v=this
v.ba()
w=A.cj(null,D.a7l,null,1,null,v)
v.d!==$&&A.b_()
v.d=w
v.AY()},
bd(d){this.bR(d)
this.AY()},
l(){var w=this.d
w===$&&A.b()
w.l()
this.amB()},
gpb(){var w,v=this
v.a.toString
v.c.DV(x.dr)
v.c.pF(x.gZ)
w=v.d
w===$&&A.b()
return w},
AY(){var w,v=this,u=v.a.c,t=u==null
if((t?null:A.N(u,0,1))==null){w=v.d
w===$&&A.b()
w=w.r
w=!(w!=null&&w.a!=null)}else w=!1
if(w){u=v.d
u===$&&A.b()
u.Dn(0)}else{if((t?null:A.N(u,0,1))!=null){u=v.d
u===$&&A.b()
u=u.r
u=u!=null&&u.a!=null}else u=!1
if(u){u=v.d
u===$&&A.b()
u.dc(0)}}},
ZC(d,e,f){var w,v,u,t,s,r,q,p,o=this,n=null,m=A.bhC(d)
o.a.toString
A.B(d)
switch(!0){case!0:w=new B.b_G(d,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
break
case!1:w=new B.b_F(d,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
break
default:w=n}v=o.a
v.toString
v=v.d
u=v==null?m.b:v
if(u==null)u=w.gxX()
t=o.a.y
s=m.f
if(s==null)s=w.f
v=o.a
v.toString
w=v.a1E(d,w.gdl(w))
v=o.a
r=v.c
q=r==null
p=new A.dr(new A.at(1/0,1/0,t,1/0),A.ht(n,n,n,new B.agt(u,w,q?n:A.N(r,0,1),e,f,s,n,n,n,n),C.ac),n)
if(s!=null)w=(q?n:A.N(r,0,1))==null
else w=!1
return v.ZF(w?A.oZ(s,p,C.ck):p,d)},
J(d){var w=this,v=d.aa(x.bp).w,u=w.a.c
if((u==null?null:A.N(u,0,1))!=null){u=w.gpb().x
u===$&&A.b()
return w.ZC(d,u,v)}return A.k2(w.gpb(),new B.b_K(w,v),null)}}
B.b_F.prototype={
gAC(){var w,v=this,u=v.CW
if(u===$){w=A.B(v.ch)
v.CW!==$&&A.aK()
u=v.CW=w.ax}return u},
gdl(d){return this.gAC().b},
gxX(){var w=this.gAC(),v=w.bf
return v==null?w.k2:v},
gCN(){return 4}}
B.b_G.prototype={
gAC(){var w,v=this,u=v.CW
if(u===$){w=A.B(v.ch)
v.CW!==$&&A.aK()
u=v.CW=w.ax}return u},
gdl(d){return this.gAC().b},
gxX(){var w=this.gAC(),v=w.Q
return v==null?w.y:v},
gCN(){return 4}}
B.W1.prototype={
l(){var w=this,v=w.c5$
if(v!=null)v.O(0,w.ghO())
w.c5$=null
w.aJ()},
cA(){this.dj()
this.dd()
this.hP()}}
B.b8v.prototype={
G(){return"_SwitchListTileType."+this.b}}
B.a9a.prototype={
J(d){var w,v,u,t,s,r,q,p=this,o=null
switch(0){case 0:w=new A.y4(!0,E.bqw(o,o,o,o,!1,C.aK,o,o,o,C.wi,o,o,p.d,o,o,o,o,o,o,o,o,p.c),o)
break}A.boD(d)
A:{v=new A.az(o,w)
break A}u=v.a
t=v.b
s=A.B(d)
r=E.bhY(d)
v=r.a
v=v==null?o:v.a_(A.aO(x.c1))
q=v
if(q==null)q=s.ax.y
return new B.a52(E.aCi(!1,o,o,o,!0,o,o,o,!1,o,u,o,o,o,o,new B.aQf(p),!1,q,o,o,o,o,o,p.id,t,o),o)}}
B.a6W.prototype={
f7(d){this.je(d)
d.r=d.x1=d.a=!0}}
B.aOv.prototype={
DX(d){var w=Math.max(0,d.w-24)/4,v=w/1.05
return new I.P1(4,v+8,w+8,v,w,A.wX(d.x))},
lB(d){return!1}}
B.a52.prototype={
bn(d){var w=new B.a6W(null,new A.bi(),A.aI(x.cn))
w.bm()
w.sc_(null)
return w}}
B.a5k.prototype={
mR(d){return new B.a5k(this.mU(d))},
gRX(){return!1},
gmQ(){return!1}}
B.jF.prototype={}
B.Jq.prototype={}
B.uw.prototype={
Eg(d,e,f){return this.agN(d,e,f)},
agN(d,e,f){var w=0,v=A.r(x.d7),u,t=2,s=[],r=this,q,p,o,n,m,l
var $async$Eg=A.n(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:m=r.d
if(m!=null){u=m.MG(d,e)
w=1
break}t=4
m=r.a.ax
m===$&&A.b()
o=x.N
w=7
return A.j(m.me("fee-reminder",A.a4(["school_id",f,"invoice_ids",e,"channels",d],o,x.aU)),$async$Eg)
case 7:q=h
m=x.cv
if(m.b(q.a)){m=J.ap1(m.a(q.a),new B.aux(),o,x.c)
u=new A.al(m,x.M)
w=1
break}u=D.bhR
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
p=A.U(l)
m=$.eB()
m=A.b4("fee-reminder invocation failed",m,"[REDACTED_JWT]")
o=$.eA()
A.b4(m,o,"Bearer [REDACTED]")
u=new A.a1(new A.ko("Could not dispatch reminders right now.",null),x.ez)
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.p(u,v)
case 2:return A.o(s.at(-1),v)}})
return A.q($async$Eg,v)},
Ir(d,e,f,g,h){return this.aL6(d,e,f,g,h)},
aL6(d,e,f,g,h){var w=0,v=A.r(x.b),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Ir=A.n(function(i,j){if(i===1){s.push(j)
w=t}for(;;)switch(w){case 0:n=r.d
if(n!=null){u=n.Iq(d,e,f,h)
w=1
break}t=4
n=x.N
w=7
return A.j(r.a.de("classes").iW(0,A.a4(["school_id",g,"name",C.n.b0(e),"section",C.n.b0(h).toUpperCase(),"academic_year",d,"room_number",C.n.b0(f)],n,n)).dG(0,"id").mC(0),$async$Ir)
case 7:q=j
n=J.E(q,"id")
n.toString
A.X(n)
u=new A.al(n,x.y)
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
n=A.U(m)
if(n instanceof A.iL){p=n
u=new A.a1(new A.jL(p.a,p.b),x.t)
w=1
break}else throw m
w=6
break
case 3:w=2
break
case 6:case 1:return A.p(u,v)
case 2:return A.o(s.at(-1),v)}})
return A.q($async$Ir,v)},
L8(d,e,f,g,h,i){var w=null,v=null
return this.aSN(d,e,f,g,h,i)},
aSN(d,e,f,a0,a1,a2){var w=0,v=A.r(x.b),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$L8=A.n(function(a3,a4){if(a3===1){s.push(a4)
w=t}for(;;)switch(w){case 0:j=null
i=null
h=r.d
if(h!=null){u=h.L7(d,e,f,a2)
w=1
break}t=4
h=r.a.de("notices")
o=C.n.b0(a2)
n=i
n=n==null?null:J.X8(n)
m=C.n.b0(e)
l=j
w=7
return A.j(h.iW(0,A.a4(["school_id",a1,"audience",d,"title",o,"title_hi",n,"body",m,"body_hi",l==null?null:J.X8(l),"priority",f,"published_by_user_id",a0,"is_active",!0],x.N,x.c)).dG(0,"id").mC(0),$async$L8)
case 7:q=a4
h=J.E(q,"id")
h.toString
A.X(h)
u=new A.al(h,x.y)
w=1
break
t=2
w=6
break
case 4:t=3
g=s.pop()
h=A.U(g)
if(h instanceof A.iL){p=h
u=new A.a1(new A.jL(p.a,p.b),x.t)
w=1
break}else throw g
w=6
break
case 3:w=2
break
case 6:case 1:return A.p(u,v)
case 2:return A.o(s.at(-1),v)}})
return A.q($async$L8,v)},
J5(d){return this.aMO(d)},
aMO(i8){var w=0,v=A.r(x.eJ),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7
var $async$J5=A.n(function(i9,j0){if(i9===1){s.push(j0)
w=t}for(;;)switch(w){case 0:i6=r.d
if(i6!=null){u=i6.J6()
w=1
break}t=4
q=C.l.gR(new A.b7(Date.now(),0,!1).fY().split("T"))
p=new A.b7(Date.now(),0,!1)
o=A.bC(A.bJ(p),A.bP(p),1,0,0,0,0).kc().fY()
i6=r.a
g3=i6.de("students").dG(0,"id, class_id").d0("school_id",i8).d0("is_active",!0)
g4=i6.de("staff").dG(0,"id, display_name, department, is_active, staff_class_assignments(class_id)").d0("school_id",i8).d0("is_active",!0)
g5=i6.de("attendance").dG(0,"student_id, class_id, status").d0("school_id",i8).d0("attendance_date",q)
g6=i6.de("fees_invoices").dG(0,"id, invoice_number, amount_paise, discount_paise, late_fee_paise, paid_amount_paise, due_date, status, students(first_name, last_name, classes(name, section))").d0("school_id",i8).rT(0,"due_date").kL(100)
g7=i6.de("payments").dG(0,"amount_paise, paid_at, status, webhook_verified").d0("school_id",i8).d0("webhook_verified",!0)
g7=A.rI(g7.zR(g7.HP("paid_at","gte."+A.k(o))),g7.$ti.c).kL(500)
g8=i6.de("classes").dG(0,"id, name, section, room_number, staff!classes_class_teacher_fk(display_name)").d0("school_id",i8).d0("is_active",!0).rT(0,"name").rT(0,"section")
g9=i6.de("exam_results").dG(0,"class_id, marks_obtained, max_marks, classes(name, section)").d0("school_id",i8).kL(500)
h0=i6.de("notices").dG(0,"id, title, body, audience, priority, published_at").d0("school_id",i8)
h1=h0.HP("audience","neq.class_specific")
w=7
return A.j(A.jd(A.a([g3,g4,g5,g6,g7,g8,g9,A.rI(h0.zR(h1),h0.$ti.c).kO(0,"published_at",!1).kL(20),i6.de("audit_logs").dG(0,"id, action, table_name, actor_role, created_at, new_values").d0("school_id",i8).kO(0,"created_at",!1).kL(30),i6.de("notes_homework").dG(0,"created_by_staff_id, created_at").d0("school_id",i8).kL(200)],x.gn),x.fO),$async$J5)
case 7:n=j0
m=J.E(n,0)
l=J.E(n,1)
k=J.E(n,2)
j=J.E(n,3)
i=J.E(n,4)
h=J.E(n,5)
g=J.E(n,6)
f=J.E(n,7)
e=J.E(n,8)
d=J.E(n,9)
i6=x.N
a0=A.aO(i6)
a1=A.x(i6,x.cq)
g3=x.S
a2=A.x(i6,g3)
for(g4=J.aj(k);g4.p();){a3=g4.gI(g4)
a4=A.S(J.E(a3,"student_id"))
a5=A.S(J.E(a3,"class_id"))
a6=A.S(J.E(a3,"status"))
if(a4!=null)g5=J.c(a6,"present")||J.c(a6,"late")
else g5=!1
if(g5){J.ce(a0,a4)
if(a5!=null)J.lB(a1,a5,new B.aur()).C(0,a4)}else if(J.c(a6,"absent")&&a5!=null){g5=J.E(a2,a5)
if(g5==null)g5=0
J.dv(a2,a5,g5+1)}}a7=A.x(i6,g3)
for(g4=J.aj(m);g4.p();){a8=g4.gI(g4)
a9=A.S(J.E(a8,"class_id"))
if(a9!=null){g5=J.E(a7,a9)
if(g5==null)g5=0
J.dv(a7,a9,g5+1)}}b0=0
b1=0
b2=A.a([],x.k)
for(g4=J.aj(j),g5=x.h;g4.p();){b3=g4.gI(g4)
g6=A.e4(J.E(b3,"amount_paise"))
h2=g6==null?null:C.p.c1(g6)
b4=h2==null?0:h2
g6=A.e4(J.E(b3,"discount_paise"))
h3=g6==null?null:C.p.c1(g6)
b5=h3==null?0:h3
g6=A.e4(J.E(b3,"late_fee_paise"))
h4=g6==null?null:C.p.c1(g6)
b6=h4==null?0:h4
g6=A.e4(J.E(b3,"paid_amount_paise"))
h5=g6==null?null:C.p.c1(g6)
b7=h5==null?0:h5
b1+=b7
b8=b4-b5+b6-b7
if(b8>0&&!J.c(J.E(b3,"status"),"paid")&&!J.c(J.E(b3,"status"),"waived")){b0+=b8
g6=J.E(b3,"due_date")
g6.toString
b9=A.dA(A.X(g6))
g6=p
g7=b9
g8=g6.a
g9=g7.a
c0=C.q.c2(g6.b-g7.b+1000*(g8-g9),864e8)
c1=g5.a(J.E(b3,"students"))
g9=c1
c2=g5.a(g9==null?null:J.E(g9,"classes"))
g6=J.E(b3,"id")
g6.toString
A.X(g6)
if(c1!=null){g7=J.E(c1,"first_name")
g7=A.k(g7==null?"":g7)
g8=J.E(c1,"last_name")
g7=C.n.b0(g7+" "+A.k(g8==null?"":g8))}else g7="Student"
if(c2!=null){g8=J.E(c2,"name")
g8=A.k(g8==null?"":g8)
g9=J.E(c2,"section")
g8=g8+" \u2013 "+A.k(g9==null?"":g9)}else g8="-"
g9=c0<0?0:c0
J.ce(b2,new A.hd(g6,g7,g8,"Registered Guardian",b8,g9,null))}}c3=0
c4=0
for(g4=J.aj(i);g4.p();){c5=g4.gI(g4)
g6=A.e4(J.E(c5,"amount_paise"))
b4=g6==null?null:C.p.c1(g6)
c6=b4==null?0:b4
c4+=c6
if(J.E(c5,"paid_at")!=null){g6=J.E(c5,"paid_at")
g6.toString
h6=A.dA(A.X(g6)).fo()}else h6=null
c7=h6
if(c7!=null&&A.bJ(c7)===A.bJ(p)&&A.bP(c7)===A.bP(p)&&A.cR(c7)===A.cR(p))c3+=c6}c8=A.a([],x.z)
c9=A.a([],x.V)
for(g4=J.aj(h);g4.p();){d0=g4.gI(g4)
g6=J.E(d0,"id")
g6.toString
d1=A.X(g6)
h7=A.S(J.E(d0,"name"))
d2=h7==null?"Class":h7
h8=A.S(J.E(d0,"section"))
d3=h8==null?"A":h8
h9=J.E(a7,d1)
d4=h9==null?0:h9
g6=J.E(a1,d1)
i0=g6==null?null:g6.gq(g6)
d5=i0==null?0:i0
d6=J.c(d4,0)?100:d5/d4*100
d7=g5.a(J.E(d0,"staff"))
g6=d7
i1=A.S(g6==null?null:J.E(g6,"display_name"))
d8=i1==null?"Assigned Faculty":i1
g6=A.S(J.E(d0,"room_number"))
if(g6==null)g6="Room"
J.ce(c8,new A.jQ(d2,d3,g6,d8,d4,36))
g6=A.b4(d2,"Class ","")
g6=A.b4(g6,"Grade ","")
g7=J.E(a2,d1)
if(g7==null)g7=0
J.ce(c9,new A.fC(g6,d3,d6,g7,d8))}d9=A.x(i6,g3)
for(g3=J.aj(d);g3.p();){e0=g3.gI(g3)
e1=A.S(J.E(e0,"created_by_staff_id"))
if(e1!=null){g4=J.E(d9,e1)
if(g4==null)g4=0
J.dv(d9,e1,g4+1)}}e2=A.a([],x.X)
for(g3=J.aj(l);g3.p();){e3=g3.gI(g3)
J.ce(e2,new B.aus(e3,d9).$0())}e4=e2
e5=A.x(i6,x.dg)
for(e2=J.aj(g);e2.p();){e6=e2.gI(e2)
e7=g5.a(J.E(e6,"classes"))
if(e7!=null){i6=J.E(e7,"name")
i6=A.k(i6==null?"Class":i6)
g3=J.E(e7,"section")
i2=i6+" \u2013 "+A.k(g3==null?"":g3)}else i2="Class"
e8=i2
i6=A.e4(J.E(e6,"marks_obtained"))
i3=i6==null?null:i6
e9=i3==null?0:i3
i6=A.e4(J.E(e6,"max_marks"))
i4=i6==null?null:i6
f0=i4==null?100:i4
f1=J.c(f0,0)?0:e9/f0*100
J.ce(J.lB(e5,e8,new B.aut()),f1)}f2=A.a([],x.I)
for(e2=e5,e2=new A.di(e2,A.m(e2).i("di<1,2>")).gac(0);e2.p();){i6=e2.d
i6.toString
f3=i6
J.ce(f2,new B.auu(f3).$0())}f4=f2
f5=A.a([],x.Z)
for(e2=J.aj(f);e2.p();){f6=e2.gI(e2)
f2=J.E(f6,"id")
f2.toString
A.X(f2)
f2=J.E(f6,"title")
f2.toString
A.X(f2)
i6=A.S(J.E(f6,"body"))
if(i6==null)i6=""
g3=A.S(J.E(f6,"audience"))
if(g3==null)g3="all"
A.S(J.E(f6,"priority"))
g4=J.E(f6,"published_at")
g4.toString
A.dA(A.X(g4)).fo()
J.ce(f5,new A.kT(f2,i6,g3,J.bR(m)+J.bR(l)))}f7=f5
f8=A.a([],x.j)
for(e2=J.aj(e);e2.p();){f9=e2.gI(e2)
J.ce(f8,new B.auv(f9).$0())}g0=f8
e2=b2
g1=new A.nU(J.bR(m),a0.a,J.bR(l),J.bR(l),c3,c4,b1,b0,new A.aW(e2,new B.auw(),A.a3(e2).i("aW<1>")).gq(0),J.bR(b2))
u=new A.al(new A.pb(g1,b2,c9,e4,f4,c8,f7,g0),x.aj)
w=1
break
t=2
w=6
break
case 4:t=3
i7=s.pop()
g2=A.U(i7)
e2=$.eB()
e2=A.b4("fetchDashboardData failed",e2,"[REDACTED_JWT]")
f2=$.eA()
A.b4(e2,f2,"Bearer [REDACTED]")
u=new A.a1(new A.f9("Unable to load executive analytics.",null),x.a4)
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.p(u,v)
case 2:return A.o(s.at(-1),v)}})
return A.q($async$J5,v)}}
B.km.prototype={}
B.rK.prototype={
adC(d,e,f,g){var w,v,u,t,s,r,q,p=A.a([],x.e)
for(w=f.length,v=0;v<w;++v){u=f[v]
t=Date.now()
s=u.a
r=e?"Alumni":g
q=e?"Graduated":"Promoted"
p.push(new B.km("pr-"+1000*t+"-"+s,u.b,s,d,r,q,"2026-27 -> 2027-28"))}p=A.a9(p,x.aC)
C.l.M(p,this.f)
this.sbN(0,p)},
aUW(d){var w=J.lC(this.f,new B.aIz(d))
w=A.a9(w,w.$ti.i("z.E"))
this.sbN(0,w)}}
B.a0q.prototype={
mT(a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=A.bL(a5),d=A.B(a5).ok,a0=a6.aw($.dq(),x.T)===C.aR,a1=a6.aw($.bl9(),x.P),a2=a6.aw($.blv(),x.B),a3=a6.aw($.bla(),x.C),a4=a0?"\u0936\u0948\u0915\u094d\u0937\u0923\u093f\u0915 \u090f\u0935\u0902 \u0938\u094d\u091f\u093e\u092b \u0928\u093f\u0917\u0930\u093e\u0928\u0940":"Academic & Staff"
a4=A.nK(f,f,A.A(a4,f,f,f,d.r,f,f,f),16)
w=a0?"\u0915\u0915\u094d\u0937\u093e\u0935\u093e\u0930 \u0909\u092a\u0938\u094d\u0925\u093f\u0924\u093f \u0939\u0940\u091f\u092e\u0948\u092a":"Class attendance heatmap"
v=a0?"\u0935\u093f\u0935\u0930\u0923 \u0926\u0947\u0916\u0928\u0947 \u0939\u0947\u0924\u0941 \u0915\u093f\u0938\u0940 \u092d\u0940 \u0915\u0915\u094d\u0937\u093e \u092a\u0930 \u091f\u0948\u092a \u0915\u0930\u0947\u0902":"Tap any section for absent count & class teacher"
u=A.e1(f,f,16,I.bnQ(f,C.aK,D.a2u,new B.auj(a1,e,d),J.bR(a1),f,D.b9y,!0),!1,f,f,C.aG)
t=a0?"\u0936\u093f\u0915\u094d\u0937\u0915 \u092a\u093e\u0920\u094d\u092f\u0915\u094d\u0930\u092e \u090f\u0935\u0902 \u0917\u0943\u0939\u0915\u093e\u0930\u094d\u092f \u091f\u094d\u0930\u0948\u0915\u0930":"Teacher syllabus & upload tracker"
s=x.p
t=A.a([new H.fs(w,v,f,f),C.am,u,C.eI,new H.fs(t,f,f,f),C.am],s)
for(w=J.aj(a2),v=x.R,u=x.W,r=e.ch,q=e.db,p=d.Q,o=e.Q,n=d.x,m=e.r;w.p();){l=w.gI(w)
k=l.b
k=A.as(A.a([A.A(k,f,f,f,n==null?f:n.bs(o),f,f,f),A.A(l.c+" \xb7 "+l.e+" uploads this week \xb7 "+l.f,f,f,f,p,f,f,f)],s),C.a6,f,C.y,C.z)
j=l.r
if(j)i=a0?"\u0938\u0939\u0940 \u0917\u0924\u093f":"ON TRACK"
else i=a0?"\u092a\u093f\u091b\u0921\u093c\u093e":"LAGGING"
h=j?C.dg:C.fe
h=A.ar(A.a([new A.eG(1,C.bF,k,f),new A.eN(i,h,f,!1,f)],s),C.G,C.y,C.z,0,f)
i=new A.aZ(99,99)
l=l.d
k=j?m:r
j=C.p.ae(l,0)
g=u.a(A.B(a5).c.h(0,A.bN(v)))
if(g==null)e=A.B(a5).ax.a===C.ay?C.k0:C.k1
else e=g
C.l.M(t,A.a([new A.fO(A.as(A.a([h,F.bS,A.ar(A.a([new A.eG(1,C.bF,new A.Cf(new A.cY(i,i,i,i),C.ck,new B.LF(6,l/100,q,k,f,f,f,f),f),f),F.ce,A.A(j+"%",f,f,f,new A.M(!0,e.Q,f,"Nunito",C.cu,f,13,C.an,f,-0.5,f,f,1.12,f,f,f,f,f,f,f,f,f,f,C.cO,f,f),f,f,f)],s),C.G,C.y,C.z,0,f)],s),C.a6,f,C.y,C.z),F.e2,f,f,!1,f,f,16,f),C.by],s))}t.push(C.eI)
w=a0?"\u0915\u0915\u094d\u0937\u093e\u0935\u093e\u0930 \u092a\u0930\u0940\u0915\u094d\u0937\u093e \u092a\u094d\u0930\u0926\u0930\u094d\u0936\u0928 \u0924\u0941\u0932\u0928\u093e":"Exam performance across classes"
t.push(new H.fs(w,a0?"\u092e\u093f\u0921-\u091f\u0930\u094d\u092e \u0914\u0938\u0924 \u092a\u094d\u0930\u0924\u093f\u0936\u0924":"Mid-Term average % & pass rate",f,f))
t.push(C.am)
w=A.a([],x.aN)
for(v=J.aj(a3);v.p();){u=v.gI(v)
w.push(new E.BM(u.a,u.b,C.p.ae(u.c,0)+"% pass"))}t.push(A.e1(f,f,16,E.blV(w),!1,f,f,C.aG))
t.push(C.eI)
w=a0?"\u0915\u0948\u0902\u092a\u0938 \u092e\u0949\u0921\u094d\u092f\u0942\u0932 \u090f\u0935\u0902 \u0905\u092d\u093f\u0932\u0947\u0916":"Campus Modules & Records"
t.push(new H.fs(w,a0?"\u092a\u0941\u0938\u094d\u0924\u0915\u093e\u0932\u092f, \u091b\u093e\u0924\u094d\u0930\u093e\u0935\u093e\u0938, \u092a\u0926\u094b\u0928\u094d\u0928\u0924\u093f, \u092c\u094d\u0930\u0949\u0921\u0936\u0940\u091f \u0914\u0930 \u092a\u0930\u093f\u0923\u093e\u092e \u092a\u093f\u0928":"Library, Dormitories, Promotions, Tabulation Broadsheet & Result PINs",f,f))
t.push(C.am)
w=E.u4(D.aaM,A.A(a0?"\u092a\u0941\u0938\u094d\u0924\u0915\u093e\u0932\u092f":"Library & Books",f,f,f,f,f,f,f),new B.auk(a5,a6))
v=E.u4(D.abh,A.A(a0?"\u091b\u093e\u0924\u094d\u0930\u093e\u0935\u093e\u0938":"Hostels & Dorms",f,f,f,f,f,f,f),new B.aul(a5,a6))
u=E.u4(D.ab5,A.A(a0?"\u092a\u0926\u094b\u0928\u094d\u0928\u0924\u093f / \u0938\u094d\u0928\u093e\u0924\u0915":"Promotions & Alumni",f,f,f,f,f,f,f),new B.aum(a5,a6))
r=E.u4(K.Cc,A.A(a0?"\u0938\u093e\u0930\u0923\u0940\u092f\u0928 \u090f\u0935\u0902 \u0915\u094c\u0936\u0932":"Tabulation & Skills",f,f,f,f,f,f,f),new B.aun(a5,a6))
t.push(H.aST(A.a([w,v,u,r,E.u4(D.abe,A.A(a0?"\u092a\u0930\u093f\u0923\u093e\u092e \u092a\u093f\u0928":"Result PINs",f,f,f,f,f,f,f),new B.auo(a5,a6))],s),10,10))
return A.hh(a4,f,A.fr(!0,A.cL(new A.dr(F.dH,H.hf(t,f,f,F.iF,f,!1),f),f,f),C.aN,!0),f,!1)}}
B.FR.prototype={
G(){return"_ControlSection."+this.b}}
B.JS.prototype={
ai(){var w=$.aw()
return new B.aez(D.y4,new A.dQ(C.bI,w),new A.dQ(C.bI,w))}}
B.aez.prototype={
l(){var w=this.z,v=$.aw()
w.a0$=v
w.Z$=0
w=this.Q
w.a0$=v
w.Z$=0
this.aJ()},
J(d){var w,v,u,t,s,r,q=this,p=null,o=q.gbk().aw($.dq(),x.T)===C.aR,n=o?"\u0935\u093f\u0926\u094d\u092f\u093e\u0932\u092f \u0928\u093f\u092f\u0902\u0924\u094d\u0930\u0923 \u0915\u0915\u094d\u0937":"School Control Panel"
n=A.nK(p,p,A.A(n,p,p,p,A.B(d).ok.r,p,p,p),16)
w=o?"\u0915\u0915\u094d\u0937\u093e\u090f\u0901":"Classes"
v=q.w
u=o?"CSV \u0911\u0928\u092c\u094b\u0930\u094d\u0921\u093f\u0902\u0917":"Users / CSV"
t=o?"\u092a\u094d\u0930\u0938\u093e\u0930\u0923":"Broadcasts"
s=o?"\u0911\u0921\u093f\u091f \u0932\u0949\u0917":"Audit Log"
r=x.p
v=A.vX(A.ar(A.a([new B.nx(w,v===D.y4,new B.aXn(q),p),new B.nx(u,v===D.ZC,new B.aXo(q),p),new B.nx(t,v===D.ZD,new B.aXp(q),p),new B.nx(s,v===D.ZE,new B.aXq(q),p)],r),C.G,C.y,C.z,0,p),F.n7,C.bD)
switch(q.w.a){case 0:w=q.aoV(o)
break
case 1:w=q.aoW(o)
break
case 2:w=q.aoT(o)
break
case 3:w=q.aoR(o)
break
default:w=p}return A.hh(n,p,A.fr(!0,A.cL(new A.dr(F.dH,A.as(A.a([v,A.aX(A.BC(w,C.iC,A.HA(),C.cZ,A.HB()),1)],r),C.G,p,C.y,C.z),p),p,p),C.aN,!0),p,!1)},
aoV(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.gbk().aw($.bfm(),x.a),g=j.c
g.toString
w=A.bL(g)
g=d?"\u0928\u0908 \u0915\u0915\u094d\u0937\u093e / \u0938\u0947\u0915\u094d\u0936\u0928 \u091c\u094b\u0921\u093c\u0947\u0902":"Create class / section"
v=x.p
g=A.a([new A.dO(g,new B.aXc(j,d),!1,G.BX,!0,i),C.b3],v)
for(u=J.aj(h),t=w.y,s=w.r,r=x.R,q=x.W;u.p();){p=u.gI(u)
o=new A.aZ(10,10)
n=p.c
m=j.c
m.toString
if(q.a(A.B(m).c.h(0,A.bN(r)))==null)A.B(m)
o=A.aQ(C.au,A.A(n,i,i,i,new A.M(!0,s,i,"Nunito",C.cu,i,16,C.an,i,-0.5,i,i,1.12,i,i,i,i,i,i,i,i,i,i,C.cO,i,i),i,i,i),C.H,i,i,new A.aE(t,i,i,new A.cY(o,o,o,o),i,i,C.V),i,42,i,i,i,i,42)
m=p.b
l=j.c
l.toString
l=A.A(m+" \u2013 "+n,i,i,i,A.B(l).ok.w,i,i,i)
n=p.d
m=p.e
k=j.c
k.toString
k=A.as(A.a([l,A.A(n+" \xb7 "+m,i,i,i,A.B(k).ok.Q,i,i,i)],v),C.a6,i,C.y,C.z)
m=p.f
n=j.c
n.toString
n=A.A(""+m+" students",i,i,i,A.B(n).ok.as,i,i,i)
p=p.r
m=j.c
m.toString
C.l.M(g,A.a([new A.fO(A.ar(A.a([o,C.cf,new A.eG(1,C.bF,k,i),A.as(A.a([n,A.A(""+p+" periods/wk",i,i,i,A.B(m).ok.Q,i,i,i)],v),C.e_,i,C.y,C.z)],v),C.G,C.y,C.z,0,i),F.e2,i,i,!1,i,i,16,i),C.by],v))}return H.hf(g,i,D.bpf,C.aG,i,!1)},
aoW(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.c
j.toString
w=A.bL(j)
j=l.c
j.toString
v=A.B(j).ok
j=d?"\u092c\u0932\u094d\u0915 \u0909\u092a\u092f\u094b\u0917\u0915\u0930\u094d\u0924\u093e CSV \u0906\u092f\u093e\u0924":"Bulk Student & Staff CSV import"
j=A.A(j,k,k,k,v.r,k,k,k)
u=v.Q
t=A.A("Required columns: full_name, email, phone, role, class_section",k,k,k,u,k,k,k)
s=d?"CSV \u092b\u093c\u093e\u0907\u0932 \u091a\u0941\u0928\u0947\u0902":"Pick CSV file"
r=x.p
s=A.a([j,F.dC,t,C.b3,new A.dO(s,new B.aXf(l),!1,K.BS,!0,k)],r)
j=l.y
if(j!=null){j=A.a([C.b3,A.ar(A.a([new A.eN(""+j.a.length+" VALID",C.dg,k,!1,k),C.bc,new A.eN(""+j.b.length+" ERRORS",C.fC,k,!1,k)],r),C.G,C.y,C.z,0,k),F.bS],r)
for(t=l.y.b,q=t.length,p=w.cx,o=0;o<t.length;t.length===q||(0,A.F)(t),++o){n=t[o]
m=u==null?k:u.bs(p)
j.push(A.A("\u2022 "+n,k,k,k,m,k,k,k))}j.push(C.b8)
j.push(new A.nb("Import "+l.y.a.length+" verified accounts",new B.aXg(l),k,!0,k))
C.l.M(s,j)}return H.hf(A.a([A.e1(k,k,16,A.as(s,C.aS,k,C.y,C.z),!1,k,k,C.c3)],r),k,D.bpg,C.aG,k,!1)},
aoT(d){var w,v,u,t,s,r,q=this,p=null,o=q.gbk().aw($.bfl(),x.U),n=q.c
n.toString
w=A.B(n).ok
n=x.N
v=x.p
n=A.a([A.e1(p,p,16,A.as(A.a([A.ar(A.a([A.aX(I.y1(D.abn,D.aWH,new B.aX9(q),q.as,n),1),F.ce,A.aX(I.y1(D.abp,K.JG,new B.aXa(q),q.at,n),1)],v),C.G,C.y,C.z,0,p),C.am,A.iM(p,q.z,"e.g., School Holiday Notice",p,p,p,"Broadcast title",!1,p,p,p,p,p,p),F.bS,A.iM(p,q.Q,"Delivered instantly across selected APKs",p,p,p,"Message",!1,p,p,p,p,p,p),C.b8,new A.dO("Broadcast notice now",new B.aXb(q),!1,F.nw,!0,p)],v),C.aS,p,C.y,C.z),!1,p,p,C.aG),C.jC],v)
for(u=J.aj(o),t=w.Q,s=w.w;u.p();){r=u.gI(u)
C.l.M(n,A.a([new A.fO(A.as(A.a([A.ar(A.a([new A.eN(r.d.toUpperCase(),C.eJ,p,!1,p),F.ei,A.A(""+r.r+" reached",p,p,p,t,p,p,p)],v),C.G,C.y,C.z,0,p),F.dC,A.A(r.b,p,p,p,s,p,p,p),A.A(r.c,p,p,p,t,p,p,p)],v),C.a6,p,C.y,C.z),F.e2,p,p,!1,p,p,16,p),C.by],v))}return H.hf(n,p,D.bpe,C.aG,p,!1)},
aoR(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gbk().aw($.bld(),x.v),f=i.c
f.toString
w=A.bL(f)
f=i.c
f.toString
v=A.B(f).ok
if(i.x==null)u=g
else{f=J.lC(g,new B.aX1(i))
u=A.a9(f,f.$ti.i("z.E"))}f=i.x
t=x.p
f=A.a([A.vX(A.ar(A.a([new B.nx("All",f==null,new B.aX2(i),h),new B.nx("Auth/RBAC",f==="auth",new B.aX3(i),h),new B.nx("Payments",f==="payments",new B.aX4(i),h),new B.nx("Attendance",f==="attendance",new B.aX5(i),h),new B.nx("Marks",f==="exam_results",new B.aX6(i),h)],t),C.G,C.y,C.z,0,h),h,C.bD),C.am],t)
for(s=J.aj(u),r=w.Q,q=v.z,p=v.ax,o=v.Q;s.p();){n=s.gI(s)
m=n.b
if(m==="PAYMENT_VERIFIED")l=C.dg
else l=m==="LOGIN"?C.fC:C.eJ
k=A.A(n.c+" \xb7 "+n.d,h,h,h,p,h,h,h)
j=A.nT("d MMM, h:mm a",h).es(n.r)
m=A.ar(A.a([new A.eN(m,l,h,!1,h),C.bc,k,F.ei,A.A(j,h,h,h,p==null?h:p.Im(C.cO),h,h,h)],t),C.G,C.y,C.z,0,h)
l=n.e
m=A.a([m,F.dC,A.A(l,h,h,h,q==null?h:q.bs(r),h,h,h)],t)
n=n.f
l=J.a5(n)
if(l.gcn(n))C.l.M(m,A.a([C.dB,A.A("Modified: "+l.bS(n,", "),h,h,h,o,h,h,h)],t))
C.l.M(f,A.a([new A.fO(A.as(m,C.a6,h,C.y,C.z),F.e2,h,h,!1,h,h,16,h),C.by],t))}return H.hf(f,h,D.bpd,C.aG,h,!1)},
aBc(d,e){var w=$.aw()
H.k1(A.bL(d).b,new B.aXi(this,new A.dQ(new A.d7("Class 8",C.dV,C.bJ),w),new A.dQ(new A.d7("C",C.dV,C.bJ),w),new A.dQ(new A.d7("Room 112",C.dV,C.bJ),w),d),d,!0,F.eH,!1,x.H)}}
B.nx.prototype={
J(d){var w=null,v=A.bL(d),u=this.d,t=u?v.r:v.b,s=A.bg(8),r=A.cO(u?v.r:v.e,1),q=A.B(d).ok.at
if(q==null)u=w
else{q=q.bs(u?v.z:v.as)
u=q}return new A.b2(G.n4,A.jI(w,A.aQ(w,A.A(this.c,w,w,w,u,w,w,w),C.H,w,w,new A.aE(t,w,r,s,w,w,C.V),w,w,w,G.AX,w,w,w),C.aK,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,this.e,w,w,w,w,w,w),w)}}
B.oE.prototype={
G(){return"_RevenueWindow."+this.b}}
B.JT.prototype={
ai(){return new B.aeA(D.a__)}}
B.aeA.prototype={
a0Y(d){var w=d/100
if(w>=1e7)return"\u20b9"+C.p.ae(w/1e7,2)+" Cr"
if(w>=1e5)return"\u20b9"+C.p.ae(w/1e5,2)+" L"
return E.bhm(0,"en_IN","\u20b9").es(w)},
J(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="Executive",a1=A.bL(a6),a2=A.B(a6).ok,a3=e.gbk(),a4=a3.aw($.dq(),x.T)===C.aR,a5=a3.aw($.HW(),x.E)
switch(e.w.a){case 0:a3=a5.e
break
case 1:a3=a5.f
break
case 2:a3=a5.r
break
default:a3=d}w=A.B(a6).ax.a===C.ay
v=A.aQ(d,D.aaR,C.H,d,d,new A.aE(d,d,A.cO(C.mK,1.1),d,d,F.v8,C.bA),d,44,d,d,d,d,44)
u=a4?"\u0928\u093f\u0926\u0947\u0936\u0915":a0
u=H.Kc(21,a4?"\u0915\u0902\u0938\u094b\u0932":"Console",u)
t=a4?"\u0926\u093f\u0932\u094d\u0932\u0940 \u092a\u092c\u094d\u0932\u093f\u0915 \u090f\u0915\u0947\u0921\u092e\u0940 \xb7 2026-27":"Delhi Public Academy \xb7 2026-27"
s=a2.Q
r=s==null
q=x.p
t=A.aX(A.as(A.a([u,F.dS,A.A(t,d,d,d,r?d:s.bs(a1.as),d,d,d)],q),C.a6,d,C.y,C.z),1)
u=a4?"EN":"\u0939\u093f"
p=a2.at
o=p==null
u=A.A(u,d,d,d,o?d:p.dP(a1.Q,C.an),d,d,d)
n=w?F.nA:F.nz
m=a1.Q
n=A.ar(A.a([v,C.cf,t,C.df,new B.G3(new B.aXs(e),"Toggle language",u,d),C.df,new B.G3(new B.aXt(e,a6),"Toggle theme",A.c8(n,m,d,18),d),C.df,new B.G3(new B.aXu(e),"Sign out",A.c8(F.kN,m,d,17),d)],q),C.G,C.y,C.z,0,d)
u=A.aQ(d,d,C.H,d,d,new A.aE(C.aq,d,d,d,d,d,C.bA),d,8,d,d,d,d,8)
v=a5.x
t=""+v
t=a4?"\u0938\u092d\u0940 \u092a\u0930\u093f\u0938\u0930 \u0930\u0940\u092f\u0932-\u091f\u093e\u0907\u092e \u0938\u093f\u0902\u0915 \xb7 "+t+" \u0938\u0915\u094d\u0930\u093f\u092f \u0905\u0932\u0930\u094d\u091f":"Campus synced live \xb7 "+t+" active alerts"
t=A.aX(A.A(t,1,C.ak,d,o?d:p.dP(C.K,C.c4),d,d,d),1)
l=A.bg(999)
k=a4?"\u0932\u093e\u0907\u0935":"LIVE"
j=a2.ax
i=j==null
u=A.ar(A.a([u,F.ce,t,C.bc,A.aQ(d,A.A(k,d,d,d,i?d:j.nV(C.az,10,C.an,0.5),d,d,d),C.H,d,d,new A.aE(C.aq,d,d,l,d,d,C.V),d,d,d,F.kH,d,d,d)],q),C.G,C.y,C.z,0,d)
t=a5.a
l=t===0?0:a5.b/t*100
k=w?C.aq:C.az
l=E.Xr(k,l,104,9,a4?"\u091b\u093e\u0924\u094d\u0930":"Students")
t=A.A(""+a5.b+" / "+t,d,d,d,A.hq(a6,d,15,C.an),d,d,d)
t=A.aX(A.as(A.a([l,F.bS,t,A.A(a4?"\u0906\u091c \u0909\u092a\u0938\u094d\u0925\u093f\u0924":"Present today",d,d,d,s,d,d,d)],q),C.G,d,C.y,C.z),1)
l=a1.e
k=A.aQ(d,d,C.H,l,d,d,d,116,d,d,d,d,1)
h=a5.c
g=h===0?0:a5.d/h*100
f=a4?"\u0938\u094d\u091f\u093e\u092b":"Staff"
f=E.Xr(a1.ax,g,104,9,f)
h=A.A(""+a5.d+" / "+h,d,d,d,A.hq(a6,d,15,C.an),d,d,d)
t=A.e1(d,d,24,A.ar(A.a([t,k,A.aX(A.as(A.a([f,F.bS,h,A.A(a4?"\u0938\u0915\u094d\u0930\u093f\u092f \u0936\u093f\u0915\u094d\u0937\u0915":"On campus",d,d,d,s,d,d,d)],q),C.G,d,C.y,C.z),1)],q),C.G,C.y,C.z,0,d),!0,d,d,C.c3)
k=a4?"\u092c\u0915\u093e\u092f\u093e \u0930\u093e\u0936\u093f":"Pending dues"
k=A.aX(A.A(k,1,C.ak,d,o?d:p.dP(a1.as,C.c4),d,d,d),1)
h=w?a1.d:C.zD
l=A.cO(w?l:D.a56,1)
l=A.ar(A.a([k,A.aQ(d,A.c8(G.BK,w?C.aq:D.a3C,d,17),C.H,d,d,new A.aE(h,d,l,d,d,d,C.bA),d,34,d,d,d,d,34)],q),C.G,C.y,C.z,0,d)
m=A.A(e.a0Y(a5.w),1,C.ak,d,A.hq(a6,m,22,C.an),d,d,d)
k=a4?"\u092c\u0915\u093e\u092f\u0947\u0926\u093e\u0930 \u0916\u093e\u0924\u0947":"accounts"
h=r?d:s.bs(a1.at)
h=A.aX(A.e1(d,d,22,A.as(A.a([l,C.am,m,F.ha,A.A(""+a5.y+" "+k,1,C.ak,d,h,d,d,d)],q),C.a6,d,C.y,C.z),!0,d,new B.aXv(e),C.aG),1)
m=a4?"\u0938\u0915\u094d\u0930\u093f\u092f \u0905\u0932\u0930\u094d\u091f":"Active alerts"
m=A.ar(A.a([A.aX(A.A(m,1,C.ak,d,o?d:p.dP(C.K.be(0.72),C.c4),d,d,d),1),A.aQ(d,A.c8(C.BQ,C.az,d,17),C.H,d,d,new A.aE(C.aq,d,d,d,d,d,C.bA),d,34,d,d,d,d,34)],q),C.G,C.y,C.z,0,d)
v=""+v
l=A.A(v,d,d,d,A.hq(a6,C.K,26,C.an),d,d,d)
o=a4?"\u0938\u0941\u0930\u0915\u094d\u0937\u093e \u0935 \u0936\u0948\u0915\u094d\u0937\u0923\u093f\u0915":"Security & ops"
s=A.ar(A.a([h,C.cf,A.aX(new H.nP(A.as(A.a([m,C.am,l,F.ha,A.A(o,1,C.ak,d,r?d:s.dP(C.aq,C.c4),d,d,d)],q),C.a6,d,C.y,C.z),C.aG,22,new B.aXw(e),!0,d),1)],q),C.G,C.y,C.z,0,d)
r=A.aX(A.A(a4?"\u0915\u0941\u0932 \u0936\u0941\u0932\u094d\u0915 \u0938\u0902\u0917\u094d\u0930\u0939":"Total revenue collected",d,d,d,p,d,d,d),1)
p=a1.a
o=p.iP()<0.2?C.kp:C.fM
m=A.bg(999)
if(i)p=d
else{l=j.rb(p.iP()<0.2?C.aq:C.ko,10,C.an)
p=l}a3=A.e1(d,d,24,A.as(A.a([A.ar(A.a([r,A.aQ(d,A.A("LIVE",d,d,d,p,d,d,d),C.H,d,d,new A.aE(o,d,d,m,d,d,C.V),d,d,d,F.ub,d,d,d)],q),C.G,C.y,C.z,0,d),F.bS,A.A(e.a0Y(a3),d,d,d,A.hq(a6,d,34,C.an),d,d,d),C.b8,new A.jq(D.b4R,e.w,new B.aXx(a4),new B.aXy(e),d,x.h5)],q),C.aS,d,C.y,C.z),!0,d,d,C.c3)
m=A.aQ(d,D.abi,C.H,d,d,new A.aE(C.az,d,A.cO(C.aq,1.4),d,d,d,C.bA),d,34,d,d,d,d,34)
r=a4?"\u092a\u094d\u0930\u093e\u0925\u092e\u093f\u0915":a0
r=A.aX(H.Kc(19,a4?"\u0938\u0942\u091a\u0928\u093e\u090f\u0901":"Insights",r),1)
p=A.bg(999)
o=i?d:j.rb(a1.cx,10,C.an)
p=A.ar(A.a([m,F.ce,r,A.aQ(d,A.A(v+" ALERTS",d,d,d,o,d,d,d),C.H,d,d,new A.aE(a1.cy,d,d,p,d,d,C.V),d,d,d,C.AV,d,d,d)],q),C.G,C.y,C.z,0,d)
v=a4?"\u0935\u093f\u0924\u094d\u0924 \u0914\u0930 \u0936\u0941\u0932\u094d\u0915 \u0928\u093f\u092f\u0902\u0924\u094d\u0930\u0923 \u0916\u094b\u0932\u0947\u0902":"Open Finance & Fee Control"
return A.hh(d,C.a0,A.fr(!1,A.cL(new A.dr(F.dH,H.hf(A.a([new H.pU(n,0,d),C.b8,new H.nP(u,F.n6,999,d,!1,d),C.b8,t,C.b8,s,C.b8,a3,C.b8,new H.Cx(A.as(A.a([new H.Ea(p,F.wA,D.a8c,20,d),C.am,new B.GP("RBAC mismatch blocked on student APK","Teacher account attempted login at 8:41 AM \xb7 Logged in Audit Trail.",a1.cx,new B.aXz(e),d),C.by,new B.GP("Class 9\u2013B attendance dropped to 84%","6 students absent today \xb7 View attendance heatmap.",a1.ch,new B.aXA(e),d),C.by,new B.GP("\u20b918.4 L Q3 dues pending across 48 accounts","Send automated WhatsApp / Push / Email reminders in 1 tap.",a1.r,new B.aXB(e),d),C.b8,new A.dO(v,new B.aXC(e),!1,D.aaa,!0,d)],q),C.aS,d,C.y,C.z),F.u9,24,d)],q),d,d,F.u7,d,!1),d),d,d),C.aN,!0),d,!1)}}
B.GP.prototype={
J(d){var w,v=this,u=null,t=A.bL(d),s=A.aQ(u,u,C.H,u,u,new A.aE(v.e,u,u,u,u,u,C.bA),u,9,u,u,u,u,9),r=A.B(d).ok.x
r=r==null?u:r.dP(t.Q,C.bp)
w=x.p
return A.e1(u,u,16,A.ar(A.a([s,F.xk,A.aX(A.as(A.a([A.A(v.c,u,u,u,r,u,u,u),F.dS,A.A(v.d,u,u,u,A.B(d).ok.Q,u,u,u)],w),C.a6,u,C.y,C.z),1),A.c8(D.aai,t.at,u,18)],w),C.G,C.y,C.z,0,u),!0,u,v.f,D.a80)}}
B.G3.prototype={
J(d){var w=null,v=A.bL(d)
return A.An(A.f8(!1,C.ar,!0,w,A.fZ(!1,w,!0,A.cA(A.cL(this.e,w,w),36,36),C.eu,!0,w,w,w,w,w,w,w,w,w,w,w,this.c,w,w,w,w,w,w,w),C.H,v.b,0,w,w,new A.fk(0,new A.b0(v.e,1,C.Y,-1)),w,w,C.cb),this.d)}}
B.JU.prototype={
ai(){return new B.aeB(A.aO(x.N))}}
B.aeB.prototype={
J(b3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4="Export CSV",a5="Export PDF",a6=A.bL(b3),a7=A.B(b3).ok,a8=a2.gbk(),a9=a8.aw($.dq(),x.T)===C.aR,b0=a8.aw($.HW(),x.E),b1=a8.aw($.byF(),x.Y),b2=a8.aw($.bfn(),x.Q)
if(a2.x){a8=J.lC(b2,new B.aXR())
w=A.a9(a8,a8.$ti.i("z.E"))}else w=b2
a8=a9?"\u0935\u093f\u0924\u094d\u0924 \u090f\u0935\u0902 \u0936\u0941\u0932\u094d\u0915 \u0928\u093f\u092f\u0902\u0924\u094d\u0930\u0923":"Finance & Fee Control"
a8=A.A(a8,a3,a3,a3,a7.r,a3,a3,a3)
v=x.p
a8=A.nK(A.a([A.ip(a3,a3,D.abd,a3,a3,new B.aXS(b2,b3),a3,a3,a4,a3),A.ip(a3,a3,D.ab9,a3,a3,new B.aXT(b0,b2),a3,a3,a5,a3),K.xl],v),a3,a8,16)
u=a9?"\u0938\u0902\u0917\u094d\u0930\u0939 \u092c\u0928\u093e\u092e \u092c\u0915\u093e\u092f\u093e (\u20b9 \u0932\u093e\u0916)":"Collection vs. pending (\u20b9 Lakhs)"
t=a9?"\u092a\u093f\u091b\u0932\u0947 6 \u092e\u093e\u0939 \u0915\u093e \u0924\u0941\u0932\u0928\u093e\u0924\u094d\u092e\u0915 \u0930\u0941\u091d\u093e\u0928":"6-month rolling school cash flow"
s=a6.r
r=a9?"\u0938\u0902\u0917\u094d\u0930\u0939\u0940\u0924":"Collected"
q=a9?"\u092c\u0915\u093e\u092f\u093e":"Pending"
q=A.e1(a3,a3,16,A.as(A.a([new B.ads(b1,a3),C.am,A.ar(A.a([new B.SE(s,r,a3),F.Yk,new B.SE(a6.ch,q,a3)],v),C.G,C.dy,C.z,0,a3)],v),C.G,a3,C.y,C.z),!1,a3,a3,C.aG)
r=a9?"CSV \u0930\u093f\u092a\u094b\u0930\u094d\u091f":a4
r=A.aX(new A.nb(r,new B.aXU(b2,b3),D.BR,!0,a3),1)
p=a9?"PDF \u0930\u093f\u092a\u094b\u0930\u094d\u091f":a5
p=A.ar(A.a([r,C.cf,A.aX(new A.nb(p,new B.aXV(b0,b2),F.nx,!0,a3),1)],v),C.G,C.y,C.z,0,a3)
r=a9?"\u092c\u0915\u093e\u092f\u0947\u0926\u093e\u0930 \u0938\u0942\u091a\u0940":"Fee defaulters"
u=A.a([new H.fs(u,t,a3,a3),C.am,q,C.eI,p,C.eI,new H.fs(r,a3,new B.a14(A.A(a9?"> 30 \u0926\u093f\u0928":"> 30d overdue",a3,a3,a3,a3,a3,a3,a3),a2.x,new B.aXW(a2),a3),a3),C.am],v)
for(t=J.bW(w),r=t.gac(w),q=a7.Q,p=x.R,o=x.W,n=a6.Q,m=a2.w,l=a7.x,k=a6.e;r.p();){j=r.gI(r)
i=j.a
h=m.n(0,i)?s:k
i=I.bmB(new B.aXX(a2,j),!1,m.n(0,i))
g=j.b
f=j.c
e=l==null?a3:l.bs(n)
e=A.A(g+" \xb7 "+f,a3,a3,a3,e,a3,a3,a3)
f=j.d
g=j.r
g=g!=null?"Reminded "+g:"Not reminded"
g=A.as(A.a([e,A.A(f+" \xb7 "+g,a3,a3,a3,q,a3,a3,a3)],v),C.a6,a3,C.y,C.z)
f=j.e
f=$.bwI().es(f/100)
d=o.a(A.B(b3).c.h(0,A.bN(p)))
if(d==null)a0=A.B(b3).ax.a===C.ay?C.k0:C.k1
else a0=d
f=A.A(f,a3,a3,a3,new A.M(!0,a0.Q,a3,"Nunito",C.cu,a3,15,C.an,a3,-0.5,a3,a3,1.12,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,C.cO,a3,a3),a3,a3,a3)
e=j.f
a1=e>=30?C.fC:C.fe
C.l.M(u,A.a([new A.fO(A.ar(A.a([i,new A.eG(1,C.bF,g,a3),A.as(A.a([f,new A.eN(""+e+"d late",a1,a3,!1,a3)],v),C.e_,a3,C.y,C.z)],v),C.G,C.y,C.z,0,a3),F.e2,a3,new B.aXY(a2,j),!1,h,a3,16,a3),C.by],v))}u=A.aX(H.hf(u,a3,a3,K.B_,a3,!1),1)
s=m.a
if(s===0)t=a9?"\u0938\u092d\u0940 \u0915\u094b WhatsApp / Push / Email \u0930\u093f\u092e\u093e\u0907\u0902\u0921\u0930 \u092d\u0947\u091c\u0947\u0902":"Remind all ("+t.gq(w)+") via Push / WhatsApp / Email"
else t="Send reminder to "+s+" selected"
return A.hh(a8,a3,A.fr(!0,A.cL(new A.dr(F.dH,A.as(A.a([u,A.aQ(a3,new A.dO(t,new B.aXZ(a2,w,b3,a9),!1,K.C6,!0,a3),C.H,a3,a3,new A.aE(a6.b,a3,new A.ef(new A.b0(k,1,C.Y,-1),C.a1,C.a1,C.a1),a3,a3,a3,C.V),a3,a3,a3,C.aG,a3,a3,a3)],v),C.G,a3,C.y,C.z),a3),a3,a3),C.aN,!0),a3,!1)},
aBe(d,e,f){var w={}
w.a=w.b=w.c=!0
H.k1(A.bL(d).b,new B.aXM(w,this,f,e,d),d,!1,F.eH,!1,x.H)}}
B.ads.prototype={
J(d){var w,v,u,t=null,s=A.bL(d),r=this.c,q=J.bW(r),p=q.eA(r,new B.aVz(),x.i).hj(0,new B.aVA()),o=x.p,n=A.a([],o)
for(r=q.gac(r),q=p+4,w=s.r,v=s.ch;r.p();){u=r.gI(r)
n.push(new A.eG(1,C.bF,A.as(A.a([new A.eG(1,C.bF,new A.fA(C.dF,t,t,A.ar(A.a([new B.QZ(u.b/q,w,t),K.xl,new B.QZ(u.c/q,v,t)],o),C.e_,C.dy,C.z,0,t),t),t),C.by,A.A(u.a,t,t,t,A.B(d).ok.ax,t,t,t)],o),C.G,t,C.lo,C.z),t))}return A.cA(A.ar(n,C.e_,C.y,C.z,0,t),170,t)}}
B.QZ.prototype={
J(d){return E.br0(new B.aUc(this),C.cZ,C.u1,null,new A.aV(0,C.p.cB(this.c,0.04,1),x.e7),x.i)}}
B.SE.prototype={
J(d){var w=null
return A.ar(A.a([A.aQ(w,w,C.H,w,w,new A.aE(this.c,w,w,A.bg(2),w,w,C.V),w,8,w,w,w,w,8),C.df,A.A(this.d,w,w,w,A.B(d).ok.Q,w,w,w)],x.p),C.G,C.y,C.z,0,w)}}
B.xY.prototype={
mT(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
e.aw($.byD(),x.g)
w=e.aw($.dq(),x.T)===C.aR
v=A.B(d)
u=e.aw($.x5(),x.S)
t=e.aw($.HW(),x.E)
s=w?"\u0926\u093f\u0932\u094d\u0932\u0940 \u092a\u092c\u094d\u0932\u093f\u0915 \u090f\u0915\u0947\u0921\u092e\u0940":"Smart School"
r=w?"\u0928\u093f\u0926\u0947\u0936\u0915 \u0915\u0902\u0938\u094b\u0932":"EXECUTIVE FOLIO"
q=w?"\u0935\u093f\u0924\u094d\u0924, \u0915\u0915\u094d\u0937\u093e \u0909\u092a\u0938\u094d\u0925\u093f\u0924\u093f, \u0911\u0921\u093f\u091f \u0932\u0949\u0917 \u0916\u094b\u091c\u0947\u0902\u2026":"Search revenue, classes, audit logs\u2026"
p=w?"\u092a\u094d\u0930\u0927\u093e\u0928\u093e\u091a\u093e\u0930\u094d\u092f / \u0928\u093f\u0926\u0947\u0936\u0915":"School Director"
o=w?"\u0921\u0948\u0936\u092c\u094b\u0930\u094d\u0921":"Executive"
n=w?"\u0935\u093f\u0924\u094d\u0924":"Finance"
m=w?"\u0936\u0948\u0915\u094d\u0937\u0923\u093f\u0915":"Academic"
l=w?"\u0928\u093f\u092f\u0902\u0924\u094d\u0930\u0923":"Control"
l=A.a([new H.iS(D.aa3,D.aat,o,t.x),new H.iS(D.a9M,D.BW,n,0),new H.iS(D.aa0,D.aar,m,0),new H.iS(D.a9O,D.aab,l,0)],x.dR)
return H.bhT(H.aB5(C.cy,D.aYt,u),s,v.ax.a===C.ay,w,l,new B.auD(e),new B.auE(e),new B.auF(e),new B.auG(e,d),r,q,u,"DP",p,"Delhi Public Academy \xb7 2026-27")}}
B.r_.prototype={
aQy(d){var w,v,u,t=A.a([],x.k)
for(w=J.aj(this.f);w.p();){v=w.gI(w)
u=v.a
if(d.n(0,u))t.push(new A.hd(u,v.b,v.c,v.d,v.e,v.f,"Just now"))
else t.push(v)}this.sbN(0,t)}}
B.qZ.prototype={}
B.qY.prototype={}
var z=a.updateTypes(["um(up)","mI(R)","lO(R,tq,f?)","l4(R,hW)","D(km)","rK(cC<rK,l<km>>)","h(oE)","~(oE)","J(jF)","uF(R,J,f?)","t(dP<t>)","uw(cK<uw>)","nU(dP<nU>)","l<jF>(dP<l<jF>>)","r_(cC<r_,l<hd>>)","l<fC>(dP<l<fC>>)","l<iV>(dP<l<iV>>)","l<ih>(dP<l<ih>>)","qZ(cC<qZ,l<jQ>>)","qY(cC<qY,l<kT>>)","l<hu>(dP<l<hu>>)","ab<~>(xn<~>)"])
B.aYT.prototype={
$1(d){var w,v,u=this
if(d.n(0,C.aj)&&d.n(0,C.a3)){w=u.a
if(w.go===D.hi){w=w.ghn().k3
w=A.aP(31,w.B()>>>16&255,w.B()>>>8&255,w.B()&255)}else{w=w.ghn().k3
w=A.aP(31,w.B()>>>16&255,w.B()>>>8&255,w.B()&255)}return w}if(d.n(0,C.a3)){w=u.a
if(w.go===D.hi)w=null
else{w=w.ghn().k3
w=A.aP(31,w.B()>>>16&255,w.B()>>>8&255,w.B()&255)}return w}if(d.n(0,C.aj)){w=u.a
if(w.go===D.hi){w=w.ghn()
v=w.Q
w=v==null?w.y:v}else{w=w.ghn()
v=w.Q
w=v==null?w.y:v}return w}w=u.a
if(w.go===D.hi)w=null
else{w=w.ghn()
v=w.p3
w=v==null?w.k2:v}return w},
$S:21}
B.b_H.prototype={
$3$color$endFraction$startFraction(d,e,f){var w,v,u,t,s,r,q,p,o
if(e-f<=0)return
w=this.a
v=w.f
u=v===C.N
t=u?f:1-e
s=this.b
r=s.a
q=u?e:1-f
p=new A.H(t*r,0,q*r,s.b)
$.af()
o=A.ay()
o.r=d.gt(d)
w=w.r
t=this.c
if(w!=null)t.eq(w.a_(v).e4(p),o)
else t.ek(p,o)},
$S:818}
B.b_I.prototype={
$0(){var w,v,u=this.b,t=u.b/2,s=this.a,r=s.x
r.toString
w=Math.min(r,t)
$.af()
v=A.ay()
r=s.w
v.r=r.gt(r)
switch(s.f.a){case 0:u=new A.i(t,t)
break
case 1:u=new A.i(u.a-t,t)
break
default:u=null}this.c.d6(u,w,v)},
$S:0}
B.b_J.prototype={
$2(d,e){return e*A.N(d,0,0.01)/0.01},
$S:27}
B.b_K.prototype={
$2(d,e){var w=this.a,v=w.gpb().x
v===$&&A.b()
return w.ZC(d,v,this.b)},
$S:80}
B.aQf.prototype={
$0(){var w=this.a
w.d.$1(!w.c)},
$S:0}
B.aux.prototype={
$2(d,e){return new A.bh(J.dz(d),e,x.d)},
$S:288}
B.auy.prototype={
$1(d){return C.n.b0(d)},
$S:13}
B.auz.prototype={
$1(d){return d.length!==0},
$S:9}
B.auA.prototype={
$1(d){return C.n.b0(d).toLowerCase()},
$S:13}
B.auB.prototype={
$1(d){return!C.l.n(this.a,d)},
$S:9}
B.auC.prototype={
$1(d){return C.n.b0(d)},
$S:13}
B.aur.prototype={
$0(){return A.aO(x.N)},
$S:251}
B.aus.prototype={
$0(){var w,v,u,t,s=this.a,r=J.a5(s),q=r.h(s,"id")
q.toString
w=A.X(q)
u=this.b.h(0,w)
v=u==null?0:u
q=A.S(r.h(s,"display_name"))
if(q==null)q="Faculty"
s=A.S(r.h(s,"department"))
if(s==null)s="Academic"
r=C.p.cB(72+v*4,0,100)
t=v>0?"Active this week":"Pending upload"
return new A.iV(q,s,r,v,t,v>0)},
$S:252}
B.aut.prototype={
$0(){return A.a([],x.eQ)},
$S:253}
B.auu.prototype={
$0(){var w=this.a,v=w.b,u=J.bzj(v,new B.aup())/J.bR(v),t=J.lC(v,new B.auq()).gq(0)/J.bR(v)*100
return new A.ih(w.a,u,t)},
$S:819}
B.aup.prototype={
$2(d,e){return d+e},
$S:27}
B.auq.prototype={
$1(d){return d>=33},
$S:99}
B.auv.prototype={
$0(){var w,v,u,t,s="table_name",r=this.a,q=J.a5(r),p=x.h.a(q.h(r,"new_values")),o=q.h(r,"id")
o.toString
A.X(o)
o=A.S(q.h(r,"action"))
if(o==null)o="UPDATE"
w=A.S(q.h(r,s))
if(w==null)w="system"
v=A.S(q.h(r,"actor_role"))
if(v==null)v="user"
u=p
u=A.S(u==null?null:J.E(u,"reason"))
if(u==null)u="Database mutation on "+A.k(q.h(r,s))
t=p
if(t==null)t=null
else{t=J.I_(J.x7(t),4)
t=t.fd(t)}if(t==null)t=C.b7
r=q.h(r,"created_at")
r.toString
return new A.hu(o,w,v,u,t,A.dA(A.X(r)).fo())},
$S:254}
B.auw.prototype={
$1(d){return d.f>=30},
$S:119}
B.axA.prototype={
$1(d){return"INR "+C.p.ae(d/100,0)},
$S:156}
B.axz.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=E.eb(o.a,E.hn(n,G.qd,n,n,n,n,n,n,n,G.bC,n,n,18,n,G.cs,n,!0,n,n,n,n),n),l=E.eb("EXECUTIVE FINANCIAL REPORT \xb7 GENERATED "+C.l.gR(new A.b7(Date.now(),0,!1).fY().split("T")),G.xD,n),k=E.bgm(G.hW),j=o.b,i=o.c,h=x.n
i=E.Oa(A.a([B.axx("COLLECTED (TODAY)",j.$1(i.e)),B.axx("COLLECTED (MONTH)",j.$1(i.f)),B.axx("COLLECTED (TERM)",j.$1(i.r)),B.axx("PENDING DUES",j.$1(i.w))],h),G.mW,G.jc)
w=o.d
v=J.a5(w)
u=E.eb("Top Pending Fee Accounts ("+v.gq(w)+")",E.hn(n,G.cR,n,n,n,n,n,n,n,G.bC,n,n,11,n,G.cs,n,!0,n,n,n,n),n)
t=E.bi1(G.hW,0.7)
s=A.a([new E.lf(A.a([B.axw("Student",!1,!0),B.axw("Class",!1,!0),B.axw("Overdue",!0,!0),B.axw("Balance Due",!0,!0)],h),G.kd)],x.fI)
for(w=v.gac(w);w.p();){v=w.gI(w)
r=v.b
r=E.eb(r,E.hn(n,G.cR,n,n,n,n,n,n,n,G.bC,n,n,9.5,n,G.ex,n,!0,n,n,n,n),G.jE)
q=v.c
q=E.eb(q,E.hn(n,G.cR,n,n,n,n,n,n,n,G.bC,n,n,9.5,n,G.ex,n,!0,n,n,n,n),G.jE)
p=v.f
p=E.eb(""+p+" days",E.hn(n,G.cR,n,n,n,n,n,n,n,G.bC,n,n,9.5,n,G.ex,n,!0,n,n,n,n),G.hd)
v=j.$1(v.e)
s.push(new E.lf(A.a([new E.iJ(G.e1,r),new E.iJ(G.e1,q),new E.iJ(G.e1,p),new E.iJ(G.e1,E.eb(v,E.hn(n,G.cR,n,n,n,n,n,n,n,G.bC,n,n,9.5,n,G.cs,n,!0,n,n,n,n),G.hd))],h),n))}return E.Co(A.a([m,new E.fu(n,3,n),l,new E.fu(n,14,n),k,new E.fu(n,12,n),i,new E.fu(n,22,n),u,new E.fu(n,8,n),E.bi0(t,s),E.bqp(),E.eb("Confidential \xb7 Export event recorded in immutable public.audit_logs.",D.bl5,n)],h),G.mX)},
$S:z+0}
B.be8.prototype={
$1(d){return H.Jn(new B.be7())},
$S:z+1}
B.be7.prototype={
$3(d,e,f){return H.K6(new B.be6(e.aw($.dq(),x.T)===C.aR,e,e.aw($.aoU(),x.x),d),!1,0.78,1)},
$C:"$3",
$R:3,
$S:z+2}
B.be6.prototype={
$2(d,e){var w,v,u,t,s=this,r=null,q=s.a,p=q?"\u092a\u0926\u094b\u0928\u094d\u0928\u0924\u093f \u090f\u0935\u0902 \u0938\u094d\u0928\u093e\u0924\u0915 \u0905\u092d\u093f\u0932\u0947\u0916":"Promotions & Graduated Archive",o=q?"\u092c\u0948\u091a \u092a\u0926\u094b\u0928\u094d\u0928\u0924\u093f, \u0930\u0940\u0938\u0947\u091f \u0935 \u092a\u0942\u0930\u094d\u0935 \u091b\u093e\u0924\u094d\u0930 \u0938\u0942\u091a\u0940":"Batch class promotion, undo/reset & graduated alumni",n=A.A(q?"10-A \u2192 11-A \u092a\u0926\u094b\u0928\u094d\u0928\u0924":"Promote 10-A \u2192 11-A",r,r,r,r,r,r,r),m=s.b
n=A.aX(new A.y9(C.ZO,!0,new B.be3(m),r,r,r,r,C.H,r,!1,r,!0,r,new E.S3(n,D.ab7,r,r,r),r),1)
w=A.A(q?"12-A \u0938\u094d\u0928\u093e\u0924\u0915 \u0915\u0930\u0947\u0902":"Graduate 12-A",r,r,r,r,r,r,r)
q=x.p
w=A.a([new H.fs(p,o,r,r),C.am,A.ar(A.a([n,C.bc,A.aX(new E.MH(!0,new B.be4(m),r,r,r,r,r,r,!1,r,!0,r,new B.ahq(w,D.abg,r,r,r),r),1)],q),C.G,C.y,C.z,0,r),C.am],q)
for(p=J.aj(s.c),o=s.d;p.p();){n=p.gI(p)
v=A.as(A.a([A.A(n.b+" ("+n.c+")",r,r,r,A.B(o).ok.x,r,r,r),A.A(n.d+" \u2192 "+n.e+" \xb7 "+n.r,r,r,r,A.B(o).ok.Q,r,r,r)],q),C.a6,r,C.y,C.z)
u=n.f
t=u==="Graduated"?G.ZX:G.jU
w.push(new A.fO(A.ar(A.a([new A.eG(1,C.bF,v,r),new E.tD(u,t,r),A.ip(r,r,D.abf,r,r,new B.be5(m,n),r,r,"Undo",r)],q),C.G,C.y,C.z,0,r),C.aG,F.fS,r,!1,r,r,16,r))}return H.hf(w,e,r,C.aG,r,!1)},
$S:z+3}
B.be3.prototype={
$0(){this.a.a2(0,$.aoU().gau(),x.l).adC("Grade 10-A",!1,D.b2C,"Grade 11-A")},
$S:0}
B.be4.prototype={
$0(){this.a.a2(0,$.aoU().gau(),x.l).adC("Grade 12-A",!0,D.b0Q,"Alumni")},
$S:0}
B.be5.prototype={
$0(){return this.a.a2(0,$.aoU().gau(),x.l).aUW(this.b.a)},
$S:0}
B.aIz.prototype={
$1(d){return d.a!==this.a},
$S:z+4}
B.bdy.prototype={
$1(d){return new B.rK(new A.cq(x.aQ),D.aRY)},
$S:z+5}
B.auj.prototype={
$2(d,e){var w,v,u,t,s,r,q=this,p=null,o=J.E(q.a,e),n=o.d
if(n>=94){w=q.b
v=new A.az(w.ay,w.ax)}else{w=q.b
v=n>=89?new A.az(w.y,w.r):new A.az(w.CW,w.ch)}u=v.b
w=A.bg(10)
t=A.bg(10)
s=A.cO(u.be(0.25),1)
r=q.c.at
r=r==null?p:r.dP(u,C.bp)
return A.fZ(!1,w,!0,A.aQ(p,A.as(A.a([A.A(o.b+"-"+o.c,p,p,p,r,p,p,p),F.dS,A.A(C.p.ae(n,0)+"%",p,p,p,A.hq(d,u,15,C.an),p,p,p)],x.p),C.G,p,C.dy,C.z),C.H,p,p,new A.aE(v.a,p,s,t,p,p,C.V),p,p,p,p,p,p,p),p,!0,p,p,p,p,p,p,p,p,p,p,p,new B.aui(d,o),p,p,p,p,p,p,p)},
$S:820}
B.aui.prototype={
$0(){var w=null,v=this.b
this.a.aa(x.q).f.dO(H.ea(w,w,w,w,w,C.W,w,A.A(v.b+"-"+v.c+": "+C.p.ae(v.d,1)+"% \xb7 "+v.e+" absent \xb7 "+v.f,w,w,w,w,w,w,w),w,F.aY,w,w,w,w,w,w,w,w,w,w))},
$S:0}
B.auk.prototype={
$0(){return E.buG(this.a,this.b,!0)},
$S:0}
B.aul.prototype={
$0(){return E.buF(this.a,this.b,!0)},
$S:0}
B.aum.prototype={
$0(){return B.bQh(this.a,this.b)},
$S:0}
B.aun.prototype={
$0(){return I.buI(this.a,this.b,!0)},
$S:0}
B.auo.prototype={
$0(){return E.buH(this.a,this.b,!0)},
$S:0}
B.aXn.prototype={
$0(){var w=this.a
return w.P(new B.aXm(w))},
$S:0}
B.aXm.prototype={
$0(){return this.a.w=D.y4},
$S:0}
B.aXo.prototype={
$0(){var w=this.a
return w.P(new B.aXl(w))},
$S:0}
B.aXl.prototype={
$0(){return this.a.w=D.ZC},
$S:0}
B.aXp.prototype={
$0(){var w=this.a
return w.P(new B.aXk(w))},
$S:0}
B.aXk.prototype={
$0(){return this.a.w=D.ZD},
$S:0}
B.aXq.prototype={
$0(){var w=this.a
return w.P(new B.aXj(w))},
$S:0}
B.aXj.prototype={
$0(){return this.a.w=D.ZE},
$S:0}
B.aXc.prototype={
$0(){var w=this.a,v=w.c
v.toString
return w.aBc(v,this.b)},
$S:0}
B.aXf.prototype={
$0(){var w=0,v=A.r(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$$0=A.n(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
q=A.a(["csv"],x.s)
C.ms.af0(0)
w=6
return A.j($.bki().adr(q,C.yV,0,C.ms,null,null,C.z5,null,C.uN,C.zg,C.zh),$async$$0)
case 6:u=1
w=5
break
case 3:u=2
n=t.pop()
r=A.U(n)
q=$.eB()
q=A.b4("CSV picker unavailable; loading sample validation preview",q,"[REDACTED_JWT]")
o=$.eA()
A.b4(q,o,"Bearer [REDACTED]")
w=5
break
case 2:w=1
break
case 5:q=s.a
q.P(new B.aXe(q))
return A.p(null,v)
case 1:return A.o(t.at(-1),v)}})
return A.q($async$$0,v)},
$S:7}
B.aXe.prototype={
$0(){this.a.y=B.bBH("full_name,email,phone,role,class_section\nRiya Sharma,riya.s@school.edu.in,9811100001,student,10-A\nDev Patel,dev.p@school.edu.in,9811100002,student,10-A\nbad-email-row,invalid-email,9811100003,student,10-B\nDr. Sunil Rao,sunil.r@school.edu.in,9811100004,teacher,9-A")},
$S:0}
B.aXg.prototype={
$0(){var w=null,v=this.a,u=v.y.a.length
v.P(new B.aXd(v))
v.c.aa(x.q).f.dO(H.ea(w,w,w,w,w,C.W,w,A.A("Provisioned "+u+" accounts & sent onboarding invites.",w,w,w,w,w,w,w),w,F.aY,w,w,w,w,w,w,w,w,w,w))},
$S:0}
B.aXd.prototype={
$0(){return this.a.y=null},
$S:0}
B.aX9.prototype={
$1(d){var w=this.a
w.P(new B.aX8(w,d))},
$S:42}
B.aX8.prototype={
$0(){return this.a.as=this.b},
$S:0}
B.aXa.prototype={
$1(d){var w=this.a
w.P(new B.aX7(w,d))},
$S:42}
B.aX7.prototype={
$0(){return this.a.at=this.b},
$S:0}
B.aXb.prototype={
$0(){var w=0,v=A.r(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$$0=A.n(function(d,e){if(d===1)return A.o(e,v)
for(;;)switch(w){case 0:h=t.a
g=h.z
if(C.n.b0(g.a.a).length===0){w=1
break}Date.now()
s=A.hP()||C.n.aF(y.a,"https://")||C.n.aF(y.a,"http://")
w=s?3:4
break
case 3:s=h.gbk()
r=s.a2(0,$.df(),x.K)
w=r instanceof A.fi?5:6
break
case 5:s=s.a2(0,$.aoT(),x.w)
q=r.a
p=C.n.b0(g.a.a)
o=C.n.b0(h.Q.a.a)
w=7
return A.j(s.L8(h.as,o,h.at,q.a,q.b,p),$async$$0)
case 7:n=e
s=n instanceof A.a1
m=s?n.a:null
if(s){h=h.c
if(h.e!=null)h.aa(x.q).f.dO(H.ea(null,null,null,null,null,C.W,null,A.A(m.a,null,null,null,null,null,null,null),null,F.aY,null,null,null,null,null,null,null,null,null,null))
w=1
break}case 6:case 4:s=h.gbk()
q=s.a2(0,$.bfl().gau(),x.u)
p=C.n.b0(g.a.a)
o=h.Q
l=C.n.b0(o.a.a)
k=h.as
Date.now()
j=x.E
if(h.as==="staff")s=s.a2(0,$.HW(),j).c
else{i=$.HW()
j=s.a2(0,i,j).a+s.a2(0,i,j).c
s=j}s=A.a([new A.kT(p,l,k,s)],x.Z)
C.l.M(s,q.f)
q.sbN(0,s)
g.jK(0,C.i4)
o.jK(0,C.i4)
h=h.c
if(h.e!=null)h.aa(x.q).f.dO(D.bh7)
case 1:return A.p(u,v)}})
return A.q($async$$0,v)},
$S:7}
B.aX1.prototype={
$1(d){return d.c===this.a.x},
$S:821}
B.aX2.prototype={
$0(){var w=this.a
return w.P(new B.aX0(w))},
$S:0}
B.aX0.prototype={
$0(){return this.a.x=null},
$S:0}
B.aX3.prototype={
$0(){var w=this.a
return w.P(new B.aX_(w))},
$S:0}
B.aX_.prototype={
$0(){return this.a.x="auth"},
$S:0}
B.aX4.prototype={
$0(){var w=this.a
return w.P(new B.aWZ(w))},
$S:0}
B.aWZ.prototype={
$0(){return this.a.x="payments"},
$S:0}
B.aX5.prototype={
$0(){var w=this.a
return w.P(new B.aWY(w))},
$S:0}
B.aWY.prototype={
$0(){return this.a.x="attendance"},
$S:0}
B.aX6.prototype={
$0(){var w=this.a
return w.P(new B.aWX(w))},
$S:0}
B.aWX.prototype={
$0(){return this.a.x="exam_results"},
$S:0}
B.aXi.prototype={
$1(d){var w=this,v=null,u=w.b,t=w.c,s=w.d,r=x.p
return new A.b2(new A.an(20,20,20,A.c9(d,v,x.aa).w.f.d+24),A.as(A.a([A.A("Create class / section",v,v,v,A.B(d).ok.f,v,v,v),C.b8,A.iM(v,u,v,v,v,v,"Class name",!1,v,v,v,v,v,v),F.bS,A.ar(A.a([A.aX(A.iM(v,t,v,v,v,v,"Section",!1,v,v,v,v,v,v),1),F.ce,A.aX(A.iM(v,s,v,v,v,v,"Room",!1,v,v,v,v,v,v),1)],r),C.G,C.y,C.z,0,v),C.b3,new A.dO("Create class",new B.aXh(w.a,u,t,s,w.e,d),!1,v,!0,v)],r),C.aS,v,C.y,C.aM),v)},
$S:75}
B.aXh.prototype={
$0(){var w=0,v=A.r(x.H),u,t=this,s,r,q,p,o,n,m
var $async$$0=A.n(function(d,e){if(d===1)return A.o(e,v)
for(;;)switch(w){case 0:m=t.b
if(C.n.b0(m.a.a).length===0||C.n.b0(t.c.a.a).length===0){w=1
break}Date.now()
s=A.hP()||C.n.aF(y.a,"https://")||C.n.aF(y.a,"http://")
w=s?3:4
break
case 3:s=t.a.gbk()
r=s.a2(0,$.df(),x.K)
w=r instanceof A.fi?5:6
break
case 5:s=s.a2(0,$.aoT(),x.w)
q=C.n.b0(m.a.a)
p=C.n.b0(t.c.a.a)
w=7
return A.j(s.Ir("2026-27",q,C.n.b0(t.d.a.a),r.a.b,p.toUpperCase()),$async$$0)
case 7:o=e
s=o instanceof A.a1
n=s?o.a:null
if(s){m=t.e
if(m.e!=null)m.aa(x.q).f.dO(H.ea(null,null,null,null,null,C.W,null,A.A(n.a,null,null,null,null,null,null,null),null,F.aY,null,null,null,null,null,null,null,null,null,null))
w=1
break}case 6:case 4:s=t.a.gbk().a2(0,$.bfm().gau(),x.J)
m=A.a([new A.jQ(C.n.b0(m.a.a),C.n.b0(t.c.a.a).toUpperCase(),C.n.b0(t.d.a.a),"Unassigned",0,0)],x.z)
C.l.M(m,s.f)
s.sbN(0,m)
m=t.f
if(m.e!=null)A.eW(m,!1).hY(null)
case 1:return A.p(u,v)}})
return A.q($async$$0,v)},
$S:7}
B.aXs.prototype={
$0(){var w=this.a.gbk().a2(0,$.dq().gau(),x.f)
return w.kh(w.f===C.cz?C.aR:C.cz)},
$S:0}
B.aXt.prototype={
$0(){return this.a.gbk().a2(0,$.u2().gau(),x.L).nq(0,A.B(this.b).ax.a)},
$S:0}
B.aXu.prototype={
$0(){return this.a.gbk().a2(0,$.df().gau(),x.A).kj()},
$S:0}
B.aXv.prototype={
$0(){this.a.gbk().a2(0,$.x5().gau(),x.F).dH(0,1)
return 1},
$S:0}
B.aXw.prototype={
$0(){this.a.gbk().a2(0,$.x5().gau(),x.F).dH(0,3)
return 3},
$S:0}
B.aXx.prototype={
$1(d){var w
switch(d.a){case 0:w=this.a?"\u0906\u091c":"Today"
break
case 1:w=this.a?"\u092e\u093e\u0938\u093f\u0915":"Monthly"
break
case 2:w=this.a?"\u0938\u0924\u094d\u0930":"Term"
break
default:w=null}return w},
$S:z+6}
B.aXy.prototype={
$1(d){var w=this.a
return w.P(new B.aXr(w,d))},
$S:z+7}
B.aXr.prototype={
$0(){return this.a.w=this.b},
$S:0}
B.aXz.prototype={
$0(){this.a.gbk().a2(0,$.x5().gau(),x.F).dH(0,3)
return 3},
$S:0}
B.aXA.prototype={
$0(){this.a.gbk().a2(0,$.x5().gau(),x.F).dH(0,2)
return 2},
$S:0}
B.aXB.prototype={
$0(){this.a.gbk().a2(0,$.x5().gau(),x.F).dH(0,1)
return 1},
$S:0}
B.aXC.prototype={
$0(){this.a.gbk().a2(0,$.x5().gau(),x.F).dH(0,1)
return 1},
$S:0}
B.aXR.prototype={
$1(d){return d.f>=30},
$S:119}
B.aXS.prototype={
$0(){var w=null,v=this.a
A.Cj(new A.uk(B.bnz(v)))
this.b.aa(x.q).f.dO(H.ea(w,w,w,w,w,C.W,w,A.A("Exported "+J.bR(v)+" rows as CSV (copied & audit logged).",w,w,w,w,w,w,w),w,F.aY,w,w,w,w,w,w,w,w,w,w))},
$S:0}
B.aXT.prototype={
$0(){var w=0,v=A.r(x.H),u=this,t
var $async$$0=A.n(function(d,e){if(d===1)return A.o(e,v)
for(;;)switch(w){case 0:t=E
w=3
return A.j(B.axy(u.b,u.a,"Delhi Public Academy"),$async$$0)
case 3:w=2
return A.j(t.aIy(e,"Executive_Finance_Report.pdf"),$async$$0)
case 2:return A.p(null,v)}})
return A.q($async$$0,v)},
$S:7}
B.aXU.prototype={
$0(){A.Cj(new A.uk(B.bnz(this.a)))
this.b.aa(x.q).f.dO(D.bha)},
$S:0}
B.aXV.prototype={
$0(){var w=0,v=A.r(x.H),u=this,t
var $async$$0=A.n(function(d,e){if(d===1)return A.o(e,v)
for(;;)switch(w){case 0:t=E
w=3
return A.j(B.axy(u.b,u.a,"Delhi Public Academy"),$async$$0)
case 3:w=2
return A.j(t.aIy(e,"Executive_Finance_Report.pdf"),$async$$0)
case 2:return A.p(null,v)}})
return A.q($async$$0,v)},
$S:7}
B.aXW.prototype={
$1(d){var w=this.a
return w.P(new B.aXQ(w,d))},
$S:10}
B.aXQ.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.aXY.prototype={
$0(){var w=this.a
w.P(new B.aXO(w,this.b))},
$S:0}
B.aXO.prototype={
$0(){var w=this.a.w,v=this.b.a
if(w.n(0,v))w.K(0,v)
else w.C(0,v)},
$S:0}
B.aXX.prototype={
$1(d){var w=this.a
w.P(new B.aXP(w,d,this.b))},
$S:295}
B.aXP.prototype={
$0(){var w=this.a.w,v=this.c.a
if(this.b===!0)w.C(0,v)
else w.K(0,v)},
$S:0}
B.aXZ.prototype={
$0(){var w=this,v=w.a,u=v.w,t=x.N,s=u.a===0?J.mA(w.b,new B.aXN(),t).h7(0):A.e6(u,t)
v.aBe(w.c,s,w.d)},
$S:0}
B.aXN.prototype={
$1(d){return d.a},
$S:822}
B.aXM.prototype={
$1(d){var w=this
return new A.pV(new B.aXL(w.a,w.b,w.c,w.d,w.e),null)},
$S:160}
B.aXL.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.c,k=l?"\u0938\u094d\u0935\u091a\u093e\u0932\u093f\u0924 \u0936\u0941\u0932\u094d\u0915 \u0905\u0928\u0941\u0938\u094d\u092e\u093e\u0930\u0915":"Automated fee reminder"
k=A.A(k,m,m,m,A.B(d).ok.f,m,m,m)
w=n.d
v=A.A("Target: "+w.a+" pending invoice(s) via `fee-reminder` Edge Function.",m,m,m,A.B(d).ok.Q,m,m,m)
u=n.a
t=u.c
s=B.bhX(new B.aXH(u,e),D.bnt,t)
r=u.b
q=B.bhX(new B.aXI(u,e),D.bni,r)
p=u.a
o=B.bhX(new B.aXJ(u,e),D.bn8,p)
l=l?"\u0930\u093f\u092e\u093e\u0907\u0902\u0921\u0930 \u092d\u0947\u091c\u0947\u0902":"Dispatch reminders now"
return new A.b2(G.B0,A.as(A.a([k,C.dB,v,C.b8,s,q,o,C.b8,new A.dO(l,!t&&!r&&!p?m:new B.aXK(u,n.b,w,n.e,d),!1,m,!0,m)],x.p),C.aS,m,C.y,C.aM),m)},
$S:161}
B.aXH.prototype={
$1(d){return this.b.$1(new B.aXG(this.a,d))},
$S:10}
B.aXG.prototype={
$0(){return this.a.c=this.b},
$S:0}
B.aXI.prototype={
$1(d){return this.b.$1(new B.aXF(this.a,d))},
$S:10}
B.aXF.prototype={
$0(){return this.a.b=this.b},
$S:0}
B.aXJ.prototype={
$1(d){return this.b.$1(new B.aXE(this.a,d))},
$S:10}
B.aXE.prototype={
$0(){return this.a.a=this.b},
$S:0}
B.aXK.prototype={
$0(){var w=0,v=A.r(x.H),u,t=this,s,r,q,p,o,n
var $async$$0=A.n(function(d,e){if(d===1)return A.o(e,v)
for(;;)switch(w){case 0:n=A.hP()||C.n.aF(y.a,"https://")||C.n.aF(y.a,"http://")
w=n?3:4
break
case 3:n=t.b.gbk()
s=n.a2(0,$.df(),x.K)
w=s instanceof A.fi?5:6
break
case 5:r=A.a([],x.s)
q=t.a
if(q.c)r.push("push")
if(q.b)r.push("whatsapp")
if(q.a)r.push("email")
n=n.a2(0,$.aoT(),x.w)
q=t.c
q=A.a9(q,A.m(q).c)
w=7
return A.j(n.Eg(r,q,s.a.b),$async$$0)
case 7:p=e
if(p instanceof A.a1){o=p.a
n=t.d
if(n.e!=null)n.aa(x.q).f.dO(H.ea(null,null,null,null,null,C.W,null,A.A(o.a,null,null,null,null,null,null,null),null,F.aY,null,null,null,null,null,null,null,null,null,null))
w=1
break}case 6:case 4:n=t.b
r=t.c
n.gbk().a2(0,$.bfn().gau(),x.o).aQy(r)
n.P(new B.aXD(n))
n=t.e
if(n.e!=null)A.eW(n,!1).hY(null)
n=t.d
if(n.e!=null)n.aa(x.q).f.dO(H.ea(null,null,null,null,null,C.W,null,A.A("Dispatched to "+r.a+" accounts & recorded in Audit Log.",null,null,null,null,null,null,null),null,F.aY,null,null,null,null,null,null,null,null,null,null))
case 1:return A.p(u,v)}})
return A.q($async$$0,v)},
$S:7}
B.aXD.prototype={
$0(){return this.a.w.T(0)},
$S:0}
B.aVz.prototype={
$1(d){var w=d.b,v=d.c
return w>v?w:v},
$S:z+8}
B.aVA.prototype={
$2(d,e){return d>e?d:e},
$S:27}
B.aUc.prototype={
$3(d,e,f){var w=null
return H.bgM(C.au,A.aQ(w,w,C.H,w,w,new A.aE(this.a.d,w,w,C.rU,w,w,C.V),w,w,w,w,w,w,11),e,w)},
$S:z+9}
B.bcz.prototype={
$1(d){return 0},
$S:z+10}
B.auD.prototype={
$1(d){this.a.a2(0,$.x5().gau(),x.F).dH(0,d)
return d},
$S:15}
B.auF.prototype={
$0(){var w=this.a.a2(0,$.dq().gau(),x.f)
return w.kh(w.f===C.cz?C.aR:C.cz)},
$S:0}
B.auG.prototype={
$0(){return this.a.a2(0,$.u2().gau(),x.L).nq(0,A.B(this.b).ax.a)},
$S:0}
B.auE.prototype={
$0(){return this.a.a2(0,$.df().gau(),x.A).kj()},
$S:0}
B.bcG.prototype={
$1(d){var w=d.aw($.Bu(),x.g_)
d.aw($.X2(),x.cN)
return new B.uw(w,d.aw($.Bs(),x.G),d.aw($.Bq(),x.dc))},
$S:z+11}
B.bcE.prototype={
$1(d){return D.a6U},
$S:z+12}
B.bcK.prototype={
$1(d){return D.b1j},
$S:z+13}
B.bcD.prototype={
$1(d){return new B.r_(new A.cq(x.c3),D.aYu)},
$S:z+14}
B.bcd.prototype={
$1(d){return D.b_M},
$S:z+15}
B.beK.prototype={
$1(d){return D.aOt},
$S:z+16}
B.bco.prototype={
$1(d){return D.b0C},
$S:z+17}
B.bcC.prototype={
$1(d){return new B.qZ(new A.cq(x.eV),D.aXx)},
$S:z+18}
B.bcB.prototype={
$1(d){A.bC(2026,12,22,16,10,0,0)
return new B.qY(new A.cq(x.d1),A.a([new A.kT("Winter Break & Pre-Board Notice","Campus closes 29 Dec \u2013 6 Jan. Pre-Boards start 11 Jan 2027.","all",1312)],x.Z))},
$S:z+19}
B.bcA.prototype={
$1(d){var w="teacher",v=2026
return A.a([new A.hu("LOGIN","auth",w,"RBAC blocked: teacher attempted student APK login",C.b7,A.bC(v,12,23,8,41,0,0)),new A.hu("PAYMENT_VERIFIED","payments","razorpay_webhook","HMAC-SHA256 verified capture (\u20b917,500)",D.b3Y,A.bC(v,12,23,8,12,0,0)),new A.hu("UPDATE","attendance",w,"Corrected Roll #03 after medical slip verified",D.b3X,A.bC(v,12,23,8,5,0,0)),new A.hu("UPDATE","exam_results",w,"Rechecking correction (+2 marks in Q14)",D.b2X,A.bC(v,12,22,17,30,0,0)),new A.hu("EXPORT","fees_invoices","director","Exported Q3 defaulters CSV (48 rows)",C.b7,A.bC(v,12,22,14,15,0,0))],x.j)},
$S:z+20}
B.bcF.prototype={
$1(d){return this.afy(d)},
afy(d){var w=0,v=A.r(x.H),u,t,s,r,q
var $async$$1=A.n(function(e,f){if(e===1)return A.o(f,v)
for(;;)switch(w){case 0:q=!(A.hP()||C.n.aF(y.a,"https://")||C.n.aF(y.a,"http://"))
if(q){w=1
break}t=d.aw($.df(),x.K)
if(!(t instanceof A.fi)){w=1
break}w=3
return A.j(d.a2(0,$.aoT(),x.w).J5(t.a.b),$async$$1)
case 3:s=f
if(s instanceof A.al){r=s.a
d.a2(0,$.HW().gau(),x.eM).dH(0,r.a)
d.a2(0,$.bfn().gau(),x.o).sbN(0,r.b)
d.a2(0,$.bl9().gau(),x.g5).dH(0,r.c)
d.a2(0,$.blv().gau(),x.es).dH(0,r.d)
d.a2(0,$.bla().gau(),x.bw).dH(0,r.e)
d.a2(0,$.bfm().gau(),x.J).sbN(0,r.f)
d.a2(0,$.bfl().gau(),x.u).sbN(0,r.r)
d.a2(0,$.bld().gau(),x.D).dH(0,r.w)}case 1:return A.p(u,v)}})
return A.q($async$$1,v)},
$S:z+21};(function aliases(){var w=B.W1.prototype
w.amB=w.l})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.qf,[B.aVr,B.b8v,B.FR,B.oE])
v(A.ai,[B.a14,B.ahq,B.a9a,B.nx,B.GP,B.G3,B.ads,B.QZ,B.SE])
u(B.aYS,A.qQ)
v(A.k8,[B.aYT,B.b_H,B.auy,B.auz,B.auA,B.auB,B.auC,B.auq,B.auw,B.axA,B.axz,B.be8,B.be7,B.aIz,B.bdy,B.aX9,B.aXa,B.aX1,B.aXi,B.aXx,B.aXy,B.aXR,B.aXW,B.aXX,B.aXN,B.aXM,B.aXH,B.aXI,B.aXJ,B.aVz,B.aUc,B.bcz,B.auD,B.bcG,B.bcE,B.bcK,B.bcD,B.bcd,B.beK,B.bco,B.bcC,B.bcB,B.bcA,B.bcF])
u(B.agt,A.qU)
v(A.p_,[B.b_I,B.aQf,B.aur,B.aus,B.aut,B.auu,B.auv,B.be3,B.be4,B.be5,B.aui,B.auk,B.aul,B.aum,B.aun,B.auo,B.aXn,B.aXm,B.aXo,B.aXl,B.aXp,B.aXk,B.aXq,B.aXj,B.aXc,B.aXf,B.aXe,B.aXg,B.aXd,B.aX8,B.aX7,B.aXb,B.aX2,B.aX0,B.aX3,B.aX_,B.aX4,B.aWZ,B.aX5,B.aWY,B.aX6,B.aWX,B.aXh,B.aXs,B.aXt,B.aXu,B.aXv,B.aXw,B.aXr,B.aXz,B.aXA,B.aXB,B.aXC,B.aXS,B.aXT,B.aXU,B.aXV,B.aXQ,B.aXY,B.aXO,B.aXP,B.aXZ,B.aXG,B.aXF,B.aXE,B.aXK,B.aXD,B.auF,B.auG,B.auE])
v(A.p0,[B.b_J,B.b_K,B.aux,B.aup,B.be6,B.auj,B.aXL,B.aVA])
u(B.LF,A.Ng)
u(B.W1,A.aa)
u(B.agu,B.W1)
v(A.zs,[B.b_F,B.b_G])
u(B.a6W,A.vD)
u(B.aOv,I.a8u)
u(B.a52,A.by)
u(B.a5k,A.pT)
v(A.w,[B.jF,B.Jq,B.uw,B.km])
v(A.c3,[B.rK,B.r_,B.qZ,B.qY])
v(A.uo,[B.a0q,B.xY])
v(A.dg,[B.JS,B.JT,B.JU])
v(A.un,[B.aez,B.aeA,B.aeB])
w(B.W1,A.hk)})()
A.B8(b.typeUniverse,JSON.parse('{"a14":{"ai":[],"f":[]},"ahq":{"ai":[],"f":[]},"LF":{"a2":[],"f":[]},"agt":{"ao":[]},"agu":{"aa":["LF"]},"a9a":{"ai":[],"f":[]},"a6W":{"L":[],"bj":["L"],"K":[],"aS":[]},"a52":{"by":[],"aU":[],"f":[]},"rK":{"c3":["l<km>"],"c3.T":"l<km>"},"a0q":{"dg":[],"a2":[],"f":[]},"JS":{"dg":[],"a2":[],"f":[]},"aez":{"aa":["JS"]},"nx":{"ai":[],"f":[]},"JT":{"dg":[],"a2":[],"f":[]},"aeA":{"aa":["JT"]},"GP":{"ai":[],"f":[]},"G3":{"ai":[],"f":[]},"JU":{"dg":[],"a2":[],"f":[]},"aeB":{"aa":["JU"]},"ads":{"ai":[],"f":[]},"QZ":{"ai":[],"f":[]},"SE":{"ai":[],"f":[]},"xY":{"dg":[],"a2":[],"f":[]},"r_":{"c3":["l<hd>"],"c3.T":"l<hd>"},"qZ":{"c3":["l<jQ>"],"c3.T":"l<jQ>"},"qY":{"c3":["l<kT>"],"c3.T":"l<kT>"}}'))
var y={a:"https://smart-school.sumit-smart-school.workers.dev"}
var x=(function rtii(){var w=A.a8
return{T:w("k3"),G:w("oR"),R:w("j3"),g:w("h8<~>"),cN:w("qF"),A:w("mE"),K:w("iC"),cn:w("fW"),bp:w("ik"),u:w("qY"),J:w("qZ"),o:w("r_"),E:w("nU"),w:w("uw"),r:w("fF<h>"),a4:w("a1<pb>"),ez:w("a1<ac<h,w?>>"),t:w("a1<h>"),V:w("v<fC>"),aN:w("v<BM>"),I:w("v<ih>"),j:w("v<hu>"),Z:w("v<kT>"),k:w("v<hd>"),m:w("v<ac<h,h>>"),e3:w("v<w>"),gn:w("v<vq<l<ac<h,@>>>>"),e:w("v<km>"),_:w("v<+adm,name(h,h)>"),z:w("v<jQ>"),dR:w("v<iS>"),s:w("v<h>"),fI:w("v<lf>"),X:w("v<iV>"),p:w("v<f>"),n:w("v<e3>"),eQ:w("v<J>"),d1:w("cq<en<l<kT>>>"),c3:w("cq<en<l<hd>>>"),aQ:w("cq<en<l<km>>>"),eV:w("cq<en<l<jQ>>>"),P:w("l<fC>"),C:w("l<ih>"),v:w("l<hu>"),U:w("l<kT>"),Y:w("l<jF>"),Q:w("l<hd>"),fO:w("l<ac<h,@>>"),x:w("l<km>"),a:w("l<jQ>"),B:w("l<iV>"),dg:w("l<J>"),f:w("n2"),d:w("bh<h,w?>"),cv:w("ac<w?,w?>"),dv:w("a7<h,h>"),aa:w("iH"),aU:w("w"),dr:w("bpw"),aC:w("km"),l:w("rK"),eJ:w("c1<pb>"),d7:w("c1<ac<h,w?>>"),b:w("c1<h>"),cq:w("bB<h>"),h5:w("jq<oE>"),eM:w("fv<nU>"),g5:w("fv<l<fC>>"),bw:w("fv<l<ih>>"),D:w("fv<l<hu>>"),es:w("fv<l<iV>>"),F:w("fv<t>"),N:w("h"),aj:w("al<pb>"),M:w("al<ac<h,w?>>"),y:w("al<h>"),g_:w("or"),gZ:w("th"),L:w("no"),e7:w("aV<J>"),gc:w("f2"),O:w("cf<h>"),cc:w("aW<h>"),c1:w("cP"),q:w("qn"),a7:w("bc<y?>"),i:w("J"),S:w("t"),W:w("j3?"),dc:w("p1?"),h:w("ac<h,@>?"),c:w("w?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.a2u=new B.aOv()
D.a3C=new A.y(1,0.30980392156862746,0.23921568627450981,0.6196078431372549,C.w)
D.a56=new A.y(1,0.8392156862745098,0.8,0.9803921568627451,C.w)
D.Lq=w([],x.m)
D.aVc=w(["CSV must contain a header row and at least one data row."],x.s)
D.a61=new B.Jq(D.Lq,D.aVc)
D.a6U=new A.nU(1250,1178,62,60,245e5,428e6,1485e6,184e6,3,48)
D.a7l=new A.ba(18e5)
D.a80=new A.an(13,13,13,13)
D.a8c=new A.an(16,13,16,13)
D.a9M=new A.aN(60978,"MaterialIcons",null,!1)
D.a9O=new A.aN(61011,"MaterialIcons",null,!1)
D.aa0=new A.aN(61655,"MaterialIcons",null,!1)
D.aa3=new A.aN(61746,"MaterialIcons",null,!1)
D.BR=new A.aN(62495,"MaterialIcons",null,!1)
D.BW=new A.aN(62751,"MaterialIcons",null,!1)
D.aaa=new A.aN(62752,"MaterialIcons",null,!1)
D.aab=new A.aN(62784,"MaterialIcons",null,!1)
D.aai=new A.aN(63035,"MaterialIcons",null,!0)
D.aar=new A.aN(63428,"MaterialIcons",null,!1)
D.aat=new A.aN(63520,"MaterialIcons",null,!1)
D.aaM=new A.d5(G.kO,18,null,null,null)
D.aaR=new A.d5(D.BW,20,F.tp,null,null)
D.a9J=new A.aN(57704,"MaterialIcons",null,!1)
D.aaX=new A.d5(D.a9J,18,null,null,null)
D.C8=new A.aN(983657,"MaterialIcons",null,!1)
D.ab5=new A.d5(D.C8,18,null,null,null)
D.ab7=new A.d5(D.C8,null,null,null,null)
D.ab9=new A.d5(F.nx,20,null,null,null)
D.abd=new A.d5(D.BR,20,null,null,null)
D.abe=new A.d5(G.BO,18,null,null,null)
D.aaF=new A.aN(983649,"MaterialIcons",null,!0)
D.abf=new A.d5(D.aaF,18,null,null,null)
D.aa8=new A.aN(62268,"MaterialIcons",null,!1)
D.abg=new A.d5(D.aa8,null,null,null,null)
D.abh=new A.d5(G.uY,18,null,null,null)
D.aax=new A.aN(983241,"MaterialIcons",null,!1)
D.abi=new A.d5(D.aax,16,C.aq,null,null)
D.abn=new A.uR(null,null,null,"Audience",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.abp=new A.uR(null,null,null,"Priority",null,null,null,null,null,null,null,null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null)
D.a62=new A.eE(0.1,0,0.45,1)
D.abt=new A.dN(0.7038888888888889,1,D.a62)
D.a63=new A.eE(0,0,0.65,1)
D.abu=new A.dN(0.5555555555555556,0.8705555555555555,D.a63)
D.abv=new A.dN(0.185,0.6016666666666667,C.At)
D.a66=new A.eE(0.2,0,0.8,1)
D.abH=new A.dN(0,0.4166666666666667,D.a66)
D.bih=new A.iV("Dr. Meera Iyer","Mathematics",92,5,"28m ago",!0)
D.big=new A.iV("Mr. Vikram Nair","Physics",88,4,"1h ago",!0)
D.bif=new A.iV("Mr. Deepak Nair","Chemistry",68,1,"3 days ago",!1)
D.bii=new A.iV("Ms. Ananya Bose","English",85,3,"3h ago",!0)
D.aOt=w([D.bih,D.big,D.bif,D.bii],x.X)
D.bcS=new B.km("pr-1","Aarav Sharma","DPA-2026-014","Grade 9-A","Grade 10-A","Promoted","2025-26 -> 2026-27")
D.bcR=new B.km("pr-2","Kabir Malhotra","DPA-2024-002","Grade 12-A","Alumni","Graduated","2025-26")
D.aRY=w([D.bcS,D.bcR],x.e)
D.bnf=new A.d6("Entire School",null,null,null,null,null,null,null,null,null)
D.a72=new I.fF("all",D.bnf,C.cg,null,x.r)
D.bnr=new A.d6("Parents Only",null,null,null,null,null,null,null,null,null)
D.a78=new I.fF("parents",D.bnr,C.cg,null,x.r)
D.bnk=new A.d6("Students Only",null,null,null,null,null,null,null,null,null)
D.a7a=new I.fF("students",D.bnk,C.cg,null,x.r)
D.bnD=new A.d6("Staff Only",null,null,null,null,null,null,null,null,null)
D.a73=new I.fF("staff",D.bnD,C.cg,null,x.r)
D.aWH=w([D.a72,D.a78,D.a7a,D.a73],A.a8("v<fF<h>>"))
D.be4=new A.jQ("Class 10","A","Room 204","Dr. Meera Iyer",42,36)
D.be5=new A.jQ("Class 10","B","Room 206","Mr. Vikram Nair",40,36)
D.be3=new A.jQ("Class 9","A","Room 108","Mrs. Sunita Verma",38,34)
D.aXx=w([D.be4,D.be5,D.be3],x.z)
D.a6S=new B.JT(null)
D.a6T=new B.JU(null)
D.a6Q=new B.a0q(null)
D.a6R=new B.JS(null)
D.aYt=w([D.a6S,D.a6T,D.a6Q,D.a6R],A.a8("v<dg>"))
D.a9e=new A.hd("INV-2026-Q3-0418","Aarav Sharma","10 \u2013 A","+91 98765 43210",175e4,12,"3 days ago")
D.a9f=new A.hd("INV-2026-Q2-0309","Rohan Kulkarni","10 \u2013 B","+91 98111 22419",35e5,46,"Last week")
D.a9d=new A.hd("INV-2026-Q2-0194","Ishaan Mishra","9 \u2013 A","+91 98200 77812",248e4,38,null)
D.a9g=new A.hd("INV-2026-Q3-0512","Tanvi Malhotra","12 \u2013 A","+91 98711 90342",215e4,8,"Yesterday")
D.aYu=w([D.a9e,D.a9f,D.a9d,D.a9g],x.k)
D.a_q=new A.fC("6","A",96.4,1,"Ms. Neha Rao")
D.a_A=new A.fC("6","B",92,3,"Mr. Amit Sinha")
D.a_B=new A.fC("7","A",95.1,2,"Mrs. Kavita Jain")
D.a_z=new A.fC("7","B",86.5,5,"Mr. Rohit Das")
D.a_u=new A.fC("8","A",93.8,2,"Ms. Ritu Khanna")
D.a_w=new A.fC("8","B",91.2,3,"Mr. Vivek Joshi")
D.a_y=new A.fC("9","A",89.4,4,"Mrs. Sunita Verma")
D.a_s=new A.fC("9","B",84,6,"Mr. Deepak Nair")
D.a_x=new A.fC("10","A",96,2,"Dr. Meera Iyer")
D.a_r=new A.fC("10","B",92.5,3,"Mr. Vikram Nair")
D.a_v=new A.fC("11","A",90.2,4,"Ms. Ananya Bose")
D.a_t=new A.fC("12","A",97.2,1,"Mr. Arjun Kapoor")
D.b_M=w([D.a_q,D.a_A,D.a_B,D.a_z,D.a_u,D.a_w,D.a_y,D.a_s,D.a_x,D.a_r,D.a_v,D.a_t],x.V)
D.a3p=new A.ih("Class 12 \u2013 A",86.4,100)
D.a3s=new A.ih("Class 10 \u2013 A",83.2,97.6)
D.a3t=new A.ih("Class 10 \u2013 B",76.8,94.1)
D.a3r=new A.ih("Class 9 \u2013 A",72.5,91)
D.a3q=new A.ih("Class 9 \u2013 B",66.2,86.4)
D.b0C=w([D.a3p,D.a3s,D.a3t,D.a3r,D.a3q],x.I)
D.bdy=new A.GU("DPA-2024-018","Vivaan Kapoor")
D.b0Q=w([D.bdy],x._)
D.a9c=new B.jF("Jul",38.2,4.1)
D.a9a=new B.jF("Aug",41.5,3.4)
D.a9b=new B.jF("Sep",36.8,6.2)
D.a98=new B.jF("Oct",44.1,5)
D.a97=new B.jF("Nov",39.6,7.4)
D.a99=new B.jF("Dec",42.8,18.4)
D.b1j=w([D.a9c,D.a9a,D.a9b,D.a98,D.a97,D.a99],A.a8("v<jF>"))
D.b1t=w(["full_name","email","role"],x.s)
D.bdj=new A.GU("DPA-2026-009","Diya Verma")
D.bdo=new A.GU("DPA-2026-004","Ananya Gupta")
D.b2C=w([D.bdj,D.bdo],x._)
D.b2X=w(["marks_obtained","grade"],x.s)
D.b3X=w(["status","remarks"],x.s)
D.b3Y=w(["status","webhook_verified","paid_at"],x.s)
D.btj=new B.oE(0,"today")
D.a__=new B.oE(1,"month")
D.btk=new B.oE(2,"term")
D.b4R=w([D.btj,D.a__,D.btk],A.a8("v<oE>"))
D.b9y=new B.a5k(null)
D.b9E={student:0,parent:1,teacher:2,staff:3,admin:4}
D.bfo=new A.eg(D.b9E,5,A.a8("eg<h>"))
D.bnE=new A.d6("School-wide notice broadcasted via FCM.",null,null,null,null,null,null,null,null,null)
D.bh7=new H.ks(D.bnE,null,null,null,null,null,null,null,null,null,null,null,null,F.aY,!1,null,null,null,C.W,null)
D.bnp=new A.d6("CSV generated & EXPORT audit event logged.",null,null,null,null,null,null,null,null,null)
D.bha=new H.ks(D.bnp,null,null,null,null,null,null,null,null,null,null,null,null,F.aY,!1,null,null,null,C.W,null)
D.bhR=new A.al(C.q0,x.M)
D.bl5=new E.q2(!0,G.qc,null,null,null,null,G.bC,8,null,null,null,null,null,null,null,null,null,null,null,null)
D.bn8=new A.d6("Email Invoice Reminder",null,null,null,null,null,null,null,null,null)
D.bni=new A.d6("WhatsApp Business Alert",null,null,null,null,null,null,null,null,null)
D.bnt=new A.d6("Instant Push (FCM)",null,null,null,null,null,null,null,null,null)
D.bpd=new A.cf("dir_audit",x.O)
D.bpe=new A.cf("dir_broadcasts",x.O)
D.bpf=new A.cf("dir_classes",x.O)
D.bpg=new A.cf("dir_csv",x.O)
D.hi=new B.aVr(0,"flat")
D.y4=new B.FR(0,"classes")
D.ZC=new B.FR(1,"csvUsers")
D.ZD=new B.FR(2,"broadcasts")
D.ZE=new B.FR(3,"auditLog")
D.bus=new B.b8v(0,"material")})();(function lazyInitializers(){var w=a.lazyFinal
w($,"bYD","aoU",()=>A.iw(new B.bdy(),x.l,x.x))
w($,"bUJ","bwI",()=>E.bhm(0,"en_IN","\u20b9"))
w($,"bY_","x5",()=>H.kw(new B.bcz(),x.S))
w($,"bY6","aoT",()=>A.it(new B.bcG(),x.w))
w($,"bY4","HW",()=>H.kw(new B.bcE(),x.E))
w($,"bY9","byF",()=>H.kw(new B.bcK(),x.Y))
w($,"bY3","bfn",()=>A.iw(new B.bcD(),x.o,x.Q))
w($,"bXA","bl9",()=>H.kw(new B.bcd(),x.P))
w($,"bZ6","blv",()=>H.kw(new B.beK(),x.B))
w($,"bXN","bla",()=>H.kw(new B.bco(),x.C))
w($,"bY2","bfm",()=>A.iw(new B.bcC(),x.J,x.a))
w($,"bY1","bfl",()=>A.iw(new B.bcB(),x.u,x.U))
w($,"bY0","bld",()=>H.kw(new B.bcA(),x.v))
w($,"bY5","byD",()=>F.t0.$1$1(new B.bcF(),x.H))})()};
(a=>{a["XZrOqppWpGpdJ+kGIBIllabirHw="]=a.current})($__dart_deferred_initializers__);