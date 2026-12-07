// Original illustrated scenery. Everything is drawn here; no downloaded artwork.
const W=1280,H=720,TAU=Math.PI*2;
const colors={ink:'#09232e',edge:'#4d6d6b',gold:'#dbb775',light:'#f5d48c'};
let seed=9431;
function random(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;}
function path(c,points,fill,stroke,width=1){c.beginPath();points.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke();}}
function line(c,points,color,width=1){c.beginPath();points.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.strokeStyle=color;c.lineWidth=width;c.stroke();}
function rect(c,x,y,w,h,color,r=0){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();}
function ellipse(c,x,y,rx,ry,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fill();}
function grad(c,x1,y1,x2,y2,stops){const g=c.createLinearGradient(x1,y1,x2,y2);stops.forEach(([t,col])=>g.addColorStop(t,col));return g;}
function glow(c,x,y,r,color,alpha){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${color},${alpha})`);g.addColorStop(.4,`rgba(${color},${alpha*.42})`);g.addColorStop(1,`rgba(${color},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);}
function curve(c,coords,color,width=1){c.beginPath();c.moveTo(coords[0],coords[1]);for(let i=2;i<coords.length;i+=6)c.bezierCurveTo(...coords.slice(i,i+6));c.strokeStyle=color;c.lineWidth=width;c.stroke();}
function label(c,text,x,y,size=10,color='#c6b787'){c.fillStyle=color;c.font=`${size}px Georgia`;c.fillText(text,x,y);}
function stars(c){seed=712;for(let i=0;i<95;i++){const x=random()*W,y=90+random()*260;ellipse(c,x,y,random()*1.1+.2,random()*.8+.2,'#d8e9d3');}}

function sea(c,variant='window'){
  rect(c,0,55,W,540,grad(c,0,50,0,500,[[0,'#071f32'],[.45,'#315762'],[.71,'#6b8d89'],[1,'#163c4b']]));
  stars(c);glow(c,1050,183,200,'196,229,197',.18);ellipse(c,1050,182,32,32,'#d9dfbb');ellipse(c,1064,174,28,28,'#365e67');
  for(let i=0;i<13;i++){const y=140+i*14;curve(c,[-80,y,200,y-25,320,y+15,610,y-8,850,y-36,950,y+20,1350,y-5],`rgba(35,64,79,${.07+i*.009})`,8+i*1.6);}
  path(c,[[0,363],[95,344],[160,366],[237,347],[310,373],[405,359],[475,383],[0,413]],'#183d4a');
  path(c,[[820,387],[936,357],[1032,373],[1115,350],[1190,359],[1280,340],[1280,420]],'#254b54');
  rect(c,0,392,W,160,grad(c,0,392,0,552,[[0,'#49777a'],[1,'#123d4c']]));
  for(let row=0;row<14;row++){const y=402+row*10;for(let i=0;i<12;i++){const x=i*118+(row%2)*40;line(c,[[x,y],[x+30+(i%3)*15,y-1]],`rgba(177,211,187,${.15-row*.006})`,1);}}
  path(c,[[1081,399],[1094,399],[1150,515],[1020,515]],'#cfcc9c12');
  if(variant==='balcony'){
    path(c,[[0,474],[77,420],[160,465],[220,442],[331,495],[287,552],[0,591]],'#102e3b');
    path(c,[[1040,500],[1140,465],[1201,480],[1280,449],[1280,600]],'#102e3b');
    for(let i=0;i<20;i++)curve(c,[i*75-100,500+(i%4)*8,i*75-40,485,i*75+10,519,i*75+52,504],'#92beb424',2);
    // Small ferry beyond the reef: a story element, never a clickable target.
    path(c,[[843,410],[901,410],[890,419],[854,419]],'#0d2d3b');rect(c,858,399,26,11,'#24444c');rect(c,876,386,3,14,'#173c47');
    for(let x=858;x<882;x+=7)rect(c,x,403,3,3,'#eac783');
  }
}

