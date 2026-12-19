/* Physics Lab · mô hình 3D sát thực tế (12/2026)
   Gắn khung 3D vào trang mô hình (#mh-<slug>) khi slug có cảnh 3D. Cảnh đọc thanh kéo của trang. */
(function(){
'use strict';
var THREE_URL='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var SCENES={};
var three=null;
function loadThree(){
  if(window.THREE)return Promise.resolve(window.THREE);
  if(three)return three;
  three=new Promise(function(ok,no){var s=document.createElement('script');s.src=THREE_URL;s.onload=function(){window.THREE?ok(window.THREE):no()};s.onerror=no;document.head.appendChild(s)});
  return three;
}
function fmt(x,d){return Number(x).toLocaleString('vi-VN',{minimumFractionDigits:d,maximumFractionDigits:d})}
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}

/* Đọc thanh kéo của trang theo tên nhãn */
function slider(label){
  var labs=document.querySelectorAll('main label');
  for(var i=0;i<labs.length;i++){if(labs[i].textContent.trim().indexOf(label)===0){var id=labs[i].getAttribute('for');var inp=id&&document.getElementById(id);if(inp)return inp}}
  return null;
}
function val(label,def){var s=slider(label);return s?parseFloat(s.value):def}

/* ---------- Vật liệu và ánh sáng dùng chung ---------- */
function canvasTex(T,w,h,draw,rep){
  var c=document.createElement('canvas');c.width=w;c.height=h;var g=c.getContext('2d');draw(g,w,h);
  var t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;
  if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep[0],rep[1])}
  return t;
}
function woodTex(T,base,dark,rep){
  return canvasTex(T,1024,256,function(g,w,h){
    g.fillStyle=base;g.fillRect(0,0,w,h);
    for(var i=0;i<260;i++){
      var y=Math.random()*h, a=.04+Math.random()*.1, th=.6+Math.random()*2.2;
      g.strokeStyle='rgba('+dark+','+a+')';g.lineWidth=th;g.beginPath();
      var ph=Math.random()*6, amp=1+Math.random()*4;
      for(var x=0;x<=w;x+=16){var yy=y+Math.sin(x/90+ph)*amp+Math.sin(x/23+ph*2)*.6;x?g.lineTo(x,yy):g.moveTo(x,yy)}
      g.stroke();
    }
    for(var k=0;k<5;k++){var cx=Math.random()*w,cy=Math.random()*h;var gr=g.createRadialGradient(cx,cy,1,cx,cy,18+Math.random()*20);gr.addColorStop(0,'rgba('+dark+',.35)');gr.addColorStop(1,'rgba('+dark+',0)');g.fillStyle=gr;g.beginPath();g.ellipse(cx,cy,40,9,0,0,7);g.fill()}
  },rep);
}
function labelTex(T,bg,fg,text,w,h,font){
  return canvasTex(T,w,h,function(g){g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.font=font;g.textAlign='center';g.textBaseline='middle';g.fillText(text,w/2,h/2)});
}
/* Phòng ảo để kim loại có phản chiếu thật */
function roomEnv(T,renderer){
  var s=new T.Scene();var room=new T.Mesh(new T.BoxGeometry(30,14,30),new T.MeshStandardMaterial({color:0x8c8296,side:T.BackSide,roughness:1}));room.position.y=5;s.add(room);
  function panel(w,h,x,y,z,ry,rx,i,col){var m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(col||0xffffff).multiplyScalar(i)}));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,0);s.add(m)}
  panel(10,5,0,11.9,0,0,Math.PI/2,7,0xfff1dc);
  panel(6,8,-14.9,5,-3,Math.PI/2,0,3.2,0xffe2c0);
  panel(8,6,14.9,6,4,-Math.PI/2,0,2.2,0xd8e6ff);
  panel(12,3,0,4,-14.9,0,0,1.4);
  var pm=new T.PMREMGenerator(renderer);var env=pm.fromScene(s,.04).texture;pm.dispose();return env;
}
function softShadowTex(T){
  return canvasTex(T,256,256,function(g,w,h){var gr=g.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(.6,'rgba(0,0,0,.18)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,w,h)});
}
function tube(T,pts,r,mat,closed,seg){var c=new T.CatmullRomCurve3(pts,!!closed,'catmullrom',.15);var m=new T.Mesh(new T.TubeGeometry(c,seg||pts.length*12,r,10,!!closed),mat);m.castShadow=true;m.receiveShadow=true;m.userData.curve=c;return m}
function rrect(T,w,l,r,y0){/* hình chữ nhật bo góc trong mặt phẳng x–z cục bộ của khung (x: ngang, y: dọc trục z) */
  var pts=[],n=6,hw=w/2,hl=l/2;
  var corners=[[hw-r,hl-r,0],[-(hw-r),hl-r,Math.PI/2],[-(hw-r),-(hl-r),Math.PI],[hw-r,-(hl-r),Math.PI*1.5]];
  corners.forEach(function(c){for(var i=0;i<=n;i++){var a=c[2]+i/n*Math.PI/2;pts.push(new T.Vector3(c[0]+Math.cos(a)*r,0,c[1]+Math.sin(a)*r))}});
  return pts;
}

/* ---------- Khung 3D chung: sân khấu, máy quay kéo xoay, nhãn ---------- */
function Stage(T,host,opt){
  var self=this;this.T=T;
  var r=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});
  r.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  r.outputEncoding=T.sRGBEncoding;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;
  r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.physicallyCorrectLights=true;
  host.appendChild(r.domElement);
  this.r=r;this.host=host;
  var sc=new T.Scene();sc.environment=roomEnv(T,r);this.scene=sc;
  var cam=new T.PerspectiveCamera(32,1,.5,400);this.cam=cam;
  this.orb={az:opt.az||.6,el:opt.el||.42,d:opt.d||34,tx:opt.target||[0,4,0],min:opt.min||18,max:opt.max||70};
  this.goal={az:this.orb.az,el:this.orb.el,d:this.orb.d};
  var key=new T.DirectionalLight(0xfff0dd,2.6);key.position.set(-14,24,12);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0004;key.shadow.radius=3;
  var sh=key.shadow.camera;sh.left=-18;sh.right=18;sh.top=18;sh.bottom=-18;sh.near=1;sh.far=70;sc.add(key);
  var rim=new T.DirectionalLight(0xc8d8ff,1.1);rim.position.set(16,10,-14);sc.add(rim);
  sc.add(new T.HemisphereLight(0xfff4e6,0x2a2032,.45));
  /* mặt bàn gỗ */
  var top=new T.Mesh(new T.BoxGeometry(70,1.6,44),new T.MeshStandardMaterial({map:woodTex(T,'#9a6a43','60,34,16',[2,1]),roughness:.62,metalness:0,envMapIntensity:.6}));
  top.position.y=-.8;top.receiveShadow=true;sc.add(top);
  this.labels=[];this.lblOn=true;
  var drag=null,moved=0,cv=r.domElement,pts={},pinch=0;
  function pd(){var k=Object.keys(pts);if(k.length<2)return 0;var a=pts[k[0]],b=pts[k[1]];return Math.hypot(a.x-b.x,a.y-b.y)}
  cv.addEventListener('pointerdown',function(e){pts[e.pointerId]={x:e.clientX,y:e.clientY};pinch=pd();drag={x:e.clientX,y:e.clientY};moved=0;cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointerup',function(e){delete pts[e.pointerId];pinch=pd()});cv.addEventListener('pointercancel',function(e){delete pts[e.pointerId];pinch=pd()});
  cv.addEventListener('pointermove',function(e){if(pts[e.pointerId])pts[e.pointerId]={x:e.clientX,y:e.clientY};
    if(pinch){var nd=pd();if(nd){self.goal.d=Math.max(self.orb.min,Math.min(self.orb.max,self.goal.d*pinch/nd));pinch=nd}return}
    if(!drag)return;var dx=e.clientX-drag.x,dy=e.clientY-drag.y;moved+=Math.abs(dx)+Math.abs(dy);self.goal.az-=dx*.007;self.goal.el=Math.max(.08,Math.min(1.25,self.goal.el+dy*.005));drag={x:e.clientX,y:e.clientY}});
  cv.addEventListener('pointerup',function(){drag=null});cv.addEventListener('pointercancel',function(){drag=null});
  cv.addEventListener('wheel',function(e){if(!e.ctrlKey&&!e.metaKey&&!e.altKey&&Math.abs(e.deltaY)<4)return;e.preventDefault();self.goal.d=Math.max(self.orb.min,Math.min(self.orb.max,self.goal.d*(1+Math.sign(e.deltaY)*.07)))},{passive:false});
  if(host.clientWidth<560){this.lblOn=false;this.orb.tx=[this.orb.tx[0],this.orb.tx[1]+1.6,this.orb.tx[2]];this.orb.d=this.goal.d=this.orb.d*1.08}
  this.ro=new ResizeObserver(function(){self.resize()});this.ro.observe(host);this.resize();
}
Stage.prototype.resize=function(){var w=this.host.clientWidth,h=this.host.clientHeight;if(!w||!h)return;this.r.setSize(w,h,false);this.cam.aspect=w/h;this.cam.fov=w<560?40:32;this.cam.updateProjectionMatrix()};
Stage.prototype.label=function(text,obj,off){var d=el('div','pl3d-lbl',text+'<i></i>');this.host.appendChild(d);this.labels.push({d:d,o:obj,off:new this.T.Vector3().fromArray(off||[0,0,0])});return d};
Stage.prototype.frame=function(){
  var T=this.T,o=this.orb,g=this.goal,k=.12;o.az+=(g.az-o.az)*k;o.el+=(g.el-o.el)*k;o.d+=(g.d-o.d)*k;
  this.cam.position.set(o.tx[0]+o.d*Math.cos(o.el)*Math.sin(o.az),o.tx[1]+o.d*Math.sin(o.el),o.tx[2]+o.d*Math.cos(o.el)*Math.cos(o.az));
  this.cam.lookAt(o.tx[0],o.tx[1],o.tx[2]);
  this.r.render(this.scene,this.cam);
  var W=this.host.clientWidth,H=this.host.clientHeight,v=new T.Vector3(),on=this.lblOn;
  for(var i=0;i<this.labels.length;i++){var L=this.labels[i];L.o.getWorldPosition(v);v.add(L.off).project(this.cam);
    var vis=on&&v.z<1&&Math.abs(v.x)<1.1&&Math.abs(v.y)<1.1;L.d.style.opacity=vis?1:0;
    L.d.style.transform='translate('+((v.x*.5+.5)*W)+'px,'+((-v.y*.5+.5)*H)+'px) translate(-50%,calc(-100% - 18px))'}
};
Stage.prototype.dispose=function(){this.ro.disconnect();this.r.dispose();this.r.forceContextLoss&&this.r.forceContextLoss()};

/* ================= Cảnh: động cơ điện một chiều ================= */
SCENES['dong-co-dien-moment']={
  tag:'Mô hình 3D · Động cơ điện một chiều',
  note:'<b>Xem gì trong hình:</b> dòng điện (chấm vàng) đi qua chổi than, vành góp rồi vào khung dây. Hai cạnh khung nằm trong từ trường của hai nam châm chịu hai lực từ ngược chiều (mũi tên cam), tạo momen làm khung quay. Cứ mỗi nửa vòng, vành góp đổi chiều dòng điện trong khung nên khung quay mãi một chiều. Bấm <b>Có vành góp</b> để bỏ vành góp và xem khung chỉ lắc qua lại. Hình chạy chậm để dễ nhìn.',
  build:function(T,st,ui){
    var sc=st.scene,parts={};
    var M={
      ply:new T.MeshStandardMaterial({map:woodTex(T,'#d9b98c','120,80,40',[1,1]),roughness:.55,envMapIntensity:.7}),
      red:new T.MeshPhysicalMaterial({color:0xc8241f,roughness:.32,clearcoat:.6,clearcoatRoughness:.25}),
      blue:new T.MeshPhysicalMaterial({color:0x1d4fbf,roughness:.32,clearcoat:.6,clearcoatRoughness:.25}),
      iron:new T.MeshStandardMaterial({color:0x3b3d42,metalness:.85,roughness:.42}),
      steel:new T.MeshStandardMaterial({color:0xd6d8dc,metalness:1,roughness:.22}),
      brass:new T.MeshStandardMaterial({color:0xd1a84b,metalness:1,roughness:.3}),
      copper:new T.MeshPhysicalMaterial({color:0xc06a3a,metalness:1,roughness:.28,clearcoat:.8,clearcoatRoughness:.15}),
      copperBright:new T.MeshStandardMaterial({color:0xe39a63,metalness:1,roughness:.2}),
      carbon:new T.MeshStandardMaterial({color:0x2a2a2c,roughness:.9}),
      black:new T.MeshStandardMaterial({color:0x17171a,roughness:.55}),
      blackPl:new T.MeshPhysicalMaterial({color:0x141416,roughness:.35,clearcoat:.4}),
      wireR:new T.MeshPhysicalMaterial({color:0xd0262b,roughness:.4,clearcoat:.5}),
      wireK:new T.MeshPhysicalMaterial({color:0x1b1b1e,roughness:.4,clearcoat:.5})
    };
    function add(geo,mat,x,y,z,parent){var m=new T.Mesh(geo,mat);m.position.set(x||0,y||0,z||0);m.castShadow=true;m.receiveShadow=true;(parent||sc).add(m);return m}
    /* bóng mềm dưới đế */
    var blob=new T.Mesh(new T.PlaneGeometry(34,22),new T.MeshBasicMaterial({map:softShadowTex(T),transparent:true,depthWrite:false}));blob.rotation.x=-Math.PI/2;blob.position.y=.01;sc.add(blob);
    /* đế gỗ dán, cạnh vát */
    var base=add(new T.BoxGeometry(26,1.2,16),M.ply,0,.6,0);parts.base=base;
    add(new T.BoxGeometry(26.2,.12,16.2),new T.MeshStandardMaterial({color:0x8a6239,roughness:.7}),0,.06,0);
    /* hai nam châm có gông sắt, mặt cực cong */
    function magnet(side){
      var g=new T.Group();g.position.set(side*6.2,1.2,0);sc.add(g);
      add(new T.BoxGeometry(3.2,.5,7.6),M.iron,0,.25,0,g);
      var body=add(new T.BoxGeometry(2.6,6.4,6.6),side<0?M.red:M.blue,0,3.7,0,g);
      /* mặt cực bằng sắt, cong ôm lấy khung dây */
      var sh=new T.Shape(),R=3.9,A=.6,n=24;
      for(var i=0;i<=n;i++){var a=-A+2*A*i/n;var x=R*Math.cos(a),y=R*Math.sin(a);i?sh.lineTo(x,y):sh.moveTo(x,y)}
      sh.lineTo(4.95,R*Math.sin(A)+.25);sh.lineTo(4.95,-R*Math.sin(A)-.25);sh.closePath();
      var pg=new T.ExtrudeGeometry(sh,{depth:6.4,bevelEnabled:true,bevelThickness:.06,bevelSize:.06,bevelSegments:2,curveSegments:24});pg.translate(0,0,-3.2);
      if(side<0)pg.scale(-1,1,1);
      var face=add(pg,M.iron,0,4.9,0);
      var letter=new T.Mesh(new T.PlaneGeometry(1.7,1.7),new T.MeshStandardMaterial({map:labelTex(T,side<0?'#c8241f':'#1d4fbf','#fff7ea',side<0?'N':'S',128,128,'900 104px Arial'),roughness:.4}));
      letter.position.set(0,4.4,3.31);g.add(letter);
      var letter2=letter.clone();letter2.position.set(side*1.31,4.4,0);letter2.rotation.y=side*Math.PI/2;g.add(letter2);
      var top=add(new T.BoxGeometry(2.7,.08,6.7),new T.MeshStandardMaterial({color:side<0?0xb3201c:0x1a46a8,roughness:.3}),0,6.92,0,g);
      return g;
    }
    parts.N=magnet(-1);parts.S=magnet(1);
    /* trục quay dọc z, cao y=4.9 */
    var AX=4.9;
    function post(z){var g=new T.Group();g.position.set(0,1.2,z);sc.add(g);
      add(new T.BoxGeometry(2.2,.35,1.6),M.iron,0,.18,0,g);
      add(new T.BoxGeometry(.5,AX-1.2,1),new T.MeshStandardMaterial({color:0xb9bec6,metalness:.9,roughness:.35}),0,(AX-1.2)/2,0,g);
      var bush=add(new T.CylinderGeometry(.55,.55,1.1,32),M.brass,0,AX-1.2,0,g);bush.rotation.x=Math.PI/2;return g}
    post(-5.4);post(6.2);
    var rot=new T.Group();rot.position.set(0,AX,0);sc.add(rot);parts.rotor=rot;
    var shaft=add(new T.CylinderGeometry(.16,.16,14,24),M.steel,0,0,.4,rot);shaft.rotation.x=Math.PI/2;
    /* lõi đỡ khung bằng nhựa */
    add(new T.BoxGeometry(.5,.5,7.4),M.blackPl,0,0,0,rot);
    /* khung dây: nhiều vòng dây đồng emay */
    var coilG=new T.Group();rot.add(coilG);parts.coil=coilG;
    var coilW=5.0,coilL=7.4,path=null;
    function buildCoil(N,S){
      while(coilG.children.length){var c=coilG.children.pop();c.geometry.dispose()}
      var side=Math.max(3.4,Math.min(6.4,Math.sqrt(S)*1.1));coilW=side;
      var turns=Math.max(2,Math.min(9,Math.round(Math.log(N+1)*1.7)));
      for(var i=0;i<turns;i++){var a=i/turns*Math.PI*2,ox=Math.cos(a)*.18*(i%3?1:.5),oy=Math.sin(a)*.18;
        var pts=rrect(T,coilW,coilL,.5).map(function(p){return new T.Vector3(p.x+ox*.6,oy,p.z)});
        var m=tube(T,pts,.14,M.copper,true,160);coilG.add(m);}
      path=new T.CatmullRomCurve3(rrect(T,coilW,coilL,.5),true,'catmullrom',.15);
      var rr=add(new T.BoxGeometry(coilW-.4,.22,.4),M.blackPl,0,0,-3.6,coilG);var rr2=rr.clone();rr2.position.z=3.6;coilG.add(rr2);
      [-1,1].forEach(function(s){coilG.add(tube(T,[new T.Vector3(s*(coilW/2-.7),.05,coilL/2-.1),new T.Vector3(s*1.1,.25,4.3),new T.Vector3(s*.66,0,4.85)],.07,M.copper,false,30))});
    }
    /* vành góp: hai nửa ống đồng có khe hở */
    var comm=new T.Group();comm.position.z=5.3;rot.add(comm);
    for(var h=0;h<2;h++){var seg=add(new T.CylinderGeometry(.62,.62,1.3,32,1,false,h*Math.PI+.12,Math.PI-.24),M.copperBright,0,0,0,comm);seg.rotation.x=Math.PI/2;}
    var hub=add(new T.CylinderGeometry(.5,.5,1.36,24),M.blackPl,0,0,0,comm);hub.rotation.x=Math.PI/2;
    parts.comm=comm;
    /* dây nối từ khung về vành góp */
    /* chổi than và lá đồng */
    var brushes=[];
    [-1,1].forEach(function(s){
      var g=new T.Group();g.position.set(s*1.07,AX,5.3);sc.add(g);
      var b=add(new T.BoxGeometry(.9,.6,.7),M.carbon,0,0,0,g);
      var leaf=add(new T.BoxGeometry(.08,AX-.4,.6),M.brass,s*.5,-(AX-.4)/2+.2,0,g);
      add(new T.BoxGeometry(1.2,.3,1.2),M.black,s*.5,-(AX-1.2)+.1-.05,0,g);
      brushes.push(g);
    });
    parts.brush=brushes[0];
    /* hộp pin 2 viên AA và dây nối */
    var box=new T.Group();box.position.set(8.6,1.2,5.4);box.rotation.y=-.12;sc.add(box);parts.batt=box;
    add(new T.BoxGeometry(6.6,.9,3.4),M.blackPl,0,.45,0,box);
    var wrap=labelTex(T,'#1f2a6b','#ffd24d','1,5 V  AA',512,128,'800 56px Arial');wrap.wrapS=T.RepeatWrapping;
    for(var k=0;k<2;k++){var cell=add(new T.CylinderGeometry(.7,.7,5,40),new T.MeshPhysicalMaterial({map:wrap,metalness:.3,roughness:.3,clearcoat:.8}),0,1.15,(k-.5)*1.5,box);cell.rotation.z=Math.PI/2;
      var cap=add(new T.CylinderGeometry(.28,.28,.25,20),M.steel,(k?-1:1)*2.6,1.15,(k-.5)*1.5,box);cap.rotation.z=Math.PI/2;}
    var wa=[new T.Vector3(5.5,1.9,4.7),new T.Vector3(3.2,1.5,6.2),new T.Vector3(2.2,1.3,5.6),new T.Vector3(2.05,1.45,5.3)];
    sc.add(tube(T,wa,.12,M.wireR));
    var wb=[new T.Vector3(5.4,1.9,6.3),new T.Vector3(1,1.45,8.2),new T.Vector3(-1.6,1.4,6.6),new T.Vector3(-2.05,1.45,5.3)];
    sc.add(tube(T,wb,.12,M.wireK));
    /* đường sức từ (mờ) giữa hai cực */
    var field=new T.Group();sc.add(field);
    var lineMat=new T.MeshBasicMaterial({color:0x9fd2ff,transparent:true,opacity:.55,depthWrite:false});
    var coneMat=new T.MeshBasicMaterial({color:0xbfe2ff,transparent:true,opacity:.7,depthWrite:false});
    /* từ trường đều giữa hai mặt cực: đường thẳng song song, đi từ mặt cực N sang mặt cực S, mũi tên đặt sát mặt cực N */
    [-1.9,-1,1,1.9].forEach(function(dy){var fx=Math.sqrt(3.9*3.9-dy*dy)-.05;
      [-2.8,-1.4,0,1.4,2.8].forEach(function(z){
        var ln=new T.Mesh(new T.CylinderGeometry(.022,.022,2*fx,6),lineMat);ln.rotation.z=Math.PI/2;ln.position.set(0,AX+dy,z);field.add(ln);
        var cn=new T.Mesh(new T.ConeGeometry(.11,.32,12),coneMat);cn.rotation.z=-Math.PI/2;cn.position.set(-fx+.45,AX+dy,z);field.add(cn);
        var cn2=cn.clone();cn2.position.x=fx-.45;field.add(cn2);});});
    parts.field=field;
    /* dòng điện: chấm sáng chạy trên khung */
    var dots=[],dm=new T.MeshBasicMaterial({color:0xffd84a});
    for(var q=0;q<26;q++){var d=new T.Mesh(new T.SphereGeometry(.13,12,12),dm);rot.add(d);dots.push(d)}
    /* lực từ lên hai cạnh dài */
    var arrows=[];
    for(var a2=0;a2<2;a2++){var ar=new T.ArrowHelper(new T.Vector3(0,1,0),new T.Vector3(),2.4,0xff7a1a,.7,.42);ar.line.material.linewidth=3;sc.add(ar);arrows.push(ar);
      var shaftA=new T.Mesh(new T.CylinderGeometry(.08,.08,1,10),new T.MeshBasicMaterial({color:0xff7a1a}));ar.add(shaftA);ar.userData.s=shaftA}
    /* nhãn */
    st.label('Nam châm (cực Bắc)',parts.N,[0,7.6,0]);
    st.label('Nam châm (cực Nam)',parts.S,[0,7.6,0]);
    st.label('Khung dây đồng',coilG,[0,1.8,-2]);
    st.label('Vành góp',comm,[0,1,0]);
    st.label('Chổi than',brushes[1],[0.8,.6,0]);
    st.label('Pin 2 × 1,5 V',box,[0,2,0]);
    var S={th:Math.PI/2,w:0,run:true,comm:true,showF:true,showB:true,N:-1,Sa:-1,userTheta:null};
    var lastTheta=null;
    function params(){return{N:val('Số vòng',100),B:val('Cảm ứng từ',.3),I:val('Dòng điện',2),S:val('Diện tích khung',20),th:val('Góc θ',90)}}
    function refresh(p){if(p.N!==S.N||p.S!==S.Sa){S.N=p.N;S.Sa=p.S;buildCoil(p.N,p.S)}}
    var tmp=new T.Vector3();
    return {
      ui:[{id:'run',label:'Tạm dừng',alt:'Chạy',pressed:false},{id:'comm',label:'Có vành góp',alt:'Đã bỏ vành góp',toggle:true,on:true},{id:'F',label:'Lực từ',toggle:true,on:true},{id:'B',label:'Đường sức',toggle:true,on:true},{id:'L',label:'Tên bộ phận',toggle:true,on:true}],
      onUI:function(id,on){if(id==='run'){S.run=!S.run;ui.set('run',S.run)}if(id==='comm')S.comm=on;if(id==='F')S.showF=on;if(id==='B'){S.showB=on;field.visible=on}if(id==='L')st.lblOn=on},
      tick:function(dt,t){
        var p=params();refresh(p);
        if(lastTheta===null)lastTheta=p.th;
        if(p.th!==lastTheta){lastTheta=p.th;S.th=p.th*Math.PI/180;S.w=0;S.run=false;ui.set('run',false)}
        var Mmax=p.N*p.B*p.I*p.S*1e-4;               /* N·m */
        var sin=Math.sin(S.th), dir=S.comm?(sin>=0?1:-1):1;
        var M=Mmax*sin*dir;                          /* có vành góp: luôn cùng chiều */
        if(S.run){
          var target=Math.min(7,.8+Math.sqrt(Mmax)*4.2);          /* tốc độ hiển thị, rad/s (chiếu chậm) */
          if(S.comm){S.w+=(target*(.55+.45*Math.abs(sin))-S.w)*Math.min(1,dt*2.2)}
          else{var k=Math.min(20,Mmax*120+2);S.w+=(k*sin-1.2*S.w)*dt;}
          if(reduce)S.w=Math.min(S.w,1.2);
          S.th+=S.w*dt;
        }
        S.th=((S.th%(2*Math.PI))+2*Math.PI)%(2*Math.PI);
        rot.rotation.z=-S.th+Math.PI/2;
        /* chiều dòng điện trên khung (cục bộ) */
        var cur=S.comm?(Math.sin(S.th)>=0?1:-1):1;
        if(path){for(var i=0;i<dots.length;i++){var u=((i/dots.length)-t*.22*cur)%1;u=(u+1)%1;path.getPointAt(u,tmp);dots[i].position.set(tmp.x,tmp.y,tmp.z);dots[i].visible=S.run||true}}
        /* lực: cạnh dài song song trục z, B dọc x, F dọc ±y */
        for(var a=0;a<2;a++){var s=a?1:-1;var lx=s*coilW/2;
          var wx=Math.cos(rot.rotation.z)*lx, wy=AX+Math.sin(rot.rotation.z)*lx;
          var fy=(a?-1:1)*cur;var len=1.2+Math.min(2.4,Mmax*12);
          arrows[a].position.set(wx,wy,0);arrows[a].setDirection(tmp.set(0,fy,0));arrows[a].setLength(len,.7,.42);
          arrows[a].userData.s.scale.y=len-.7;arrows[a].userData.s.position.y=(len-.7)/2;arrows[a].visible=S.showF}
        var rpm=Math.abs(S.w)/(2*Math.PI)*60;
        var deg=Math.round(S.th*180/Math.PI)%360;
        ui.read('M','Momen lúc này',fmt(Math.abs(M),4)+' N·m');
        ui.read('a','Góc θ',deg+'°');
        ui.read('r','Tốc độ',S.run?fmt(rpm,0)+' vòng/phút':'đang dừng');
      }
    };
  },
  legend:[['#ffd84a','Dòng điện'],['#ff7a1a','Lực từ'],['#9fd2ff','Đường sức từ (từ N sang S)']],
  view:{az:.32,el:.52,d:38,target:[0,3.8,.6],min:16,max:64}
};

/* ---------- Gắn vào trang ---------- */
var live=null;
function mount(slug){
  var def=SCENES[slug];if(!def)return;
  var main=document.querySelector('main');if(!main)return;
  var col=main.querySelector('.grid .space-y-4');if(!col)return;
  if(col.querySelector('.pl3d'))return;
  unmount();
  var box=el('section','pl3d');box.setAttribute('aria-label',def.tag);
  var stage=el('div','pl3d-stage');var top=el('div','pl3d-top');top.appendChild(el('span','pl3d-tag',def.tag));var read=el('div','pl3d-read');top.appendChild(read);
  var load=el('div','pl3d-load','Đang dựng mô hình 3D...');stage.appendChild(top);stage.appendChild(load);
  if(def.legend)stage.appendChild(el('div','pl3d-key',def.legend.map(function(k){return '<span><i style="background:'+k[0]+'"></i>'+k[1]+'</span>'}).join('')));
  var bar=el('div','pl3d-bar');var note=el('div','pl3d-note',def.note);
  box.appendChild(stage);box.appendChild(bar);box.appendChild(note);
  col.insertBefore(box,col.firstChild);
  var ctx={box:box,stop:false};live=ctx;
  loadThree().then(function(T){
    if(ctx.stop)return;
    var st;try{st=new Stage(T,stage,def.view||{})}catch(e){load.textContent='Máy này chưa hiển thị được hình 3D. Đồ thị bên dưới vẫn dùng được.';return}
    ctx.st=st;load.remove();
    var reads={};
    var ui={read:function(k,lab,v){var c=reads[k];if(!c){c=reads[k]=el('div','pl3d-chip',lab+'<b></b>');read.appendChild(c)}c.lastChild.textContent=v},
            set:function(id,running){var b=bar.querySelector('[data-id='+id+']');if(b&&id==='run'){b.textContent=running?'Tạm dừng':'Chạy';b.classList.toggle('go',!running)}}};
    var sc=def.build(T,st,ui);
    sc.ui.forEach(function(u){var b=el('button','',u.label);b.type='button';b.dataset.id=u.id;if(u.toggle)b.setAttribute('aria-pressed',(u.id==='L'?st.lblOn:u.on)?'true':'false');
      b.onclick=function(){if(u.toggle){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);if(u.alt)b.textContent=on?u.label:u.alt;sc.onUI(u.id,on)}else sc.onUI(u.id)};bar.appendChild(b)});
    bar.appendChild(el('span','sp'));bar.appendChild(el('small','','<span class="m">Kéo để xoay · Ctrl + cuộn để phóng to</span><span class="t">Kéo để xoay · chụm hai ngón để phóng to</span>'));
    var last=performance.now(),t=0;
    function loop(now){if(ctx.stop)return;var dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;t+=dt;
      if(document.visibilityState!=='hidden'&&visible){try{sc.tick(dt,t);st.frame()}catch(e){console.error(e);ctx.stop=true}}
      requestAnimationFrame(loop)}
    var visible=true;try{ctx.io=new IntersectionObserver(function(es){visible=es[0].isIntersecting});ctx.io.observe(stage)}catch(e){}
    requestAnimationFrame(loop);
  }).catch(function(){load.textContent='Chưa tải được thư viện 3D. Đồ thị bên dưới vẫn dùng được.'});
}
function unmount(){if(!live)return;live.stop=true;if(live.io)live.io.disconnect();if(live.st)live.st.dispose();if(live.box&&live.box.parentNode)live.box.parentNode.removeChild(live.box);live=null}
function route(){
  var m=/^#mh-([a-z0-9-]+)/.exec(location.hash||'');
  if(!m||!SCENES[m[1]]){unmount();return}
  if(live&&live.box&&!document.body.contains(live.box)){unmount()}
  mount(m[1]);
}
window.addEventListener('hashchange',function(){setTimeout(route,60)});
var mo=new MutationObserver(function(){if(/^#mh-/.test(location.hash))route()});
function start(){var root=document.getElementById('root');if(root)mo.observe(root,{childList:true,subtree:true});route()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
window.PL3D={scenes:SCENES};
})();
