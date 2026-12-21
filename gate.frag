#version 300 es
precision highp float;
uniform vec2 res;
uniform float time;
uniform float realm;
out vec4 fragColor;

#define MAXSTEP 78
#define PI 3.14159265
float gmin;

mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}

float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}

float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
float a=hash(i),b=hash(i+vec2(1,0)),c=hash(i+vec2(0,1)),d=hash(i+vec2(1,1));
return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}

float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p*=2.03;a*=.5;}return v;}

float sdSphere(vec3 p,float r){return length(p)-r;}
float sdCapsule(vec3 p,vec3 a,vec3 b,float r){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-r;}
float sdBox(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
float sdCyl(vec3 p,float h,float r){vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,h);return min(max(d.x,d.y),0.)+length(max(d,0.));}

// terrain
float terra(vec3 p){
    float m=smoothstep(8.,34.,-p.z);
    float h=mix(6.12+.017*noise(p.xz*9.),-6.+fbm(p.xz*.045)*9.+smoothstep(16.,88.,abs(p.x))*fbm(p.xz*.03)*36.,m);
    return (p.y-h)*.68;
}

// towers
float towers(vec3 p){
    float d=1e5;
    for(int i=0;i<3;i++){
        float fi=float(i);
        vec3 q=p-vec3(-55.-fi*30., 0., -120.-fi*48.);
        q.xz*=rot(.4*fi);
        float h=18.+fbm(vec2(fi,7.))*14.;
        float t=sdCyl(q,h,4.5-2.*fi);
        t=max(t,-sdCyl(q+vec3(0,2.5,0),h-5.,3.6-2.*fi)); // hollow broken top
        d=min(d,t);
    }
    return d;
}

// knight standing on ridge, looking toward portal
float knight(vec3 p){
    vec3 q=p-vec3(-7.,6.2,-6.);
    q.xz*=rot(-.5);
    float t=time*1.4;
    float sway=sin(t*.7)*.03;
    // legs
    float d=sdCapsule(q,vec3(-.18,0.,0.),vec3(-.15,.75+sway,.02),.13);
    d=min(d,sdCapsule(q,vec3(.2,0.,0.),vec3(.13,.75-sway,.05),.13));
    d=min(d,sdCapsule(q,vec3(-.15,.75,0.),vec3(-.02,1.0,0.),.15)); // greaves->cuisses
    d=min(d,sdCapsule(q,vec3(.13,.75,0.),vec3(.02,1.0,0.),.15));
    // torso
    d=min(d,sdCapsule(q,vec3(0.,1.0,0.),vec3(sway*.5,1.45,.02),.24));
    d=min(d,sdBox(q-vec3(0.,1.45,.02),vec3(.26,.08,.2))); // breastplate top
    // pauldrons
    d=min(d,sdSphere(q-vec3(-.34,1.5,0.),.17));
    d=min(d,sdSphere(q-vec3(.34,1.5,0.),.17));
    // arms
    d=min(d,sdCapsule(q,vec3(-.38,1.45,0.),vec3(-.46,1.0,.06),.09));
    d=min(d,sdCapsule(q,vec3(.38,1.45,0.),vec3(.5,1.05,.04),.09)); // sword arm
    // sword pointing down in right hand
    vec3 sw=q-vec3(.52,.95,.04);
    sw.xy*=rot(.12*sin(t)+.1);
    float sword=sdBox(sw-vec3(0.,-.5,0.),vec3(.035,.55,.02)); // blade down
    sword=min(sword,sdBox(sw,vec3(.12,.05,.05))); // crossguard
    sword=min(sword,sdCapsule(sw,vec3(0.,.12,0.),vec3(0.,.26,0.),.03)); // grip+pommel
    d=min(d,sword);
    // great helm
    vec3 h=q-vec3(0.,1.68,0.);
    d=min(d,sdCyl(h+vec3(0.,.09,0.),.19,.135));
    d=min(d,sdSphere(h-vec3(0.,.08,.0),.182));
    d=min(d,sdCyl(h-vec3(0.,.10,0.),.027,.195));
    d=min(d,sdCyl(h+vec3(0.,.13,0.),.045,.215));
    d=min(d,sdBox(vec3(abs(q.x)-.19,q.y+.056,q.z+.048),vec3(.126,.113,.183))-.021);
    d=min(d,sdCyl(q-vec3(0.,1.335,0.),.15,.315));
    d=min(d,sdCyl(q-vec3(0.,1.07,0.),.063,.278));
    d=min(d,sdCyl(h-vec3(0.,.09,0.),.09,.13));
    d=min(d,sdBox(h-vec3(0.,.09,.0),vec3(.115,.09,.115)));
    d=max(d,-sdBox(h-vec3(0.,.1,.15),vec3(.02,.012,.02))); // visor slit
    d=min(d,sdCapsule(h,vec3(0.,.24,0.),vec3(.015,.32,-.04),.035)); // crest plume
    // cape rippling
    vec3 c=q;c.x=abs(c.x);
    float cap=sdCapsule(c,vec3(.2,1.55,-.1),vec3(.3+.05*sin(t*2.5+c.y*3.),.5+sway*2.,-.3-.12*fbm(vec2(c.y*2.-t,1.))+.1*sin(t*3.+c.y*4.)),.07+.04*c.y);
    float hem=1.55-q.y;
    float cloth=sdBox(vec3(q.x,q.y-.91,q.z-.21-.19*hem-.035*sin(25.*q.x+time*2.)-.05*hem*sin(4.*q.y+time)),vec3(.26+.09*hem,.62,.025));
    d=min(d,cloth*.78);
    return d;
}