function floor(c,room){
  path(c,[[0,446],[1280,443],[1280,720],[0,720]],grad(c,0,433,0,720,[[0,room==='archive'?'#4e493b':'#3e524d'],[1,'#0a232e']]));
  for(let i=0;i<22;i++){const x=-100+i*72;line(c,[[610+(x-610)*.42,446],[x,720]],'#bdb27c1b',1.2);}
  [469,500,543,603,681].forEach(y=>line(c,[[0,y],[1280,y-2]],'#030f1a52',3));
  seed=92;for(let i=0;i<180;i++){const x=random()*1280,y=452+random()*220;line(c,[[x,y],[x+8+random()*35,y+1]],'#a8a17c0e',1);}
}

function ironWindow(c,x,w){
  c.save();c.beginPath();c.moveTo(x,442);c.lineTo(x,193);c.bezierCurveTo(x,91,x+w,91,x+w,193);c.lineTo(x+w,442);c.closePath();
  c.strokeStyle='#081e2b';c.lineWidth=17;c.stroke();c.strokeStyle='#8f988064';c.lineWidth=2;c.stroke();
  c.clip();rect(c,x,180,w,280,grad(c,x,200,x+w,400,[[0,'#a4c6b11b'],[.5,'#ffffff00'],[1,'#c3d7be0e']]));
  line(c,[[x+w/2,107],[x+w/2,443]],'#17333b',7);line(c,[[x,298],[x+w,298]],'#17333b',8);
  line(c,[[x+3,195],[x+w-3,195]],'#17333b',6);line(c,[[x+w/2+3,120],[x+w/2+3,437]],'#9eae8e4b',1);
  // Salt and reflected glass strokes.
  for(let i=0;i<8;i++)line(c,[[x+14+i*23,214],[x+2+i*23,258]],'#d5e3c210',2);
  c.restore();
}

function wall(c){
  rect(c,0,70,352,398,grad(c,0,140,350,470,[[0,'#1b3b40'],[.6,'#29474a'],[1,'#314c48']]));
  seed=55;for(let row=0;row<9;row++){for(let col=0;col<5;col++){const x=col*89-(row%2)*43,y=100+row*41;rect(c,x+2,y+2,85,37,`rgba(157,174,141,${.012+random()*.03})`,3);line(c,[[x,y+39],[x+85,y+39]],'#09273350',1);}}
  rect(c,344,80,25,378,grad(c,344,0,369,0,[[0,'#0e2832'],[.6,'#78664b'],[1,'#253b3a']]));
}

function rafters(c){
  path(c,[[0,65],[1280,65],[1280,103],[1005,86],[730,92],[420,104],[0,86]],'#102934');
  path(c,[[62,63],[104,63],[491,191],[455,192]],'#17333a','#9e93724a',1);
  path(c,[[1218,63],[1175,63],[845,177],[880,178]],'#17333a','#9e93724a',1);
  line(c,[[369,438],[1260,438]],'#b2ae805e',4);line(c,[[369,447],[1260,447]],'#0c2530',8);
}

function door(c,open){
  const x=126,y=225,w=155,h=238;
  c.beginPath();c.moveTo(x,y+h);c.lineTo(x,y+58);c.bezierCurveTo(x,y-22,x+w,y-22,x+w,y+58);c.lineTo(x+w,y+h);c.closePath();c.fillStyle='#081f2b';c.fill();c.strokeStyle='#78816a';c.lineWidth=12;c.stroke();c.strokeStyle='#c8b47c53';c.lineWidth=2;c.stroke();
  c.save();c.clip();
  if(open){rect(c,x+8,y+8,w-16,h,grad(c,x,y,x+w,y,[[0,'#1b2d32'],[.7,'#805b3d'],[1,'#cfac64']]));for(let j=0;j<5;j++)rect(c,x+30,y+80+j*29,122,12,'#403f31');path(c,[[x+5,y+10],[x+51,y+32],[x+51,y+h+10],[x+5,y+h+10]],'#3d4c43','#9e8b5a',2);}
  else{rect(c,x+5,y+4,w-10,h,grad(c,x,y,x+w,y+h,[[0,'#3c5047'],[1,'#203a3d']]));for(let j=0;j<5;j++){line(c,[[x+15+j*28,y+20],[x+15+j*28,y+h]],'#081f2a65',2);line(c,[[x+17+j*28,y+20],[x+17+j*28,y+h]],'#b6b17f22',1);}rect(c,x+25,y+83,103,7,'#142e36');rect(c,x+25,y+180,103,7,'#142e36');ellipse(c,x+120,y+150,6,8,'#bf9c60');rect(c,x+119,y+151,2,8,'#0e2933');}
  c.restore();label(c,'CHART ARCHIVE',143,216,9,'#b3af85');
  rect(c,83,292,9,69,'#172f35',2);ellipse(c,87,303,7,9,'#b4a571');
}

