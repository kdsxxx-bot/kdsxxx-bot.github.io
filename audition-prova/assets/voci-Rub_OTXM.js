import{C as V}from"./subjects-BocUdASs.js";import{a as U,l as Z}from"./theme-D4vChmYH.js";import{s as nn}from"./tessere-aP1uQSeo.js";import{n as tn}from"./audio-DNE0x38W.js";import{s as sn}from"./progress-BFHjeU7x.js";import{t as en}from"./trialLogUi-B_dlrYFr.js";class an{constructor(t=!0){this.allowed=t,this.asked=new Map}request(t){return this.allowed?(this.asked.set(t,this.count(t)+1),!0):!1}count(t){return this.asked.get(t)??0}get used(){return this.asked.size>0}kinds(){return[...this.asked.keys()]}counts(){return Object.fromEntries(this.asked)}reset(){this.asked.clear()}}const ln=5,on=30,rn=n=>n.voci.length>=2&&n.voci.length<=ln&&n.secondi<=on&&n.calibrazione.da.startsWith("misurata")&&n.calibrazione.esecuzioni.length>0,S=n=>Array.from({length:n},()=>!0);function cn(n,t){const e=n.map((s,a)=>a===t?!s:s);return e.some(Boolean)?e:n}const dn=(n,t)=>n[t]&&n.filter(Boolean).length===1?S(n.length):n.map((e,s)=>s===t),H=n=>n.map(t=>t?1:0);function gn(n,t){const e=n.partitura.ascisse;if(t<=e[0][0])return e[0][1];for(let s=1;s<e.length;s++)if(t<e[s][0])return e[s-1][1]+(t-e[s-1][0])/(e[s][0]-e[s-1][0])*(e[s][1]-e[s-1][1]);return e[e.length-1][1]}function hn(n,t){const e=n.partitura.ascisse;let s=e[0];for(const a of e)a[1]<=t+.012&&(s=a);return Math.max(0,s[0]-.05)}function O(n,t){const e=a=>{for(let i=a.length-1;i>0;i--){const c=Math.floor(t()*(i+1));[a[i],a[c]]=[a[c],a[i]]}return a},s=Array.from({length:Math.max(0,n-2)},(a,i)=>i+1);return{queue:[...e([0,n-1]),...e(s)],done:[],returned:[]}}function kn(n,t,e){const[s,...a]=n.queue;if(s===void 0)return n;const i=t===s,c=(!i||e)&&!n.returned.includes(s);return{queue:c?[...a,s]:a,done:[...n.done,{voice:s,correct:i,helped:e}],returned:c?[...n.returned,s]:n.returned}}const mn=1.1,fn=n=>Array.from({length:n},(t,e)=>e===0?.75:e===n-1?.85:1.2),wn=(n,t)=>Math.floor(n.done.length/2)%t;function pn(n){const t=new Map(n.done.map(s=>[s.voice,s])),e=s=>[...t.values()].filter(s).map(a=>a.voice).sort((a,i)=>a-i);return{alone:e(s=>s.correct&&!s.helped),withHelp:e(s=>s.correct&&s.helped),open:e(s=>!s.correct)}}const un="bwv244.44",bn="feb869483c2e",Mn="Befiehl du deine Wege",Ln="dalla Passione secondo Matteo",xn="Johann Sebastian Bach",vn=23.467,yn=[{id:"soprano",file:"soprano.mp3",note:[[.24,1.746,66],[1.711,3.216,71],[3.181,4.687,69],[4.652,6.157,67],[6.122,7.628,66],[7.593,10.879,64],[10.844,12.779,66],[13.069,14.575,73],[14.54,15.95,74],[16.01,17.516,74],[17.481,18.251,73],[18.216,18.986,71],[18.951,20.767,73],[20.732,22.667,71]]},{id:"contralto",file:"contralto.mp3",note:[[.255,1.651,62],[1.726,3.121,62],[3.196,4.592,62],[4.667,5.422,62],[5.402,6.062,64],[6.137,6.893,64],[6.873,7.533,62],[7.608,9.099,62],[9.079,10.879,61],[10.859,12.779,62],[13.084,14.575,64],[14.555,15.31,62],[15.29,16.045,64],[16.025,17.421,66],[17.496,19.877,66],[19.857,20.767,64],[20.747,22.667,62]]},{id:"tenore",file:"tenore.mp3",note:[[.259,1.746,57],[1.73,3.216,55],[3.2,4.687,57],[4.671,5.422,59],[5.406,6.062,57],[6.141,7.628,57],[7.612,9.099,59],[9.083,10.784,57],[10.863,12.779,57],[13.088,14.575,58],[14.559,15.95,59],[16.029,17.421,59],[17.5,18.986,59],[18.97,20.767,58],[20.751,22.667,59]]},{id:"basso",file:"basso.mp3",note:[[.25,1.746,50],[1.721,3.216,55],[3.191,4.687,54],[4.662,5.422,47],[5.397,6.157,49],[6.132,7.628,50],[7.603,9.099,43],[9.074,10.879,45],[10.854,12.779,50],[13.079,14.575,49],[14.55,15.31,47],[15.285,16.045,49],[16.02,16.781,50],[16.756,17.516,52],[17.491,18.986,54],[18.961,20.767,42],[20.742,22.667,47]]}],En=[.25,1.721,3.191,4.662,6.132,7.603,9.074,10.854,13.079,14.55,16.02,17.491,18.961,20.742,22.767,24.792],An=[[0,13.029],[13.059,22.917]],zn={file:"partitura.svg",rapporto:1.8472,righe:[.125,.375,.625,.875],ascisse:[[.25,.14023],[1.721,.19759],[3.191,.24045],[4.662,.28331],[5.397,.31338],[6.132,.34346],[6.868,.37353],[7.603,.41812],[9.074,.46098],[10.854,.50383],[13.079,.54669],[14.55,.60406],[15.285,.63414],[16.02,.66421],[16.756,.69429],[17.491,.72436],[18.226,.75444],[18.961,.78451],[19.852,.81459],[20.742,.86744]],quarti:[0,1,2,3,3.5,4,4.5,5,6,7,8,9,9.5,10,10.5,11,11.5,12,12.5,13]},qn={da:"misurata (stesso brano)",esecuzioni:["Philharmonia Chorus, Klemperer, 1962","Thomanerchor, Ramin, 1941"],battitiAlMinuto:40.8,corona:1.309,respiro:.3,primaDellaCorona:1.211},jn={partitura:"J. S. Bach, corale a quattro voci; codifica del corpus di music21",interprete:"Parnassum, interpretazione calibrata su esecuzioni corali",strumento:"Accurate-Salamander Grand Piano 6.3 (Chisato Yamauchi, dal Salamander di Alexander Holm), CC BY 3.0"},D={id:un,impronta:bn,titolo:Mn,opera:Ln,compositore:xn,secondi:vn,voci:yn,battiti:En,frasi:An,partitura:zn,calibrazione:qn,crediti:jn},Sn=`<svg viewBox="0 0 532 288" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" overflow="visible" id="o1bwmkgl">
   
   <defs>
      <g id="E050-o1bwmkgl">
         <path transform="scale(1,-1)" d="M441 -245c-23 -4 -48 -6 -76 -6c-59 0 -102 7 -130 20c-88 42 -150 93 -187 154c-26 44 -43 103 -48 176c0 6 -1 13 -1 19c0 54 15 111 45 170c29 57 65 106 110 148s96 85 153 127c-3 16 -8 46 -13 92c-4 43 -5 73 -5 89c0 117 16 172 69 257c34 54 64 82 89 82 c21 0 43 -30 69 -92s39 -115 41 -159v-15c0 -109 -21 -162 -67 -241c-13 -20 -63 -90 -98 -118c-13 -9 -25 -19 -37 -29l31 -181c8 1 18 2 28 2c58 0 102 -12 133 -35c59 -43 92 -104 98 -184c1 -7 1 -15 1 -22c0 -123 -87 -209 -181 -248c8 -57 17 -110 25 -162 c5 -31 6 -58 6 -80c0 -30 -5 -53 -14 -70c-35 -64 -88 -99 -158 -103c-5 0 -11 -1 -16 -1c-37 0 -72 10 -108 27c-50 24 -77 59 -80 105v11c0 29 7 55 20 76c18 28 45 42 79 44h6c49 0 93 -42 97 -87v-9c0 -51 -34 -86 -105 -106c17 -24 51 -36 102 -36c62 0 116 43 140 85 c9 16 13 41 13 74c0 20 -1 42 -5 67c-8 53 -18 106 -26 159zM461 939c-95 0 -135 -175 -135 -286c0 -24 2 -48 5 -71c50 39 92 82 127 128c40 53 60 100 60 140v8c-4 53 -22 81 -55 81h-2zM406 119l54 -326c73 25 110 78 110 161c0 7 0 15 -1 23c-7 95 -57 142 -151 142h-12 zM382 117c-72 -2 -128 -47 -128 -120v-7c2 -46 43 -99 75 -115c-3 -2 -7 -5 -10 -10c-70 33 -116 88 -123 172v11c0 68 44 126 88 159c23 17 49 29 78 36l-29 170c-21 -13 -52 -37 -92 -73c-50 -44 -86 -84 -109 -119c-45 -69 -67 -130 -67 -182v-13c5 -68 35 -127 93 -176 s125 -73 203 -73c25 0 50 3 75 9c-19 111 -36 221 -54 331z" />
      </g>
      <g id="E262-o1bwmkgl">
         <path transform="scale(1,-1)" d="M136 186v169h17v-164l44 14v-91l-44 -14v-165l44 12v-91l-44 -13v-155h-17v150l-76 -22v-155h-17v149l-43 -13v90l43 14v167l-43 -14v92l43 13v169h17v-163zM60 73v-167l76 22v168z" />
      </g>
      <g id="E08A-o1bwmkgl">
         <path transform="scale(1,-1)" d="M340 179c-9 24 -56 41 -89 41c-46 0 -81 -28 -100 -58c-17 -28 -25 -78 -25 -150c0 -65 2 -111 8 -135c8 -31 18 -49 40 -67c20 -17 43 -25 70 -25c54 0 92 36 115 75c14 25 23 54 28 88h27c0 -63 -24 -105 -58 -141c-35 -38 -82 -56 -140 -56c-45 0 -83 13 -115 39 c-57 45 -101 130 -101 226c0 59 33 127 68 163c36 37 97 72 160 72c36 0 93 -21 121 -40c11 -8 23 -17 33 -30c19 -23 27 -48 27 -76c0 -51 -35 -88 -86 -88c-43 0 -76 27 -76 68c0 26 7 35 21 51c15 17 32 27 58 32c7 2 14 7 14 11z" />
      </g>
      <g id="E0A4-o1bwmkgl">
         <path transform="scale(1,-1)" d="M0 -39c0 68 73 172 200 172c66 0 114 -37 114 -95c0 -84 -106 -171 -218 -171c-64 0 -96 30 -96 94z" />
      </g>
      <g id="E062-o1bwmkgl">
         <path transform="scale(1,-1)" d="M582 -120c0 32 26 58 58 58s58 -26 58 -58s-26 -58 -58 -58s-58 26 -58 58zM582 120c0 32 26 58 58 58s58 -26 58 -58s-26 -58 -58 -58s-58 26 -58 58zM158 96c51 0 73 -14 88 -49l16 -39c0 -17 -2 -30 -7 -40c-3 -11 -10 -21 -19 -31c-17 -18 -49 -43 -84 -43 c-55 0 -77 13 -112 44c-24 21 -35 55 -35 100c0 46 14 81 32 112c30 52 71 79 137 93l36 6l26 2c154 0 235 -68 274 -182c11 -32 18 -68 18 -107c0 -103 -26 -182 -68 -250c-89 -145 -234 -230 -412 -288l-30 -5c-9 0 -14 3 -14 8c3 10 5 11 10 16c35 15 70 30 96 44l78 43 c96 57 162 136 197 258c9 33 17 60 22 100c3 22 5 35 6 39c-7 69 -16 115 -23 140s-4 22 -16 40c-8 12 -19 23 -31 34c-24 21 -62 44 -118 44c-48 0 -84 -8 -113 -28c-28 -19 -42 -44 -42 -73v-16c2 -5 3 -9 4 -11c24 22 52 39 84 39z" />
      </g>
      <g id="E0A3-o1bwmkgl">
         <path transform="scale(1,-1)" d="M278 64c0 22 -17 39 -43 39c-12 0 -26 -3 -41 -10c-85 -43 -165 -94 -165 -156c5 -25 15 -32 49 -32c67 11 200 95 200 159zM0 -36c0 68 73 174 200 174c66 0 114 -39 114 -97c0 -84 -106 -173 -218 -173c-64 0 -96 32 -96 96z" />
      </g>
      <g id="E4C0-o1bwmkgl">
         <path transform="scale(1,-1)" d="M0 0c0 0 40 320 300 320s300 -320 300 -320h-32s-38 227 -268 227s-268 -227 -268 -227h-32zM355 52c0 -30 -25 -55 -55 -55s-55 25 -55 55s25 55 55 55s55 -25 55 -55z" />
      </g>
      <g id="E240-o1bwmkgl">
         <path transform="scale(1,-1)" d="M179 -646c15 29 29 55 46 102c18 49 30 108 30 138c0 105 -80 173 -168 200c-18 5 -47 9 -87 16v190h22c8 0 33 -61 71 -95c4 -3 -2 3 61 -56c62 -58 122 -137 122 -241c0 -38 -13 -106 -35 -163c-20 -51 -43 -99 -66 -132c-6 -5 -10 -7 -13 -7s-5 2 -5 5l4 10 c1 3 14 25 18 33z" />
      </g>
      <g id="E044-o1bwmkgl">
         <path transform="scale(1,-1)" d="M0 0c0 28 22 50 50 50s50 -22 50 -50s-22 -50 -50 -50s-50 22 -50 50z" />
      </g>
   </defs>
   <style type="text/css">#o1bwmkgl g.ending, #o1bwmkgl g.fing, #o1bwmkgl g.reh, #o1bwmkgl g.tempo {font-weight:bold;}#o1bwmkgl g.dir, #o1bwmkgl g.dynam, #o1bwmkgl g.mNum {font-style:italic;}#o1bwmkgl g.label {font-weight:normal;}#o1bwmkgl ellipse, #o1bwmkgl path, #o1bwmkgl polygon, #o1bwmkgl polyline, #o1bwmkgl rect {stroke:currentColor}#o1bwmkgl g.cursor {fill:dodgerblue; color:dodgerblue;}#o1bwmkgl g.cursor.chord {fill:limegreen; color:limegreen;}#o1bwmkgl g.placeholder {visibility:hidden}</style>
   <svg class="definition-scale" color="black" font-family="Times, serif" viewBox="0 0 13300 7200">
      <g class="page-margin" transform="translate(200, 0)">
         <g id="y1nt00f5" class="mdiv pageMilestone" />
         <g id="z1tqemu9" class="score pageMilestone" />
         <g id="dx7zwoa" class="system">
            <path d="M13 540 L13 6660" stroke-width="27" />
            <g id="bwj0kmo" class="section placeholder systemMilestone">
               <ellipse cx="0" cy="-540" rx="90" ry="90" />
            </g>
            <g id="x201ntk" class="section placeholder systemMilestone">
               <ellipse cx="0" cy="0" rx="90" ry="90" />
            </g>
            <g id="ookl18y" class="measure">
               <g id="x14tw9hu" class="staff" data-n="1">
                  <path d="M0 540 L2448 540" stroke-width="13" />
                  <path d="M0 720 L2448 720" stroke-width="13" />
                  <path d="M0 900 L2448 900" stroke-width="13" />
                  <path d="M0 1080 L2448 1080" stroke-width="13" />
                  <path d="M0 1260 L2448 1260" stroke-width="13" />
                  <g id="gghaf7i" class="clef">
                     <use xlink:href="#E050-o1bwmkgl" transform="translate(117, 1080) scale(0.72, 0.72)" />
                  </g>
                  <g id="h1nur18e" class="keySig">
                     <g id="i12mtes4" class="keyAccid">
                        <use xlink:href="#E262-o1bwmkgl" transform="translate(798, 540) scale(0.72, 0.72)" />
                     </g>
                     <g id="j1gix1hk" class="keyAccid">
                        <use xlink:href="#E262-o1bwmkgl" transform="translate(976, 810) scale(0.72, 0.72)" />
                     </g>
                  </g>
                  <g id="kxbo32e" class="meterSig">
                     <use xlink:href="#E08A-o1bwmkgl" transform="translate(1297, 900) scale(0.72, 0.72)" />
                  </g>
                  <g id="y169256d" class="layer">
                     <g id="z6957y8" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(1865, 1170) scale(0.72, 0.72)" />
                        </g>
                        <g id="cm4tqq8" class="stem">
                           <path d="M2082 1142 L2082 540" stroke-width="18" />
                        </g>
                        <g id="a1dkisyy" class="accid" />
                     </g>
                  </g>
               </g>
               <g id="i1tl0e3g" class="staff" data-n="2">
                  <path d="M0 2340 L2448 2340" stroke-width="13" />
                  <path d="M0 2520 L2448 2520" stroke-width="13" />
                  <path d="M0 2700 L2448 2700" stroke-width="13" />
                  <path d="M0 2880 L2448 2880" stroke-width="13" />
                  <path d="M0 3060 L2448 3060" stroke-width="13" />
                  <g id="l1xhq8sw" class="clef">
                     <use xlink:href="#E050-o1bwmkgl" transform="translate(117, 2880) scale(0.72, 0.72)" />
                  </g>
                  <g id="m1uwuwzn" class="keySig">
                     <g id="np5hzb7" class="keyAccid">
                        <use xlink:href="#E262-o1bwmkgl" transform="translate(798, 2340) scale(0.72, 0.72)" />
                     </g>
                     <g id="o1duwrr7" class="keyAccid">
                        <use xlink:href="#E262-o1bwmkgl" transform="translate(976, 2610) scale(0.72, 0.72)" />
                     </g>
                  </g>
                  <g id="pqkcf1g" class="meterSig">
                     <use xlink:href="#E08A-o1bwmkgl" transform="translate(1297, 2700) scale(0.72, 0.72)" />
                  </g>
                  <g id="j194mpan" class="layer">
                     <g id="k1npm3t5" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(1865, 3150) scale(0.72, 0.72)" />
                        </g>
                        <g id="d1uiyu9f" class="stem">
                           <path d="M2082 3122 L2082 2520" stroke-width="18" />
                        </g>
                     </g>
                  </g>
               </g>
               <g id="ugheinq" class="staff" data-n="3">
                  <path d="M0 4140 L2448 4140" stroke-width="13" />
                  <path d="M0 4320 L2448 4320" stroke-width="13" />
                  <path d="M0 4500 L2448 4500" stroke-width="13" />
                  <path d="M0 4680 L2448 4680" stroke-width="13" />
                  <path d="M0 4860 L2448 4860" stroke-width="13" />
                  <g id="q1jpza0v" class="clef">
                     <use xlink:href="#E062-o1bwmkgl" transform="translate(117, 4320) scale(0.72, 0.72)" />
                  </g>
                  <g id="rm8c1cg" class="keySig">
                     <g id="sbbfy0h" class="keyAccid">
                        <use xlink:href="#E262-o1bwmkgl" transform="translate(798, 4320) scale(0.72, 0.72)" />
                     </g>
                     <g id="t1soakkr" class="keyAccid">
                        <use xlink:href="#E262-o1bwmkgl" transform="translate(976, 4590) scale(0.72, 0.72)" />
                     </g>
                  </g>
                  <g id="u1qji1jh" class="meterSig">
                     <use xlink:href="#E08A-o1bwmkgl" transform="translate(1297, 4500) scale(0.72, 0.72)" />
                  </g>
                  <g id="v1nqcrb5" class="layer">
                     <g id="w1dugh6s" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(1865, 4140) scale(0.72, 0.72)" />
                        </g>
                        <g id="euo28tz" class="stem">
                           <path d="M1874 4168 L1874 4770" stroke-width="18" />
                        </g>
                     </g>
                  </g>
               </g>
               <g id="cdk6g8k" class="staff" data-n="4">
                  <path d="M0 5940 L2448 5940" stroke-width="13" />
                  <path d="M0 6120 L2448 6120" stroke-width="13" />
                  <path d="M0 6300 L2448 6300" stroke-width="13" />
                  <path d="M0 6480 L2448 6480" stroke-width="13" />
                  <path d="M0 6660 L2448 6660" stroke-width="13" />
                  <g id="v16h9knf" class="clef">
                     <use xlink:href="#E062-o1bwmkgl" transform="translate(117, 6120) scale(0.72, 0.72)" />
                  </g>
                  <g id="wlv8i3p" class="keySig">
                     <g id="x1lbhgbb" class="keyAccid">
                        <use xlink:href="#E262-o1bwmkgl" transform="translate(798, 6120) scale(0.72, 0.72)" />
                     </g>
                     <g id="ycg25xr" class="keyAccid">
                        <use xlink:href="#E262-o1bwmkgl" transform="translate(976, 6390) scale(0.72, 0.72)" />
                     </g>
                  </g>
                  <g id="z188w0gk" class="meterSig">
                     <use xlink:href="#E08A-o1bwmkgl" transform="translate(1297, 6300) scale(0.72, 0.72)" />
                  </g>
                  <g id="d1tbbbio" class="layer">
                     <g id="e2fu4p2" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(1865, 6300) scale(0.72, 0.72)" />
                        </g>
                        <g id="f1oc9vi9" class="stem">
                           <path d="M1874 6328 L1874 6900" stroke-width="18" />
                        </g>
                     </g>
                  </g>
               </g>
               <g id="wt1pg07" class="barLine">
                  <path d="M2435 540 L2435 1260" stroke-width="27" />
                  <path d="M2435 2340 L2435 3060" stroke-width="27" />
                  <path d="M2435 4140 L2435 4860" stroke-width="27" />
                  <path d="M2435 5940 L2435 6660" stroke-width="27" />
               </g>
            </g>
            <g id="bkp3wir" class="measure">
               <g id="kg0c2kk" class="staff" data-n="1">
                  <path d="M2448 540 L5381 540" stroke-width="13" />
                  <path d="M2448 720 L5381 720" stroke-width="13" />
                  <path d="M2448 900 L5381 900" stroke-width="13" />
                  <path d="M2448 1080 L5381 1080" stroke-width="13" />
                  <path d="M2448 1260 L5381 1260" stroke-width="13" />
                  <g id="l1vhus30" class="layer">
                     <g id="m1w6hrbc" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(2628, 900) scale(0.72, 0.72)" />
                        </g>
                        <g id="g4j3gto" class="stem">
                           <path d="M2637 928 L2637 1500" stroke-width="18" />
                        </g>
                     </g>
                     <g id="n44udrl" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(3198, 990) scale(0.72, 0.72)" />
                        </g>
                        <g id="hb2mlx5" class="stem">
                           <path d="M3207 1018 L3207 1560" stroke-width="18" />
                        </g>
                     </g>
                     <g id="owb2zs3" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(3768, 1080) scale(0.72, 0.72)" />
                        </g>
                        <g id="i1lne42g" class="stem">
                           <path d="M3777 1108 L3777 1620" stroke-width="18" />
                        </g>
                     </g>
                     <g id="px80n1t" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(4568, 1170) scale(0.72, 0.72)" />
                        </g>
                        <g id="jlqp5rd" class="stem">
                           <path d="M4785 1142 L4785 540" stroke-width="18" />
                        </g>
                        <g id="qvdrqkw" class="accid" />
                     </g>
                  </g>
               </g>
               <g id="ut59okw" class="staff" data-n="2">
                  <path d="M2448 2340 L5381 2340" stroke-width="13" />
                  <path d="M2448 2520 L5381 2520" stroke-width="13" />
                  <path d="M2448 2700 L5381 2700" stroke-width="13" />
                  <path d="M2448 2880 L5381 2880" stroke-width="13" />
                  <path d="M2448 3060 L5381 3060" stroke-width="13" />
                  <g id="vrry12u" class="layer">
                     <g id="wjmsbuf" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(2628, 3150) scale(0.72, 0.72)" />
                        </g>
                        <g id="k13uur0x" class="stem">
                           <path d="M2845 3122 L2845 2520" stroke-width="18" />
                        </g>
                     </g>
                     <g id="x14qk76d" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(3198, 3150) scale(0.72, 0.72)" />
                        </g>
                        <g id="lba9i40" class="stem">
                           <path d="M3415 3122 L3415 2520" stroke-width="18" />
                        </g>
                     </g>
                     <g id="y1hlij77" class="beam">
                        <polygon points="3976,2475 5194,2475 5194,2565 3976,2565" />
                        <g id="z8jv8vm" class="note">
                           <g class="notehead">
                              <use xlink:href="#E0A4-o1bwmkgl" transform="translate(3768, 3150) scale(0.72, 0.72)" />
                           </g>
                           <g id="my2u3uh" class="stem">
                              <path d="M3985 3122 L3985 2493" stroke-width="18" />
                           </g>
                        </g>
                        <g id="arxx6m3" class="note">
                           <g class="notehead">
                              <use xlink:href="#E0A4-o1bwmkgl" transform="translate(4168, 3060) scale(0.72, 0.72)" />
                           </g>
                           <g id="nmfdey5" class="stem">
                              <path d="M4385 3032 L4385 2493" stroke-width="18" />
                           </g>
                        </g>
                        <g id="b1wfdxy8" class="note">
                           <g class="notehead">
                              <use xlink:href="#E0A4-o1bwmkgl" transform="translate(4568, 3060) scale(0.72, 0.72)" />
                           </g>
                           <g id="oa5q7r7" class="stem">
                              <path d="M4785 3032 L4785 2493" stroke-width="18" />
                           </g>
                        </g>
                        <g id="cwxv9aa" class="note">
                           <g class="notehead">
                              <use xlink:href="#E0A4-o1bwmkgl" transform="translate(4968, 3150) scale(0.72, 0.72)" />
                           </g>
                           <g id="p1wxtpi8" class="stem">
                              <path d="M5185 3122 L5185 2493" stroke-width="18" />
                           </g>
                        </g>
                     </g>
                  </g>
               </g>
               <g id="gdkjo8n" class="staff" data-n="3">
                  <path d="M2448 4140 L5381 4140" stroke-width="13" />
                  <path d="M2448 4320 L5381 4320" stroke-width="13" />
                  <path d="M2448 4500 L5381 4500" stroke-width="13" />
                  <path d="M2448 4680 L5381 4680" stroke-width="13" />
                  <path d="M2448 4860 L5381 4860" stroke-width="13" />
                  <g id="ht0eixf" class="layer">
                     <g id="i1oe4x9e" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(2628, 4230) scale(0.72, 0.72)" />
                        </g>
                        <g id="q1r4u8r" class="stem">
                           <path d="M2637 4258 L2637 4860" stroke-width="18" />
                        </g>
                     </g>
                     <g id="jy52stl" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(3198, 4140) scale(0.72, 0.72)" />
                        </g>
                        <g id="rbdgrxt" class="stem">
                           <path d="M3207 4168 L3207 4770" stroke-width="18" />
                        </g>
                     </g>
                     <g id="kjfwcvl" class="beam">
                        <polygon points="3768,4725 4186,4770 4186,4680 3768,4635" />
                        <g id="lg9rg7g" class="note">
                           <g class="notehead">
                              <use xlink:href="#E0A4-o1bwmkgl" transform="translate(3768, 4050) scale(0.72, 0.72)" />
                           </g>
                           <g id="swikg3v" class="stem">
                              <path d="M3777 4078 L3777 4707" stroke-width="18" />
                           </g>
                        </g>
                        <g id="m5ihlm8" class="note">
                           <g class="notehead">
                              <use xlink:href="#E0A4-o1bwmkgl" transform="translate(4168, 4140) scale(0.72, 0.72)" />
                           </g>
                           <g id="tc4gs2v" class="stem">
                              <path d="M4177 4168 L4177 4752" stroke-width="18" />
                           </g>
                        </g>
                     </g>
                     <g id="n1rtez8h" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(4568, 4140) scale(0.72, 0.72)" />
                        </g>
                        <g id="u1jgykw9" class="stem">
                           <path d="M4577 4168 L4577 4770" stroke-width="18" />
                        </g>
                     </g>
                  </g>
               </g>
               <g id="o16hm7vt" class="staff" data-n="4">
                  <path d="M2448 5940 L5381 5940" stroke-width="13" />
                  <path d="M2448 6120 L5381 6120" stroke-width="13" />
                  <path d="M2448 6300 L5381 6300" stroke-width="13" />
                  <path d="M2448 6480 L5381 6480" stroke-width="13" />
                  <path d="M2448 6660 L5381 6660" stroke-width="13" />
                  <g id="pf4rmlw" class="layer">
                     <g id="q8zknam" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(2628, 6030) scale(0.72, 0.72)" />
                        </g>
                        <g id="v12gwqvj" class="stem">
                           <path d="M2637 6058 L2637 6660" stroke-width="18" />
                        </g>
                     </g>
                     <g id="ry7xj17" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(3198, 6120) scale(0.72, 0.72)" />
                        </g>
                        <g id="wlblg6t" class="stem">
                           <path d="M3207 6148 L3207 6750" stroke-width="18" />
                        </g>
                        <g id="s1tfbtrp" class="accid" />
                     </g>
                     <g id="t1d1hyfo" class="beam">
                        <polygon points="3976,5760 4394,5715 4394,5805 3976,5850" />
                        <g id="u16w8q4m" class="note">
                           <g class="notehead">
                              <use xlink:href="#E0A4-o1bwmkgl" transform="translate(3768, 6480) scale(0.72, 0.72)" />
                           </g>
                           <g id="xup8iqh" class="stem">
                              <path d="M3985 6452 L3985 5778" stroke-width="18" />
                           </g>
                        </g>
                        <g id="v1ahemkq" class="note">
                           <g class="notehead">
                              <use xlink:href="#E0A4-o1bwmkgl" transform="translate(4168, 6390) scale(0.72, 0.72)" />
                           </g>
                           <g id="y1m5eozn" class="stem">
                              <path d="M4385 6362 L4385 5733" stroke-width="18" />
                           </g>
                           <g id="wj3p6fm" class="accid" />
                        </g>
                     </g>
                     <g id="xi7whyg" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(4568, 6300) scale(0.72, 0.72)" />
                        </g>
                        <g id="z1gyig49" class="stem">
                           <path d="M4577 6328 L4577 6900" stroke-width="18" />
                        </g>
                     </g>
                  </g>
               </g>
               <g id="jpg9hrf" class="barLine">
                  <path d="M5368 540 L5368 1260" stroke-width="27" />
                  <path d="M5368 2340 L5368 3060" stroke-width="27" />
                  <path d="M5368 4140 L5368 4860" stroke-width="27" />
                  <path d="M5368 5940 L5368 6660" stroke-width="27" />
               </g>
            </g>
            <g id="r1hjcxxi" class="measure">
               <g id="aekmmep" class="staff" data-n="1">
                  <path d="M5381 540 L7854 540" stroke-width="13" />
                  <path d="M5381 720 L7854 720" stroke-width="13" />
                  <path d="M5381 900 L7854 900" stroke-width="13" />
                  <path d="M5381 1080 L7854 1080" stroke-width="13" />
                  <path d="M5381 1260 L7854 1260" stroke-width="13" />
                  <g id="b1furtlb" class="layer">
                     <g id="c1ahk71h" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A3-o1bwmkgl" transform="translate(5561, 1260) scale(0.72, 0.72)" />
                        </g>
                        <g id="a196wc1w" class="stem">
                           <path d="M5778 1232 L5778 630" stroke-width="18" />
                        </g>
                     </g>
                     <g id="dskrde7" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(6701, 1170) scale(0.72, 0.72)" />
                        </g>
                        <g id="bl7n1py" class="stem">
                           <path d="M6918 1142 L6918 540" stroke-width="18" />
                        </g>
                        <g id="erojwd1" class="accid" />
                     </g>
                     <g id="g12w421z" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(7271, 810) scale(0.72, 0.72)" />
                        </g>
                        <g id="c185vzl5" class="stem">
                           <path d="M7280 838 L7280 1440" stroke-width="18" />
                        </g>
                        <g id="h1s375ke" class="accid" />
                     </g>
                  </g>
               </g>
               <g id="m1ve6rz7" class="staff" data-n="2">
                  <path d="M5381 2340 L7854 2340" stroke-width="13" />
                  <path d="M5381 2520 L7854 2520" stroke-width="13" />
                  <path d="M5381 2700 L7854 2700" stroke-width="13" />
                  <path d="M5381 2880 L7854 2880" stroke-width="13" />
                  <path d="M5381 3060 L7854 3060" stroke-width="13" />
                  <g class="ledgerLines below">
                     <path d="M6083 3240 L6405 3240" stroke-width="22" />
                  </g>
                  <g id="nnern9a" class="layer">
                     <g id="o7vnn37" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(5561, 3150) scale(0.72, 0.72)" />
                        </g>
                        <g id="ddnnxxe" class="stem">
                           <path d="M5778 3122 L5778 2520" stroke-width="18" />
                        </g>
                     </g>
                     <g id="p1nt4a80" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(6131, 3240) scale(0.72, 0.72)" />
                        </g>
                        <g id="e1jiot1g" class="stem">
                           <path d="M6348 3212 L6348 2610" stroke-width="18" />
                        </g>
                        <g id="q12jhc86" class="accid" />
                     </g>
                     <g id="rz0j6gt" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(6701, 3150) scale(0.72, 0.72)" />
                        </g>
                        <g id="f1261ug0" class="stem">
                           <path d="M6918 3122 L6918 2520" stroke-width="18" />
                        </g>
                     </g>
                     <g id="t1ljwgrw" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(7271, 3060) scale(0.72, 0.72)" />
                        </g>
                        <g id="g7owu5v" class="stem">
                           <path d="M7488 3032 L7488 2430" stroke-width="18" />
                        </g>
                     </g>
                  </g>
               </g>
               <g id="x12xi8pc" class="staff" data-n="3">
                  <path d="M5381 4140 L7854 4140" stroke-width="13" />
                  <path d="M5381 4320 L7854 4320" stroke-width="13" />
                  <path d="M5381 4500 L7854 4500" stroke-width="13" />
                  <path d="M5381 4680 L7854 4680" stroke-width="13" />
                  <path d="M5381 4860 L7854 4860" stroke-width="13" />
                  <g id="y4vyul2" class="layer">
                     <g id="z9g5spx" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(5561, 4050) scale(0.72, 0.72)" />
                        </g>
                        <g id="hzhpr0j" class="stem">
                           <path d="M5570 4078 L5570 4680" stroke-width="18" />
                        </g>
                     </g>
                     <g id="ah1v0va" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(6131, 4140) scale(0.72, 0.72)" />
                        </g>
                        <g id="i1l01i5t" class="stem">
                           <path d="M6140 4168 L6140 4770" stroke-width="18" />
                        </g>
                     </g>
                     <g id="blkiqsn" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(6701, 4140) scale(0.72, 0.72)" />
                        </g>
                        <g id="jtb6bec" class="stem">
                           <path d="M6710 4168 L6710 4770" stroke-width="18" />
                        </g>
                     </g>
                     <g id="d849mct" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(7271, 4140) scale(0.72, 0.72)" />
                        </g>
                        <g id="k1va0240" class="stem">
                           <path d="M7280 4168 L7280 4770" stroke-width="18" />
                        </g>
                        <g id="em5tzq7" class="accid">
                           <use xlink:href="#E262-o1bwmkgl" transform="translate(7085, 4140) scale(0.72, 0.72)" />
                        </g>
                     </g>
                  </g>
               </g>
               <g id="h4v0p5x" class="staff" data-n="4">
                  <path d="M5381 5940 L7854 5940" stroke-width="13" />
                  <path d="M5381 6120 L7854 6120" stroke-width="13" />
                  <path d="M5381 6300 L7854 6300" stroke-width="13" />
                  <path d="M5381 6480 L7854 6480" stroke-width="13" />
                  <path d="M5381 6660 L7854 6660" stroke-width="13" />
                  <g id="ithxh7q" class="layer">
                     <g id="j4pjrpc" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(5561, 6660) scale(0.72, 0.72)" />
                        </g>
                        <g id="luriqjr" class="stem">
                           <path d="M5778 6632 L5778 6030" stroke-width="18" />
                        </g>
                     </g>
                     <g id="k12ar2nq" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(6131, 6570) scale(0.72, 0.72)" />
                        </g>
                        <g id="m1lv42kr" class="stem">
                           <path d="M6348 6542 L6348 5940" stroke-width="18" />
                        </g>
                     </g>
                     <g id="l1pruail" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(6701, 6300) scale(0.72, 0.72)" />
                        </g>
                        <g id="njbzg9x" class="stem">
                           <path d="M6710 6328 L6710 6900" stroke-width="18" />
                        </g>
                     </g>
                     <g id="nau5elb" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(7271, 6390) scale(0.72, 0.72)" />
                        </g>
                        <g id="o14ksqtg" class="stem">
                           <path d="M7488 6362 L7488 5760" stroke-width="18" />
                        </g>
                        <g id="o13g7d2x" class="accid" />
                     </g>
                  </g>
               </g>
               <g id="f14mn0ce" class="fermata">
                  <use xlink:href="#E4C0-o1bwmkgl" transform="translate(6598, 484) scale(0.72, 0.72)" />
               </g>
               <g id="szql2by" class="fermata">
                  <use xlink:href="#E4C0-o1bwmkgl" transform="translate(6598, 2293) scale(0.72, 0.72)" />
               </g>
               <g id="c6udwzb" class="fermata">
                  <use xlink:href="#E4C0-o1bwmkgl" transform="translate(6598, 3997) scale(0.72, 0.72)" />
               </g>
               <g id="m15i2wv" class="fermata">
                  <use xlink:href="#E4C0-o1bwmkgl" transform="translate(6598, 5893) scale(0.72, 0.72)" />
               </g>
               <g id="zpbxtgv" class="barLine">
                  <path d="M7841 540 L7841 1260" stroke-width="27" />
                  <path d="M7841 2340 L7841 3060" stroke-width="27" />
                  <path d="M7841 4140 L7841 4860" stroke-width="27" />
                  <path d="M7841 5940 L7841 6660" stroke-width="27" />
               </g>
            </g>
            <g id="i15lcvhg" class="measure">
               <g id="r2kwhnq" class="staff" data-n="1">
                  <path d="M7854 540 L11357 540" stroke-width="13" />
                  <path d="M7854 720 L11357 720" stroke-width="13" />
                  <path d="M7854 900 L11357 900" stroke-width="13" />
                  <path d="M7854 1080 L11357 1080" stroke-width="13" />
                  <path d="M7854 1260 L11357 1260" stroke-width="13" />
                  <g id="so2rw7q" class="layer">
                     <g id="t1f1dy69" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(8034, 720) scale(0.72, 0.72)" />
                        </g>
                        <g id="pfc5ae0" class="stem">
                           <path d="M8043 748 L8043 1350" stroke-width="18" />
                        </g>
                     </g>
                     <g id="u83539u" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(8834, 720) scale(0.72, 0.72)" />
                        </g>
                        <g id="q1bprfld" class="stem">
                           <path d="M8843 748 L8843 1350" stroke-width="18" />
                        </g>
                     </g>
                     <g id="v1or4zxg" class="beam">
                        <polygon points="9634,1440 10052,1485 10052,1395 9634,1350" />
                        <g id="w4xkx55" class="note">
                           <g class="notehead">
                              <use xlink:href="#E0A4-o1bwmkgl" transform="translate(9634, 810) scale(0.72, 0.72)" />
                           </g>
                           <g id="r1jiz1xg" class="stem">
                              <path d="M9643 838 L9643 1422" stroke-width="18" />
                           </g>
                           <g id="x1smvntx" class="accid" />
                        </g>
                        <g id="y1qtynk2" class="note">
                           <g class="notehead">
                              <use xlink:href="#E0A4-o1bwmkgl" transform="translate(10034, 900) scale(0.72, 0.72)" />
                           </g>
                           <g id="sglvjce" class="stem">
                              <path d="M10043 928 L10043 1467" stroke-width="18" />
                           </g>
                        </g>
                     </g>
                     <g id="z1qwgqnk" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(10434, 810) scale(0.72, 0.72)" />
                        </g>
                        <g id="t924wx6" class="stem">
                           <path d="M10443 838 L10443 1440" stroke-width="18" />
                        </g>
                        <g id="a1rip7ma" class="accid" />
                     </g>
                  </g>
               </g>
               <g id="dtrq0gh" class="staff" data-n="2">
                  <path d="M7854 2340 L11357 2340" stroke-width="13" />
                  <path d="M7854 2520 L11357 2520" stroke-width="13" />
                  <path d="M7854 2700 L11357 2700" stroke-width="13" />
                  <path d="M7854 2880 L11357 2880" stroke-width="13" />
                  <path d="M7854 3060 L11357 3060" stroke-width="13" />
                  <g id="e2wpn8m" class="layer">
                     <g id="f16c51a1" class="beam">
                        <polygon points="8242,2475 8660,2430 8660,2520 8242,2565" />
                        <g id="gtyksh5" class="note">
                           <g class="notehead">
                              <use xlink:href="#E0A4-o1bwmkgl" transform="translate(8034, 3150) scale(0.72, 0.72)" />
                           </g>
                           <g id="uopq0ko" class="stem">
                              <path d="M8251 3122 L8251 2493" stroke-width="18" />
                           </g>
                        </g>
                        <g id="h7qsoih" class="note">
                           <g class="notehead">
                              <use xlink:href="#E0A4-o1bwmkgl" transform="translate(8434, 3060) scale(0.72, 0.72)" />
                           </g>
                           <g id="vxq24jq" class="stem">
                              <path d="M8651 3032 L8651 2448" stroke-width="18" />
                           </g>
                        </g>
                     </g>
                     <g id="i1ayvksh" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(8834, 2970) scale(0.72, 0.72)" />
                        </g>
                        <g id="w1c68nkr" class="stem">
                           <path d="M9051 2942 L9051 2340" stroke-width="18" />
                        </g>
                        <g id="j148bqg1" class="accid" />
                     </g>
                     <g id="k1epcqzg" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(9634, 2970) scale(0.72, 0.72)" />
                        </g>
                        <g id="y1529m9m" class="dots">
                           <ellipse cx="9950" cy="2970" rx="36" ry="36" />
                        </g>
                        <g id="x1wc7f9j" class="stem">
                           <path d="M9851 2942 L9851 2340" stroke-width="18" />
                        </g>
                        <g id="l14e7hiq" class="accid" />
                     </g>
                     <g id="mzwc161" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(10834, 3060) scale(0.72, 0.72)" />
                        </g>
                        <g id="z1xrtw0b" class="stem">
                           <path d="M11051 3032 L11051 2430" stroke-width="18" />
                           <g id="a10sm9o7" class="flag">
                              <use xlink:href="#E240-o1bwmkgl" transform="translate(11042, 2430) scale(0.72, 0.72)" />
                           </g>
                        </g>
                     </g>
                  </g>
               </g>
               <g id="o1kolk77" class="staff" data-n="3">
                  <path d="M7854 4140 L11357 4140" stroke-width="13" />
                  <path d="M7854 4320 L11357 4320" stroke-width="13" />
                  <path d="M7854 4500 L11357 4500" stroke-width="13" />
                  <path d="M7854 4680 L11357 4680" stroke-width="13" />
                  <path d="M7854 4860 L11357 4860" stroke-width="13" />
                  <g id="p1yr9qkl" class="layer">
                     <g id="q1q3y2b0" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(8034, 4050) scale(0.72, 0.72)" />
                        </g>
                        <g id="b1kirgl9" class="stem">
                           <path d="M8043 4078 L8043 4680" stroke-width="18" />
                        </g>
                     </g>
                     <g id="r74u8tm" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(8834, 4050) scale(0.72, 0.72)" />
                        </g>
                        <g id="c1a8pzpc" class="stem">
                           <path d="M8843 4078 L8843 4680" stroke-width="18" />
                        </g>
                     </g>
                     <g id="s17hpdx0" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(9634, 4050) scale(0.72, 0.72)" />
                        </g>
                        <g id="dlvzx79" class="stem">
                           <path d="M9643 4078 L9643 4680" stroke-width="18" />
                        </g>
                     </g>
                     <g id="t1blphvx" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(10434, 4140) scale(0.72, 0.72)" />
                        </g>
                        <g id="ef9dagj" class="stem">
                           <path d="M10443 4168 L10443 4770" stroke-width="18" />
                        </g>
                        <g id="u1168iib" class="accid">
                           <use xlink:href="#E262-o1bwmkgl" transform="translate(10248, 4140) scale(0.72, 0.72)" />
                        </g>
                     </g>
                  </g>
               </g>
               <g id="ycjpssl" class="staff" data-n="4">
                  <path d="M7854 5940 L11357 5940" stroke-width="13" />
                  <path d="M7854 6120 L11357 6120" stroke-width="13" />
                  <path d="M7854 6300 L11357 6300" stroke-width="13" />
                  <path d="M7854 6480 L11357 6480" stroke-width="13" />
                  <path d="M7854 6660 L11357 6660" stroke-width="13" />
                  <g id="zryzgkw" class="layer">
                     <g id="a15yrwyk" class="beam">
                        <polygon points="8242,5850 9460,5670 9460,5760 8242,5940" />
                        <g id="biygiw3" class="note">
                           <g class="notehead">
                              <use xlink:href="#E0A4-o1bwmkgl" transform="translate(8034, 6480) scale(0.72, 0.72)" />
                           </g>
                           <g id="fhfpe6f" class="stem">
                              <path d="M8251 6452 L8251 5868" stroke-width="18" />
                           </g>
                        </g>
                        <g id="c1qa28df" class="note">
                           <g class="notehead">
                              <use xlink:href="#E0A4-o1bwmkgl" transform="translate(8434, 6390) scale(0.72, 0.72)" />
                           </g>
                           <g id="g1ceepj" class="stem">
                              <path d="M8651 6362 L8651 5808" stroke-width="18" />
                           </g>
                           <g id="db1jy4i" class="accid" />
                        </g>
                        <g id="ew2zalt" class="note">
                           <g class="notehead">
                              <use xlink:href="#E0A4-o1bwmkgl" transform="translate(8834, 6300) scale(0.72, 0.72)" />
                           </g>
                           <g id="h15150fc" class="stem">
                              <path d="M9051 6272 L9051 5748" stroke-width="18" />
                           </g>
                        </g>
                        <g id="f1v8pkgf" class="note">
                           <g class="notehead">
                              <use xlink:href="#E0A4-o1bwmkgl" transform="translate(9234, 6210) scale(0.72, 0.72)" />
                           </g>
                           <g id="i1x0ams3" class="stem">
                              <path d="M9451 6182 L9451 5688" stroke-width="18" />
                           </g>
                        </g>
                     </g>
                     <g id="gha777d" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(9634, 6120) scale(0.72, 0.72)" />
                        </g>
                        <g id="j3dvn65" class="stem">
                           <path d="M9643 6148 L9643 6750" stroke-width="18" />
                        </g>
                        <g id="hki98d" class="accid" />
                     </g>
                     <g id="ipimk59" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A4-o1bwmkgl" transform="translate(10434, 6750) scale(0.72, 0.72)" />
                        </g>
                        <g id="k1wayric" class="stem">
                           <path d="M10651 6722 L10651 6120" stroke-width="18" />
                        </g>
                        <g id="j14cx24m" class="accid" />
                     </g>
                  </g>
               </g>
               <g id="q85ks52" class="barLine">
                  <path d="M11344 540 L11344 1260" stroke-width="27" />
                  <path d="M11344 2340 L11344 3060" stroke-width="27" />
                  <path d="M11344 4140 L11344 4860" stroke-width="27" />
                  <path d="M11344 5940 L11344 6660" stroke-width="27" />
               </g>
            </g>
            <g id="bp6v6ht" class="measure">
               <g id="k1nunfuo" class="staff" data-n="1">
                  <path d="M11357 540 L12702 540" stroke-width="13" />
                  <path d="M11357 720 L12702 720" stroke-width="13" />
                  <path d="M11357 900 L12702 900" stroke-width="13" />
                  <path d="M11357 1080 L12702 1080" stroke-width="13" />
                  <path d="M11357 1260 L12702 1260" stroke-width="13" />
                  <g id="ln8sbxu" class="layer">
                     <g id="m1iezyge" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A3-o1bwmkgl" transform="translate(11537, 900) scale(0.72, 0.72)" />
                        </g>
                        <g id="m1nqff2m" class="dots">
                           <ellipse cx="11853" cy="810" rx="36" ry="36" />
                        </g>
                        <g id="l1c1k9zx" class="stem">
                           <path d="M11546 925 L11546 1500" stroke-width="18" />
                        </g>
                     </g>
                  </g>
               </g>
               <g id="w42ehwt" class="staff" data-n="2">
                  <path d="M11357 2340 L12702 2340" stroke-width="13" />
                  <path d="M11357 2520 L12702 2520" stroke-width="13" />
                  <path d="M11357 2700 L12702 2700" stroke-width="13" />
                  <path d="M11357 2880 L12702 2880" stroke-width="13" />
                  <path d="M11357 3060 L12702 3060" stroke-width="13" />
                  <g id="x1wnwbkq" class="layer">
                     <g id="y1mthm6w" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A3-o1bwmkgl" transform="translate(11537, 3150) scale(0.72, 0.72)" />
                        </g>
                        <g id="o5xuqsq" class="dots">
                           <ellipse cx="11853" cy="3150" rx="36" ry="36" />
                        </g>
                        <g id="nvbqiqr" class="stem">
                           <path d="M11754 3122 L11754 2520" stroke-width="18" />
                        </g>
                     </g>
                  </g>
               </g>
               <g id="e1auf24a" class="staff" data-n="3">
                  <path d="M11357 4140 L12702 4140" stroke-width="13" />
                  <path d="M11357 4320 L12702 4320" stroke-width="13" />
                  <path d="M11357 4500 L12702 4500" stroke-width="13" />
                  <path d="M11357 4680 L12702 4680" stroke-width="13" />
                  <path d="M11357 4860 L12702 4860" stroke-width="13" />
                  <g id="f1hkmttk" class="layer">
                     <g id="gkn35te" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A3-o1bwmkgl" transform="translate(11537, 4050) scale(0.72, 0.72)" />
                        </g>
                        <g id="q4kf53c" class="dots">
                           <ellipse cx="11853" cy="4050" rx="36" ry="36" />
                        </g>
                        <g id="p1j0zxwo" class="stem">
                           <path d="M11546 4075 L11546 4680" stroke-width="18" />
                        </g>
                     </g>
                  </g>
               </g>
               <g id="t1ioy3wx" class="staff" data-n="4">
                  <path d="M11357 5940 L12702 5940" stroke-width="13" />
                  <path d="M11357 6120 L12702 6120" stroke-width="13" />
                  <path d="M11357 6300 L12702 6300" stroke-width="13" />
                  <path d="M11357 6480 L12702 6480" stroke-width="13" />
                  <path d="M11357 6660 L12702 6660" stroke-width="13" />
                  <g id="u1mlvofe" class="layer">
                     <g id="v16t8n6l" class="note">
                        <g class="notehead">
                           <use xlink:href="#E0A3-o1bwmkgl" transform="translate(11537, 6480) scale(0.72, 0.72)" />
                        </g>
                        <g id="s143wi62" class="dots">
                           <ellipse cx="11853" cy="6390" rx="36" ry="36" />
                        </g>
                        <g id="re7md8z" class="stem">
                           <path d="M11754 6452 L11754 5850" stroke-width="18" />
                        </g>
                     </g>
                  </g>
               </g>
               <g id="nghcq7z" class="fermata">
                  <use xlink:href="#E4C0-o1bwmkgl" transform="translate(11434, 493) scale(0.72, 0.72)" />
               </g>
               <g id="z1mjk54y" class="fermata">
                  <use xlink:href="#E4C0-o1bwmkgl" transform="translate(11434, 2293) scale(0.72, 0.72)" />
               </g>
               <g id="hivmzsk" class="fermata">
                  <use xlink:href="#E4C0-o1bwmkgl" transform="translate(11434, 3904) scale(0.72, 0.72)" />
               </g>
               <g id="w23zw2y" class="fermata">
                  <use xlink:href="#E4C0-o1bwmkgl" transform="translate(11434, 5794) scale(0.72, 0.72)" />
               </g>
               <g id="j8xci1" class="barLine">
                  <path d="M12527 540 L12527 1260" stroke-width="27" />
                  <path d="M12657 540 L12657 1260" stroke-width="90" />
                  <use xlink:href="#E044-o1bwmkgl" transform="translate(12410, 810) scale(0.72, 0.72)" />
                  <use xlink:href="#E044-o1bwmkgl" transform="translate(12410, 990) scale(0.72, 0.72)" />
                  <path d="M12527 2340 L12527 3060" stroke-width="27" />
                  <path d="M12657 2340 L12657 3060" stroke-width="90" />
                  <use xlink:href="#E044-o1bwmkgl" transform="translate(12410, 2610) scale(0.72, 0.72)" />
                  <use xlink:href="#E044-o1bwmkgl" transform="translate(12410, 2790) scale(0.72, 0.72)" />
                  <path d="M12527 4140 L12527 4860" stroke-width="27" />
                  <path d="M12657 4140 L12657 4860" stroke-width="90" />
                  <use xlink:href="#E044-o1bwmkgl" transform="translate(12410, 4410) scale(0.72, 0.72)" />
                  <use xlink:href="#E044-o1bwmkgl" transform="translate(12410, 4590) scale(0.72, 0.72)" />
                  <path d="M12527 5940 L12527 6660" stroke-width="27" />
                  <path d="M12657 5940 L12657 6660" stroke-width="90" />
                  <use xlink:href="#E044-o1bwmkgl" transform="translate(12410, 6210) scale(0.72, 0.72)" />
                  <use xlink:href="#E044-o1bwmkgl" transform="translate(12410, 6390) scale(0.72, 0.72)" />
               </g>
            </g>
            <g id="g1g24v47" class="systemMilestoneEnd x201ntk" />
            <g id="hdfuesl" class="systemMilestoneEnd bwj0kmo" />
         </g>
         <g id="i1fqsxo" class="pageMilestoneEnd z1tqemu9" />
         <g id="j10vhozw" class="pageMilestoneEnd y1nt00f5" />
      </g>
   </svg>
</svg>
`;U(Z());const l=n=>document.getElementById(n),r=D,b=r.voci.length,Cn="./voci/befiehl/",m=new tn,Tn=D.impronta,X=n=>`voce:${r.id}:${r.voci[n].id}`,$=r.voci.map((n,t)=>X(t)),L=n=>r.voci[n].id;let o="listen",f=S(b),h=null,p=0,g=O(b,Math.random),d=null,z=!1,G=0,w=!1,y=null,C=0;const v=new an;l("vcHome").innerHTML=nn(V.key,"sigla frame-sigla");l("vcTitle").textContent=`Bach, «${r.titolo}»`;l("vcSheet").innerHTML=Sn;const I=[],J=[];r.voci.forEach((n,t)=>{const e=document.createElement("button");e.type="button",e.className="vc-name",e.textContent=n.id;const s=document.createElement("button");s.type="button",s.className="vc-solo";for(const a of[e,s])a.style.gridRow=String(t+1),a.dataset.i=String(t);e.addEventListener("click",()=>o==="try"?On(t):R(cn(f,t))),s.addEventListener("click",()=>void Hn(t)),I.push(e),J.push(s),l("vcLanes").append(e,s)});const $n=r.voci.map((n,t)=>[...l("vcSheet").querySelectorAll(`.staff[data-n="${t+1}"]`)]);function x(n){l("vcText").innerHTML=n}const M=()=>g.queue[0],W=()=>g.done[g.done.length-1],A=()=>wn(d===null?g:{...g,done:g.done.slice(0,-1)},r.frasi.length),q=()=>o==="try"&&M()===void 0&&d===null;function k(){for(const s of document.querySelectorAll(".vc-mode button"))s.setAttribute("aria-pressed",String(s.dataset.mode===o));const n=o==="try"&&d===null&&M()!==void 0,t=d!==null?W()?.voice:void 0;I.forEach((s,a)=>{const i=o==="listen"&&f[a];s.setAttribute("aria-pressed",String(i)),s.disabled=o==="try"&&!(n&&w),s.classList.toggle("is-answer",t===a),s.classList.toggle("is-wrong",d===a&&t!==a);for(const K of $n[a])K.style.opacity=o!=="listen"||f[a]?"1":"0.2";const c=J[a];c.hidden=o==="try"&&!z&&d===null,c.textContent=o==="try"?"▶":"Sola",c.setAttribute("aria-label",o==="try"?`Senti solo: ${L(a)}`:`Solo ${L(a)}`),c.classList.toggle("on",o==="listen"&&f[a]&&f.filter(Boolean).length===1)}),l("vcSteps").hidden=o==="listen"||q(),l("vcSteps").classList.toggle("is-playing",y!==null||!!p);for(const s of document.querySelectorAll(".vc-steps button"))s.classList.toggle("is-now",y===Number(s.dataset.step)),s.classList.toggle("is-next",!!p&&s.dataset.step==="1"),s.disabled=!w&&d===null;l("vcAll").hidden=o==="try",l("vcAid").hidden=!(n&&w)||z;const e=h||p;l("vcPlay").textContent=e?"■ Stop":o==="listen"?"▶ Ascolta":q()?"Ricomincia":d!==null?"Avanti →":w?"▶ Riascolta":"▶ Ascolta",E(h?N():C)}function j(){if(o==="listen")return x("Quattro voci cantano insieme. Tocca un nome per <em>spegnere</em> quella voce, «Sola» per sentirla da sola.");if(q()){const n=pn(g),t=e=>e.map(L).join(", ");return x([n.alone.length?`Da solo: <em>${t(n.alone)}</em>.`:"",n.withHelp.length?`Con l’aiuto: ${t(n.withHelp)}.`:"",n.open.length?`Da risentire: ${t(n.open)}.`:""].filter(Boolean).join(" "))}x("La stessa frase due volte. La seconda volta <em>manca una voce</em>. Quale? Seguila sul rigo.")}function E(n){C=n;const t=l("vcScore"),s=t.clientHeight*r.partitura.rapporto,a=t.clientWidth,i=gn(r,n)*s,c=Math.max(0,Math.min(s-a,i-a*.4));l("vcSheet").style.width=`${s}px`,l("vcSheet").style.transform=`translateX(${-c}px)`,t.querySelector(".vc-now").style.transform=`translateX(${i-c}px)`}new ResizeObserver(()=>E(C)).observe(l("vcScore"));l("vcScore").addEventListener("click",async n=>{if(o!=="listen")return;const t=l("vcSheet").getBoundingClientRect();await T(H(f),hn(r,(n.clientX-t.left)/t.width)),k()});async function Pn(){if(m.loaded&&$.every(e=>m.rhythmHas(e)))return!0;const n=sn(l("vcPlay"),"Preparo le voci");try{await m.init(),await m.rhythmLoad(Object.fromEntries(r.voci.map((e,s)=>[X(s),`${Cn}${e.file}?${Tn}`])),e=>n.set(e))}catch{}finally{n.done()}const t=m.loaded&&$.every(e=>m.rhythmHas(e));return t||x("Le voci non sono arrivate. Controlla la rete e riprova."),t}function u(){clearTimeout(p),p=0,m.rhythmSilence(),h=null,y=null}async function T(n,t=0,e=r.secondi,s){if(!await Pn())return!1;m.wake("tocco"),u();const a=m.voicesPlay($,n,t);return a?(h={...a,offset:t,until:e,then:s},requestAnimationFrame(F),!0):!1}const N=()=>h?h.offset+Math.max(0,m.now()-h.start):0;function F(){if(!h)return;const n=N();if(n>=h.until){const{then:t,offset:e}=h;return u(),E(e),t?.(),k()}E(n),requestAnimationFrame(F)}const Q=()=>fn(b),Bn=()=>Q().map((n,t)=>t===(d===null?M():W()?.voice)?0:n);async function P(n,t){const[e,s]=r.frasi[A()],a=await T(n===0?Q():Bn(),e,s,t);return a&&(y=n),k(),a}async function _(){await P(0,()=>{p=window.setTimeout(()=>{p=0,P(1).then(n=>{n&&(w||(G=performance.now()),w=!0,k())})},mn*1e3)})}function B(){d=null,w=!1,z=!1,v.reset(),M()!==void 0&&E(r.frasi[A()][0])}l("vcPlay").addEventListener("click",async()=>{h||p?u():o==="listen"?await T(H(f)):q()?(g=O(b,Math.random),B(),j()):d!==null?(B(),j(),M()!==void 0&&await _()):await _(),k()});for(const n of document.querySelectorAll(".vc-steps button"))n.addEventListener("click",()=>void P(Number(n.dataset.step)));l("vcAll").addEventListener("click",()=>R(S(b)));l("vcAid").addEventListener("click",()=>{z=!0,x("Tocca ▶: senti quella voce da sola. Poi riascolta «2» e cercala."),k()});function R(n){f=n,h&&H(f).forEach((t,e)=>h.set(e,t)),k()}async function Hn(n){if(o==="listen")return R(dn(f,n));if(d===null&&!v.request("linea isolata"))return;const[t,e]=r.frasi[A()];await T(r.voci.map((s,a)=>+(a===n)),t,e),k()}function On(n){const t=M();if(t===void 0||d!==null||!w)return;const e=A();u();const s=v.used;en.add({app:"polyphony",node:`voci:${r.id}`,test:"percepire",where:"vetrina",asked:L(t),given:L(n),correct:n===t,ms:performance.now()-G,key:null,register:null,timbre:"pianoforte",aids:v.kinds(),via:"scelta",stim:JSON.stringify({domanda:"voce che manca",frase:e+1,aiuti:v.counts()}),cents:null});const a=g.queue.length;g=kn(g,n,s),d=n;const i=g.queue.length===a,c=n===t?s?"Giusto, con l’aiuto.":"Giusto.":`Mancava: <em>${L(t)}</em>. Tocca ▶ per sentirlo.`;x(`${c}${i?" Più avanti te lo richiedo, senza aiuto.":""}`),k()}for(const n of document.querySelectorAll(".vc-mode button"))n.addEventListener("click",()=>{u(),o=n.dataset.mode,f=S(b),g=O(b,Math.random),C=0,B(),j(),k()});const Y=l("audioTap");m.onNeedTap=n=>Y.hidden=!n;Y.addEventListener("click",()=>{u(),m.rebuild().then(()=>k())});window.addEventListener("pagehide",u);if(!rn(r))throw new Error("brano non calibrato");j();k();window.vociDebug={state:()=>({mode:o,mix:f,playing:!!h,at:N(),voice:M(),heard:w,answered:d,step:y,phrase:A(),done:g.done}),skip:()=>(w=!0,u(),k())};