float portal(vec3 p){
 vec3 q=p-vec3(4.,0.,-66.);
 return length(vec2(length(q.xy)-13.,q.z))-1.3;
}

float map(vec3 p, out int id){
    gmin=1e5; id=0;
    float d=terra(p); if(d<gmin){gmin=d;id=1;}
    d=towers(p); if(d<gmin){gmin=d;id=2;}
    d=knight(p); if(d<gmin){gmin=d;id=3;}
    d=portal(p); if(d<gmin){gmin=d;id=4;}
    return gmin;
}
float mapF(vec3 p){int i;return map(p,i);}

vec3 nrm(vec3 p){vec2 e=vec2(.0015,0);
    return normalize(vec3(mapF(p+e.xyy)-mapF(p-e.xyy),mapF(p+e.yxy)-mapF(p-e.yxy),mapF(p+e.yyx)-mapF(p-e.yyx)));}

float AO(vec3 p,vec3 n){float o=0.,s=1.;
    for(int i=1;i<=5;i++){float h=.12*float(i);o+=(h-mapF(p+n*h))*s;s*=.75;}return clamp(1.-1.4*o,0.,1.);}

vec3 skyCol(vec3 rd){
    float sp=smoothstep(1.,2.,realm); // 0 -> realm2 blend
    vec3 jungle=vec3(.35,.55,.4);
    vec3 med=vec3(.85,.62,.5);
    vec3 base1=mix(jungle,med,clamp(realm,0.,1.));
    vec3 space2=vec3(.05,.03,.15);
    vec3 base=mix(base1,space2,sp);
    float horizon=mix(1.,.3,sp);
    vec3 col=mix(base*1.4,vec3(.95,.7,.55)*(1.-.5*sp),pow(clamp(1.-rd.y,0.,1.),3.)*horizon);
    // giant sun / ringed planet
    vec3 sunDir=normalize(vec3(.55,.12,-1.));
    float sd=dot(rd,sunDir);
    if(sp>.5){
        vec3 pp=rd-sunDir*dot(rd,sunDir);
        float ring=smoothstep(.12,.1,abs(length(pp)-.16))*smoothstep(.1,.14,length(pp));
        col+=ring*vec3(.7,.6,.8)*1.4;
        col+=vec3(.6,.45,.75)*pow(max(sd,0.),400.); // planet disc glow
    } else {
        col+=vec3(1.,.8,.55)*pow(max(sd,0.),6.)*.7;
        col+=vec3(1.,.95,.85)*pow(max(sd,0.),2000.)*8.;
    }
    // cloud bands
    float cl=fbm(rd.xz/max(rd.y,.02)*1.2+vec2(time*.02,0.));
    cl=smoothstep(.45,.75,cl)*smoothstep(0.,.15,rd.y);
    vec3 cc=mix(vec3(1.,.85,.75),vec3(.3,.2,.5),sp);
    col=mix(col,cc,cl*.65);
    // stars for space
    if(sp>.5) col+=vec3(step(.998,hash(floor(rd.xy*400.+rd.z*100.))))*(.6)*sp*smoothstep(.05,.3,rd.y);
    // distant layered mountains
    float m=0.;
    for(int i=0;i<3;i++){
        float fi=float(i);
        float mh=fbm(vec2(atan(rd.x,-rd.z)*3.+fi*7.,fi))* (.12-.03*fi);
        m=max(m,(1.-smoothstep(mh,mh+.005,rd.y))*(1.-.22*fi));
    }
    vec3 mc=mix(mix(vec3(.25,.2,.3),vec3(.35,.28,.4),m),vec3(.12,.08,.25),sp);
    col=mix(col,mc,m);
    return col;
}