function lantern(c,x,y,scale=1){
  c.save();c.translate(x,y);c.scale(scale,scale);glow(c,0,0,86,'244,180,84',.3);
  rect(c,-17,-23,34,47,'#1b3235',4);rect(c,-12,-18,24,35,grad(c,0,-18,0,17,[[0,'#dfc475'],[.4,'#f8df9e'],[1,'#a2683d']]),2);
  ellipse(c,0,4,5,10,'#ffe6a6');line(c,[[-9,-17],[-9,17]],'#6f603d',2);line(c,[[9,-17],[9,17]],'#6f603d',2);rect(c,-20,19,40,6,'#21373a',3);rect(c,-18,-26,36,6,'#253a3b',3);curve(c,[-11,-26,-15,-49,15,-49,11,-26],'#ab935c',3);c.restore();
}

function fresnel(c,lit){
  const x=690,y=273;
  glow(c,x,y,240,lit?'121,225,205':'241,181,80',lit?.35:.13);
  path(c,[[615,436],[765,436],[784,472],[593,472]],'#122c33','#84764d',2);
  rect(c,632,355,116,83,grad(c,630,0,747,0,[[0,'#2e453e'],[.4,'#806849'],[.65,'#af915b'],[1,'#243c3c']]),5);
  rect(c,646,379,88,45,'#142e36',3);label(c,'WINDWARD',658,395,9,'#bda76a');label(c,'NO. 017',670,409,8,'#7c9b8b');
  ellipse(c,x,350,86,14,'#102c34');ellipse(c,x,344,83,14,'#9f8352');ellipse(c,x,340,78,11,'#3d5c51');
  // Fresnel glass, bands of hand-drawn curved facets.
  path(c,[[627,325],[613,270],[632,204],[747,204],[766,270],[752,325]],grad(c,613,220,765,300,[[0,'#305652'],[.22,'#80a38a'],[.45,'#c8d1a0'],[.65,'#6fa297'],[1,'#284e4e']]),'#c7b975',2);
  for(let i=0;i<13;i++){const yy=211+i*9;const t=Math.sin((i/12)*Math.PI);curve(c,[632-t*18,yy,663,yy-8,720,yy-8,747+t*17,yy],'#e3d8a080',1.4);curve(c,[632-t*18,yy+3,663,yy-4,720,yy-4,747+t*17,yy+3],'#0e424b55',2);}
  [-31,-15,0,15,31].forEach(dx=>curve(c,[x+dx,207,x+dx*1.45,244,x+dx*1.45,285,x+dx,326],'#204f4e80',2));
  glow(c,x,y,65,lit?'146,255,222':'255,208,111',lit?.9:.55);ellipse(c,x,y,lit?9:5,lit?34:17,lit?'#b4ffe1':'#f8d793');
  ellipse(c,x,201,68,12,'#d0ac6a');ellipse(c,x,196,67,10,'#213d40');
  path(c,[[610,194],[628,180],[751,180],[769,194]],'#17363d','#ae955f',2);
  rect(c,684,129,12,51,'#29443f');ellipse(c,690,129,16,5,'#ad8d57');
  line(c,[[605,195],[617,340]],'#c5aa69',4);line(c,[[773,195],[761,340]],'#c5aa69',4);
  for(let i=0;i<3;i++){const xx=653+i*37;ellipse(c,xx,441,13,13,'#b79557');ellipse(c,xx,441,9,9,'#17383c');label(c,['☾','✦','≈'][i],xx-5,446,13,'#dfcb8f');}
  if(lit){path(c,[[702,255],[1230,129],[1280,331],[702,287]],'#9cf7da12');path(c,[[702,267],[1280,237],[1280,300],[702,277]],'#b8ffe522');}
  // Copper tube to the keeper's chair.
  curve(c,[749,419,821,432,824,370,905,384],'#092630',12);curve(c,[749,419,821,432,824,370,905,384],'#9c8052',6);
}

function keeper(c){
  // Chair, blanket and a recognisable silver-haired silhouette.
  rect(c,935,354,63,107,'#142c35',12);line(c,[[945,440],[934,494]],'#836b4e',5);line(c,[[986,440],[1004,494]],'#836b4e',5);
  path(c,[[951,363],[984,363],[1001,430],[1013,466],[951,467],[940,421]],'#304d51','#142d37',2);
  path(c,[[949,428],[1002,429],[1019,472],[952,474]],'#7c6852','#ab996b66',2);for(let i=0;i<6;i++)line(c,[[954,437+i*5],[1006,439+i*5]],'#a5a17a38',1);
  ellipse(c,964,341,18,21,'#b99f7f');ellipse(c,963,326,19,11,'#ccceaf');path(c,[[948,342],[953,360],[966,370],[977,354],[978,343],[965,352]],'#b5bfab');ellipse(c,971,339,2,1.5,'#233d40');
  path(c,[[946,374],[933,402],[908,389],[903,397],[936,419],[957,387]],'#4c6b64','#193b42',2);ellipse(c,907,391,6,5,'#c2a47d');
  path(c,[[985,385],[1001,408],[1022,421],[1018,426],[991,420],[975,394]],'#395953','#17333c',2);ellipse(c,1021,423,5,6,'#ba9d78');
  curve(c,[1028,420,1022,407,1041,405,1041,422],'#bba674',3);line(c,[[1041,421],[1041,494]],'#a38b5e',3);
  ellipse(c,976,480,22,5,'#0c202c');ellipse(c,1008,477,15,5,'#0c202c');
}

function stillLife(c){
  // Workbench and small objects give the room a life before the player arrives.
  path(c,[[1120,366],[1279,363],[1279,454],[1107,454]],'#182d34');rect(c,1110,358,170,14,'#71684e',2);line(c,[[1120,373],[1115,496]],'#504d3d',8);line(c,[[1259,372],[1274,492]],'#504d3d',8);
  lantern(c,1187,328,.8);rect(c,1122,350,38,7,'#738172',1);rect(c,1126,344,36,6,'#ab9670',1);ellipse(c,1236,349,14,5,'#294447');rect(c,1223,328,26,22,'#8c9b87',3);curve(c,[1246,332,1264,330,1263,345,1247,344],'#829580',3);
  // Hanging rope and a battered bell.
  curve(c,[67,81,59,165,77,191,66,258],'#a8956860',3);path(c,[[53,269],[56,253],[72,253],[77,269]],'#9c8759');ellipse(c,65,271,15,4,'#4e5a47');
}

function lanternRoom(c,state){
  sea(c);wall(c);ironWindow(c,390,231);ironWindow(c,656,231);ironWindow(c,922,231);floor(c,'lantern');rafters(c);door(c,state.doorOpen);fresnel(c,state.completed);stillLife(c);keeper(c);
  // Balcony threshold on the far right.
  line(c,[[1194,130],[1194,450]],'#132e37',14);line(c,[[1265,123],[1265,451]],'#132e37',10);line(c,[[1190,290],[1278,290]],'#26474a',7);rect(c,1206,384,15,4,'#a9a074');
  // Room vignette and pools of lamplight on the boards.
  glow(c,685,474,200,'224,173,83',.12);glow(c,1160,452,130,'231,175,89',.12);
  for(let i=0;i<8;i++)line(c,[[374+i*9,476],[512+i*12,515]],'#8ea37e10',2);
}