vec3 shade(vec3 p,vec3 rd,int id,vec3 n,float t){
    vec3 sunDir=normalize(vec3(.55,.12,-1.));
    vec3 sunCol=mix(mix(mix(vec3(1.,.9,.7),vec3(1.,.85,.65),clamp(realm,0.,1.)),vec3(.6,.55,.9),smoothstep(1.,2.,realm)),vec3(.6,.55,.9),0.);
    float sp=smoothstep(1.,2.,realm);
    if(sp>.5) sunCol=vec3(.6,.55,.9);
    vec3 alb;
    if(id==1){ // rock
        alb=mix(vec3(.32,.3,.34),vec3(.22,.3,.2),smoothstep(.4,.6,noise(p.xz*.2)))*(.7+.5*noise(p.xz*3.));
        alb*=.8+.4*noise(p.xz*12.);
    } else if(id==2){ alb=vec3(.42,.4,.44); }
    else if(id==3){ // knight steel with gold trim
        float gold=smoothstep(.03,.0,abs(fract(p.y*2.)-.5)-.35)*step(abs(dot(n,vec3(0,0,1))),.8);
        alb=mix(vec3(.4,.42,.51),vec3(.94,.61,.16),gold);if(p.y<7.7&&p.y>6.47&&p.z>-5.9)alb=vec3(.07,.23,.48);
    } else { alb=vec3(.1,.55,.5); } // portal stone (glows separately)
    float dif=max(dot(n,sunDir),0.);
    // long soft shadow
    float sh=1.; vec3 sp2=p+n*.02;
    for(int i=1;i<=9;i++){float h=mapF(sp2+sunDir*.5*float(i));sh=min(sh,smoothstep(0.,.08,h/.5));sp2+=sunDir*.5*float(i)*.8;if(sh<.01)break;}
    sh=clamp(sh,0.,1.);
    float rim=pow(clamp(1.-dot(n,-rd),0.,1.),3.);
    vec3 col=alb*(dif*sh*sunCol*1.6);
    col+=alb*skyCol(n)*.35*AO(p,n);
    col+=sunCol*rim*.8*sh;
    // height fog
    float fog=1.-exp(-t*.014);
    vec3 fogCol=mix(vec3(.85,.57,.44),vec3(.2,.15,.4),sp);
    col=mix(col,fogCol,fog*.8);
    return col;
}

void main(){
    vec2 uv=(gl_FragCoord.xy-.5*res)/res.y;
    // camera: dolly past knight at human height
    float ct=time*.4;
    vec3 ro=vec3(-6.45+sin(ct*.4)*.39, 7.34, -1.45-.45*sin(ct*.32));
    vec3 lk=vec3(-3.9,6.9,-30.);
    vec3 fw=normalize(lk-ro);
    vec3 rt=normalize(cross(fw,vec3(0,1,0)));
    vec3 up=cross(rt,fw);
    vec3 rd=normalize(fw*1.4+rt*uv.x+up*uv.y);

    // knight slightly left third: shift look


    float t=.01; int id=0; float d;
    vec3 p;
    for(int i=0;i<MAXSTEP;i++){
        p=ro+rd*t;
        d=map(p,id);
        if(d<.0015*t||t>400.)break;
        t+=d*.9;
    }
    vec3 col;
    if(t<400.&&d<.002*t+0.005){
        vec3 n=nrm(p);
        col=shade(p,rd,id,n,t);
        // portal glow
        vec3 pc=p-vec3(4.,0.,-66.);
        float glow=smoothstep(16.,12.,length(vec2(pc.x,pc.y)))*smoothstep(-13.,-6.,pc.y);
        vec3 turq=vec3(.1,1.,.9);
        float glyph=smoothstep(.4,.6,noise(vec2(atan(pc.x,pc.z)*6.,pc.y*.8)+vec2(0.,time*.3)));
        if(id==4)col+=turq*glow*(2.2+1.5*glyph)*exp(-t*.02);
    } else col=skyCol(rd);
    // vignette + grade
    col*=1.-.35*dot(uv,uv);
    col=pow(max(col,0.),vec3(.4545));
    col=mix(col,col*vec3(1.05,.98,.92),.5);
    fragColor=vec4(col,1.);
}