function books(c,x,y,width=248){
  seed=Math.floor(x+y);let px=x+9;const palette=['#597665','#ab8760','#345b62','#8e5f50','#9e9d76'];
  while(px<x+width-8){const w=7+random()*10,h=24+random()*28;rect(c,px,y-h,w,h,palette[Math.floor(random()*palette.length)],1);line(c,[[px+2,y-h+4],[px+w-2,y-h+4]],'#e5ce9745',1);line(c,[[px+2,y-6],[px+w-2,y-6]],'#071f2d70',1);px+=w+3;}
  rect(c,x,y,width,9,'#6a6045',1);rect(c,x,y+8,width,4,'#092631a0');
}

function archiveRoom(c,state){
  rect(c,0,65,W,500,grad(c,0,80,1000,600,[[0,'#15333b'],[.4,'#3d4f46'],[1,'#122e37']]));
  // Moonlit round window behind the writing desk.
  c.save();c.beginPath();c.arc(762,260,157,0,TAU);c.clip();sea(c);c.restore();c.strokeStyle='#6a7962';c.lineWidth=14;c.beginPath();c.arc(762,260,159,0,TAU);c.stroke();c.strokeStyle='#b2b0805c';c.lineWidth=2;c.stroke();line(c,[[603,260],[920,260]],'#1a3c42',9);line(c,[[762,101],[762,419]],'#1a3c42',9);
  floor(c,'archive');
  // Tall shelving with charts, books, rolled tide records.
  rect(c,60,160,294,299,'#132c33',7);rect(c,70,171,272,274,'#32463e');
  [225,289,354,421].forEach(y=>books(c,77,y,257));
  [65,335].forEach(x=>rect(c,x,155,10,308,'#857348'));rect(c,53,151,304,12,'#a28a55',2);
  for(let i=0;i<8;i++){const x=99+i*26;rect(c,x,361,15,47,'#bdb58b',4);ellipse(c,x+7,362,7,3,'#e5d2a2');line(c,[[x+7,368],[x+7,401]],'#6e795f80',1);}
  // Working chart table, parchment with inky coastlines.
  path(c,[[444,382],[901,382],[954,461],[391,461]],'#836a46','#b6a174',2);path(c,[[474,392],[856,392],[898,443],[433,443]],'#c7c49b','#e6d8a5',1);
  curve(c,[484,407,533,392,549,438,598,414,640,396,661,433,706,420,749,400,783,433,847,415],'#416b6480',2);line(c,[[504,423],[846,423]],'#81927270',1);
  for(let i=0;i<6;i++){ellipse(c,515+i*57,412+(i%2)*15,2,2,'#4c7771');label(c,['N','W','E','S','~','*'][i],519+i*57,409+(i%2)*15,8,'#66836e');}
  // The father's logbook.
  path(c,[[540,395],[600,391],[608,431],[545,436]],'#3e5c55','#bdaf7a',2);path(c,[[600,391],[661,395],[664,435],[608,431]],'#d6cda3','#aeb58d',1);for(let i=0;i<4;i++)line(c,[[613,402+i*6],[652,405+i*6]],'#647d6680',1);label(c,'FIELD NOTES',550,411,7,'#d0c599');
  [416,903].forEach(x=>{path(c,[[x,458],[x+14,458],[x+23,522],[x+4,522]],'#3c4437');});
  // Drawer, winder and tin on a sideboard.
  rect(c,1003,333,216,139,grad(c,1000,330,1210,480,[[0,'#6c6145'],[1,'#273c38']]),4);rect(c,994,326,230,12,'#a18a5a',2);
  rect(c,1018,351,187,44,'#364b42',3);rect(c,1104,369,21,6,'#bdb17b',3);rect(c,1019,409,185,47,'#344940',3);line(c,[[1040,413],[1040,452]],'#9f95653d',1);
  ellipse(c,1110,316,31,8,'#a8a27b');rect(c,1079,289,62,26,'#87957e',2);ellipse(c,1110,289,31,7,'#bcc1a0');label(c,'BISCUITS',1086,306,8,'#374c45');
  lantern(c,1182,296,.73);
  // Warm door return.
  rect(c,0,175,33,317,'#071f29');path(c,[[0,205],[29,192],[29,472],[0,496]],'#40564b');line(c,[[24,197],[24,469]],'#bdae734d',2);
  // Paper-pinned notes and astronomical instruments.
  path(c,[[386,196],[467,187],[474,282],[394,290]],'#bdc6a130');label(c,'TIDES',407,217,10,'#bfc4a1');curve(c,[404,234,423,213,437,258,458,236],'#bfc4a188',2);
  glow(c,1117,382,170,'235,185,98',.17);glow(c,754,348,140,'149,198,180',.10);
  if(state.logRead){rect(c,545,394,61,3,'#eacb8b');}
}

function balconyRoom(c,state){
  sea(c,'balcony');floor(c,'balcony');
  // Curved iron railing on a rain-washed balcony.
  path(c,[[0,399],[1280,399],[1280,416],[0,416]],'#172f38','#94a28a55',2);
  for(let i=0;i<21;i++){const x=i*67;line(c,[[x,410],[x-18,490]],'#112e39',7);line(c,[[x+3,412],[x-15,485]],'#9d9c7438',1);}
  curve(c,[-60,491,385,456,863,458,1350,492],'#0c2531',12);curve(c,[-60,486,385,451,863,453,1350,487],'#7c8e78',2);
  // A framing slice of the lighthouse, warm doorway.
  path(c,[[0,65],[241,65],[194,460],[0,527]],grad(c,0,0,230,0,[[0,'#1c3e46'],[1,'#4c6152']]));
  for(let i=0;i<9;i++)line(c,[[0,117+i*38],[218-i*3,112+i*38]],'#a0aa7e21',2);
  path(c,[[53,470],[80,214],[172,214],[154,461]],'#0b2732','#899d7b',7);path(c,[[76,458],[97,235],[146,235],[133,451]],grad(c,80,250,146,400,[[0,'#8b8055'],[1,'#d0b172']]));
  lantern(c,198,281,.65);
  // A substantial brass telescope with a lens facing the sky.
  c.save();c.translate(778,311);c.rotate(-.29);
  path(c,[[-67,-13],[102,-22],[102,22],[-67,13]],grad(c,-60,-20,20,20,[[0,'#c9b27b'],[.35,'#e4c48c'],[.7,'#8e7e52'],[1,'#3b554f']]),'#172e35',3);
  [-61,-22,32,95].forEach(x=>rect(c,x,-21,7,42,'#57776a',2));ellipse(c,106,0,10,24,'#0b2e40');ellipse(c,106,-3,5,16,'#80c2c0');line(c,[[103,-17],[108,-8]],'#d8dfb9',2);
  rect(c,-85,-8,19,16,'#133540',2);c.restore();
  ellipse(c,785,331,16,12,'#9d895b');line(c,[[785,336],[785,423]],'#a99a6b',9);line(c,[[785,414],[722,498]],'#586b5c',7);line(c,[[785,414],[846,497]],'#586b5c',7);line(c,[[785,414],[791,490]],'#9a8f61',6);
  // Nest on a stone plinth with the stolen copper fuse.
  path(c,[[1054,425],[1155,425],[1172,507],[1037,507]],'#455c54','#8d9c75',2);ellipse(c,1104,424,65,12,'#879579');ellipse(c,1104,419,50,12,'#4b4b37');
  seed=31;for(let i=0;i<38;i++){const x=1061+random()*83,y=405+random()*21;line(c,[[x-6,y+4],[x+19,y-2]],['#a18d5e','#706f48','#b4a070'][i%3],2);}
  if(!state.fuseTaken){rect(c,1101,404,23,7,'#cb9862',3);rect(c,1102,403,4,9,'#e0cd95');rect(c,1119,403,4,9,'#e0cd95');}
  if(!state.gullFed){ellipse(c,1100,386,24,15,'#d4d9bd');path(c,[[1080,385],[1055,391],[1085,396]],'#b9c6b1');ellipse(c,1121,372,13,14,'#d9dcc0');path(c,[[1131,371],[1146,376],[1130,378]],'#c5a460');ellipse(c,1124,369,2,2,'#13333e');curve(c,[1088,384,1102,372,1114,390,1119,390],'#75978c',2);line(c,[[1107,398],[1109,406]],'#ae9661',2);}
  else{path(c,[[1047,213],[1060,204],[1068,210],[1085,202],[1070,217],[1062,215]],'#d4d9bd');}
  // Wisps of fog and specks on wet boards.
  glow(c,577,475,380,'145,187,171',.09);for(let i=0;i<12;i++)ellipse(c,310+i*80,493+(i%3)*15,15+i%4*7,1.5,'#a6c5ad13');
}

function paintTexture(c){
  seed=224; c.save();
  for(let i=0;i<11500;i++){const x=random()*W,y=70+random()*480,light=random()>.5;c.fillStyle=light?'rgba(226,217,170,.025)':'rgba(2,19,31,.045)';c.fillRect(x,y,1+random()*3,.4+random()*1.2);}
  c.restore();
}

function mara(c,x,y,time,walking=false){
  const step=walking?Math.sin(time*.016)*5:0;const bob=walking?Math.abs(step)*.24:Math.sin(time*.002)*.5;
  c.save();c.translate(x,y-bob);ellipse(c,0,4,29,6,'#03192366');
  // Boots, asymmetric raincoat, storm hat, satchel and a long red scarf.
  path(c,[[-14,-35],[-16,-3+step],[-28,1+step],[-29,6+step],[-7,6+step],[1,-35]],'#0a2430','#6e817321',1);
  path(c,[[4,-35],[12,-2-step],[9,4-step],[28,4-step],[29,-2-step],[21,-9-step],[20,-39]],'#102d37','#81907b21',1);
  path(c,[[-20,-135],[-31,-101],[-25,-68],[-35,-31],[-10,-22],[26,-30],[19,-76],[21,-117],[8,-139]],grad(c,-25,-130,26,-30,[[0,'#dda65c'],[.47,'#c78c4c'],[1,'#85633e']]),'#162f37',2);
  path(c,[[-22,-125],[-31,-97],[-45,-70],[-39,-66],[-18,-91],[-12,-120]],'#b9834b','#20363a',2);ellipse(c,-41,-68,5,6,'#c9a17a');
  path(c,[[16,-120],[28,-95],[27,-71],[20,-68],[16,-95],[8,-119]],'#b28048','#243b3c',2);ellipse(c,24,-68,5,6,'#ceaa7d');
  line(c,[[-5,-109],[-4,-36]],'#f4cb7c50',2);[-96,-78,-59].forEach(y=>ellipse(c,-1,y,2,2,'#e4bc73'));
  // Warm face and dark hair, pointed profile looking toward the light.
  path(c,[[-14,-164],[7,-168],[18,-155],[15,-146],[20,-142],[13,-137],[12,-128],[-9,-129],[-16,-144]],'#d5ae82','#19313a',1.5);
  path(c,[[-18,-146],[-20,-164],[-7,-176],[9,-173],[17,-164],[4,-158],[-2,-143],[-7,-128],[-18,-131]],'#18323c');ellipse(c,11,-151,1.8,1.6,'#14313b');
  path(c,[[-22,-167],[-14,-181],[11,-183],[24,-167],[32,-163],[-27,-160]],'#a37f48','#203b3d',2);line(c,[[-15,-173],[19,-173]],'#dec17b66',2);
  path(c,[[-16,-135],[13,-136],[18,-126],[-6,-122],[-14,-124],[-29,-96],[-39,-100]],'#a15843','#283a3a',1);line(c,[[-30,-100],[-17,-126]],'#d08c6055',2);
  path(c,[[-11,-124],[23,-64]],null,'#253b3b',7);rect(c,12,-75,30,29,'#58604a',4);line(c,[[16,-68],[37,-68]],'#b3a87988',2);ellipse(c,28,-62,2,2,'#d2be82');
  c.restore();
}

export function portraitSvg(who='mara'){
  const isIvo=who==='ivo';return `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="p" x2="1" y2="1"><stop stop-color="#5d8477"/><stop offset="1" stop-color="#193d48"/></linearGradient></defs><rect width="60" height="60" fill="url(#p)"/><circle cx="44" cy="12" r="14" fill="#bbcda51c"/><path d="M8 60 Q10 37 27 35 Q48 35 54 60" fill="${isIvo?'#425d58':'#b98c4e'}"/><ellipse cx="31" cy="26" rx="12" ry="16" fill="#c7a77f"/><path d="${isIvo?'M18 23Q14 7 30 7Q49 8 44 25L38 18L19 20M21 31L24 45L33 49L40 34L31 38Z':'M17 31Q12 10 28 8Q45 6 46 23L33 17L25 35Z'}" fill="${isIvo?'#c8cfb3':'#18363e'}"/>${isIvo?'':'<path d="M10 18L17 7L36 5L47 17L53 21L7 23Z" fill="#b69756"/><path d="M18 40L42 39L45 47L17 48Z" fill="#ad6049"/>'}<circle cx="37" cy="25" r="1.5" fill="#18363d"/></svg>`;
}

export class PaintedWorld{
  constructor(canvas){this.canvas=canvas;this.ctx=canvas.getContext('2d');this.cache=new Map();this.heroX=455;this.targetX=455;this.room='lantern';this.last=0;this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;}
  invalidate(){this.cache.clear();}
  moveTo(x){this.targetX=Math.max(320,Math.min(902,x));}
  enter(room){this.room=room;this.heroX=room==='archive'?467:room==='balcony'?439:455;this.targetX=this.heroX;}
  render(time,state){
    const key=state.room+'-'+Number(state.doorOpen)+'-'+Number(state.completed)+'-'+Number(state.gullFed)+'-'+Number(state.fuseTaken)+'-'+Number(state.logRead);
    if(!this.cache.has(key)){const layer=document.createElement('canvas');layer.width=W;layer.height=H;const c=layer.getContext('2d');({lantern:lanternRoom,archive:archiveRoom,balcony:balconyRoom}[state.room])(c,state);paintTexture(c);this.cache.set(key,layer);}
    const c=this.ctx;c.clearRect(0,0,W,H);c.drawImage(this.cache.get(key),0,0);const delta=Math.min(40,time-this.last||16);this.last=time;
    const walking=Math.abs(this.targetX-this.heroX)>2;this.heroX+=Math.max(-delta*.32,Math.min(delta*.32,this.targetX-this.heroX));
    if(this.reduced)this.heroX=this.targetX;
    mara(c,this.heroX,state.room==='archive'?508:504,this.reduced?0:time,walking&&!this.reduced);
    if(state.room==='lantern'){glow(c,690,273,68,state.completed?'136,244,211':'255,216,125',.09+Math.sin(time*.002)*.015);}
    // Delicate salt-mist, rain and firefly motes, all deterministic.
    if(!this.reduced){c.save();if(state.room==='balcony'){c.strokeStyle='#d4e5c625';c.lineWidth=.8;for(let i=0;i<56;i++){const x=(i*117+time*.06)%1280,y=100+(i*43+time*.22)%390;line(c,[[x,y],[x-6,y+17]],'#d4e5c625',.8);}}else{for(let i=0;i<24;i++){const x=370+(i*83+Math.sin(time*.0002+i)*18)%780,y=185+(i*47-time*.008)%280;ellipse(c,x,y,.6,.6,'#eee1b932');}}c.restore();}
  }
}
