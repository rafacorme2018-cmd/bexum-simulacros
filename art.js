/* Ilustraciones de cada simulacro. ART(id) devuelve un SVG (cadena) de 640x420. */
(function(g){
const K='#121418',W='#ffffff',Y='#ffd23f',R='#e03131',B='#1f4bb8';
const S=(c)=>`stroke="${c||K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
const star=(x,y,s,c)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-12 3.5-3.5 12 0 3.5 3.5 0 12-3.5 3.5-12 0-3.5-3.5z" fill="${c||Y}"/>`;
const T=(x,y,t,sz,c,w)=>`<text x="${x}" y="${y}" font-family="Outfit,Arial,sans-serif" font-weight="${w||800}" font-size="${sz}" fill="${c||K}" text-anchor="middle">${t}</text>`;

/* Cada motivo se dibuja en una caja de 300 x 300. a = color de acento de la escena. */
const M={
ped:a=>`
 <g ${S()}><path d="M150 205 Q85 170 18 200 V286 Q85 256 150 290Z" fill="${W}"/><path d="M150 205 Q215 170 282 200 V286 Q215 256 150 290Z" fill="${W}"/></g>
 <g stroke="#9aa7c7" stroke-width="5" stroke-linecap="round"><path d="M40 222 Q85 204 128 222M40 242 Q85 224 128 242M40 262 Q85 244 112 258M172 222 Q215 204 260 222M172 242 Q215 224 260 242M188 262 Q215 248 260 262"/></g>
 <g stroke="${Y}" stroke-width="7" stroke-linecap="round"><path d="M150 18v-0M150 8v18M78 46l13 12M222 46l-13 12M52 112h18M230 112h18"/></g>
 <circle cx="150" cy="108" r="58" fill="${Y}" ${S()}/>
 <path d="M134 128 q16-34 32 0" fill="none" stroke="${K}" stroke-width="4"/>
 <rect x="128" y="162" width="44" height="30" rx="6" fill="#c9ced8" ${S()}/><path d="M128 172h44M128 182h44" stroke="${K}" stroke-width="3"/>
 <circle cx="252" cy="170" r="20" fill="${R}" ${S()}/><path d="M252 150 q4-12 14-12" stroke="#2b8a3e" stroke-width="5" fill="none"/>`,
rec:a=>`
 <line x1="150" y1="6" x2="150" y2="64" stroke="${K}" stroke-width="5"/>
 <path d="M152 8h70v14h-70z" fill="${Y}"/><path d="M152 22h70v8h-70z" fill="${B}"/><path d="M152 30h70v8h-70z" fill="${R}"/><path d="M152 8h70v30h-70z" fill="none" ${S()}/>
 <path d="M24 132 L150 62 L276 132Z" fill="${a}" ${S()}/>
 <circle cx="150" cy="106" r="16" fill="${W}" ${S()}/><path d="M150 96v10l7 5" stroke="${K}" stroke-width="3" fill="none"/>
 <rect x="38" y="132" width="224" height="150" fill="${W}" ${S()}/>
 <g fill="#bfe0ff" ${S()}><rect x="58" y="152" width="36" height="34" rx="4"/><rect x="206" y="152" width="36" height="34" rx="4"/><rect x="58" y="210" width="36" height="34" rx="4"/><rect x="206" y="210" width="36" height="34" rx="4"/></g>
 <path d="M124 282v-64q26-24 52 0v64z" fill="${K}"/><circle cx="164" cy="252" r="3" fill="${Y}"/>
 <rect x="20" y="280" width="260" height="14" rx="4" fill="${K}"/>`,
coo:a=>`
 <rect x="54" y="34" width="176" height="244" rx="16" fill="#c8894f" ${S()}/>
 <rect x="72" y="56" width="140" height="206" rx="6" fill="${W}" ${S()}/>
 <rect x="104" y="22" width="76" height="34" rx="10" fill="#adb5bd" ${S()}/>
 <g ${S()} fill="none"><path d="M88 96l9 10 16-18M88 150l9 10 16-18M88 204l9 10 16-18"/></g>
 <g stroke="#9aa7c7" stroke-width="7" stroke-linecap="round"><path d="M126 98h66M126 152h56M126 206h62"/></g>
 <rect x="186" y="150" width="104" height="104" rx="12" fill="${W}" ${S()}/><rect x="186" y="150" width="104" height="30" rx="12" fill="${R}" ${S()}/>
 ${T(238,236,'15',44)}
 <circle cx="40" cy="214" r="20" fill="#f1c9a5" ${S()}/><path d="M12 290q0-46 28-46t28 46" fill="${Y}" ${S()}/>`,
mat:a=>`
 <path d="M20 280 L20 70 L230 280Z" fill="${Y}" ${S()}/><path d="M56 244 L56 158 L142 244Z" fill="${a}" ${S()}/>
 <g stroke="${K}" stroke-width="3"><path d="M20 100h14M20 130h20M20 160h14M20 190h20M20 220h14M20 250h20"/></g>
 <g ${S()}><line x1="214" y1="40" x2="176" y2="200" /><line x1="214" y1="40" x2="262" y2="196"/></g><circle cx="214" cy="40" r="12" fill="${R}" ${S()}/>
 <path d="M176 200 l-4 18 M262 196 l6 16" stroke="${K}" stroke-width="4"/>
 <text x="236" y="276" font-family="Georgia,'Times New Roman',serif" font-style="italic" font-weight="700" font-size="78" fill="${W}" stroke="${K}" stroke-width="3" text-anchor="middle">π</text>
 ${T(110,48,'x² + y² = r²',28,W)}`,
len:a=>`
 <g ${S()}><path d="M150 120 Q85 90 20 116 V270 Q85 244 150 274Z" fill="${W}"/><path d="M150 120 Q215 90 280 116 V270 Q215 244 150 274Z" fill="${W}"/></g>
 <g stroke="#b8a3c7" stroke-width="5" stroke-linecap="round"><path d="M40 146 Q85 128 130 146M40 170 Q85 152 130 170M40 194 Q85 176 130 194M40 218 Q85 200 120 214M170 146 Q215 128 260 146M170 170 Q215 152 260 170"/></g>
 <path d="M196 248 C230 160 268 120 296 70 C282 140 250 196 206 250Z" fill="${Y}" ${S()}/><path d="M200 250 l-8 22" ${S()}/>
 <path d="M30 18 h120 a16 16 0 0 1 16 16 v40 a16 16 0 0 1 -16 16 h-82 l-22 20 v-20 h-16 a16 16 0 0 1 -16 -16 v-40 a16 16 0 0 1 16 -16z" fill="${W}" ${S()}/>
 <text x="90" y="74" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="46" fill="${a}" text-anchor="middle">Aa</text>`,
soc:a=>`
 <circle cx="140" cy="160" r="112" fill="#74c0fc" ${S()}/>
 <path d="M70 90 q30-20 54 0 q10 24-14 38 q-8 26-30 20 q-26-20-10-58z M150 120 q40-14 66 10 q10 30-16 44 q-6 40-34 60 q-20-30-14-58 q-20-30-2-56z M60 200 q20 0 30 20 q-10 20-30 10z" fill="#51cf66" ${S()}/>
 <path d="M28 160h224M140 48v224" stroke="${K}" stroke-width="2.5" opacity=".35"/>
 <ellipse cx="140" cy="160" rx="56" ry="112" fill="none" stroke="${K}" stroke-width="2.5" opacity=".35"/>
 <path d="M236 30 a30 30 0 0 1 30 30 c0 26-30 56-30 56 s-30-30-30-56 a30 30 0 0 1 30-30z" fill="${R}" ${S()}/><circle cx="236" cy="60" r="10" fill="${W}" ${S()}/>
 <rect x="236" y="196" width="52" height="12" fill="${W}" ${S()}/><rect x="244" y="208" width="36" height="70" fill="${W}" ${S()}/><path d="M256 212v62M268 212v62" stroke="${K}" stroke-width="3"/><rect x="232" y="278" width="60" height="12" fill="${W}" ${S()}/>`,
nat:a=>`
 <path d="M104 30h60v70l64 150a24 24 0 0 1-22 34H62a24 24 0 0 1-22-34l64-150z" fill="${W}" ${S()}/>
 <path d="M70 196h128l30 54a24 24 0 0 1-22 34H62a24 24 0 0 1-22-34z" fill="#69db7c" ${S()}/>
 <g fill="${W}" ${S()}><circle cx="104" cy="236" r="10"/><circle cx="150" cy="254" r="7"/><circle cx="170" cy="222" r="5"/></g>
 <rect x="94" y="22" width="80" height="16" rx="6" fill="#adb5bd" ${S()}/>
 <g fill="none" stroke="${Y}" stroke-width="6"><ellipse cx="236" cy="78" rx="56" ry="20"/><ellipse cx="236" cy="78" rx="56" ry="20" transform="rotate(60 236 78)"/><ellipse cx="236" cy="78" rx="56" ry="20" transform="rotate(-60 236 78)"/></g><circle cx="236" cy="78" r="12" fill="${R}" ${S()}/>
 <path d="M262 290 C220 280 214 210 280 180 C300 240 290 272 262 290Z" fill="#40c057" ${S()}/><path d="M262 290 C262 250 272 220 280 190" stroke="${K}" stroke-width="3" fill="none"/>`,
ing:a=>`
 <path d="M14 30 h160 a18 18 0 0 1 18 18 v60 a18 18 0 0 1 -18 18 h-108 l-30 28 v-28 h-22 a18 18 0 0 1 -18 -18 v-60 a18 18 0 0 1 18 -18z" fill="${W}" ${S()}/>
 ${T(96,92,'Hello!',46,a)}
 <path d="M286 146 h-160 a18 18 0 0 0 -18 18 v60 a18 18 0 0 0 18 18 h108 l30 28 v-28 h22 a18 18 0 0 0 18 -18 v-60 a18 18 0 0 0 -18 -18z" fill="${Y}" ${S()}/>
 ${T(204,208,'¡Hola!',46)}
 <g ${S()} fill="${W}"><rect x="30" y="230" width="56" height="44" rx="8"/></g>${T(58,262,'A1→C1',13)}`,
fil:a=>`
 <rect x="40" y="246" width="200" height="22" rx="4" fill="${R}" ${S()}/><rect x="56" y="224" width="176" height="22" rx="4" fill="${B}" ${S()}/><rect x="46" y="268" width="210" height="22" rx="4" fill="${Y}" ${S()}/>
 <path d="M90 224 C60 150 90 70 140 66 C190 70 220 150 190 224Z" fill="#a47148" ${S()}/>
 <path d="M104 92 L94 58 L124 76Z M176 92 L186 58 L156 76Z" fill="#a47148" ${S()}/>
 <path d="M112 224 C100 180 116 150 140 150 C164 150 180 180 168 224Z" fill="#e6c39c" ${S()}/>
 <g ${S()}><circle cx="118" cy="112" r="24" fill="${W}"/><circle cx="162" cy="112" r="24" fill="${W}"/></g>
 <circle cx="122" cy="114" r="10" fill="${K}"/><circle cx="158" cy="114" r="10" fill="${K}"/><circle cx="125" cy="110" r="3" fill="${W}"/><circle cx="161" cy="110" r="3" fill="${W}"/>
 <path d="M132 132 L140 148 L148 132Z" fill="${Y}" ${S()}/>
 <circle cx="248" cy="70" r="44" fill="${W}" ${S()}/>${T(248,92,'?',62,a)}<circle cx="210" cy="124" r="9" fill="${W}" ${S()}/>`,
lec:a=>`
 <rect x="30" y="20" width="190" height="260" rx="10" fill="${W}" ${S()}/>
 <g stroke="#adb5bd" stroke-width="7" stroke-linecap="round"><path d="M56 60h138M56 86h120M56 112h138M56 190h138M56 216h100M56 242h126"/></g>
 <rect x="50" y="128" width="150" height="40" rx="6" fill="${Y}"/><path d="M60 148h124" stroke="${K}" stroke-width="7" stroke-linecap="round"/>
 <circle cx="196" cy="150" r="58" fill="#e7f5ff" fill-opacity=".55" ${S()} stroke-width="10"/>
 <path d="M238 192 L284 238" stroke="${K}" stroke-width="22" stroke-linecap="round"/><path d="M238 192 L284 238" stroke="${a}" stroke-width="12" stroke-linecap="round"/>`,
pre:a=>`
 <g ${S()}><rect x="30" y="196" width="88" height="88" rx="10" fill="${R}"/><rect x="118" y="196" width="88" height="88" rx="10" fill="${B}"/><rect x="74" y="108" width="88" height="88" rx="10" fill="${Y}"/></g>
 ${T(74,258,'A',58,W)}${T(162,258,'B',58,W)}${T(118,170,'C',58)}
 <circle cx="236" cy="64" r="34" fill="${Y}" ${S()}/><g stroke="${Y}" stroke-width="7" stroke-linecap="round"><path d="M236 10v-0M236 4v8M286 64h8M178 64h8M272 28l6-6M200 28l-6-6"/></g>
 <g transform="rotate(-30 250 220)"><rect x="200" y="206" width="96" height="26" rx="6" fill="#51cf66" ${S()}/><path d="M200 206 l-26 13 l26 13z" fill="#f1c9a5" ${S()}/></g>`,
pri:a=>`
 <path d="M70 110 q0-40 40-40 h80 q40 0 40 40 v160 q0 14-14 14 H84 q-14 0-14-14z" fill="${a}" ${S()}/>
 <path d="M110 70 q0-34 40-34 t40 34" fill="none" stroke="${K}" stroke-width="10"/>
 <rect x="96" y="170" width="108" height="72" rx="12" fill="${Y}" ${S()}/><path d="M96 196h108" stroke="${K}" stroke-width="4"/>
 ${T(150,138,'abc',40,W)}
 <g transform="rotate(35 240 160)"><rect x="226" y="40" width="28" height="200" fill="${Y}" ${S()}/><path d="M226 240 l14 34 l14-34z" fill="#f1c9a5" ${S()}/><path d="M236 264 l4 10 l4-10z" fill="${K}"/><rect x="226" y="28" width="28" height="16" fill="#ff8787" ${S()}/></g>
 ${T(40,290,'123',36,W)}`,
efi:a=>`
 <circle cx="110" cy="190" r="92" fill="${W}" ${S()}/>
 <path d="M110 150 l38 28 -14 44 h-48 l-14-44z" fill="${K}"/>
 <path d="M110 150v-52M148 178l46-14M134 222l26 44M86 222l-26 44M72 178l-46-14" stroke="${K}" stroke-width="4"/>
 <circle cx="236" cy="96" r="50" fill="${W}" ${S()}/><circle cx="236" cy="96" r="38" fill="none" stroke="${a}" stroke-width="6"/>
 <path d="M236 96V68M236 96l18 12" ${S()}/><rect x="224" y="34" width="24" height="12" rx="3" fill="${K}"/>
 <path d="M220 290 l24-80 l24 80z" fill="#ff922b" ${S()}/><path d="M228 262h32M236 236h16" stroke="${W}" stroke-width="7"/>`,
art:a=>`
 <path d="M150 40 C60 40 18 110 30 180 C42 250 110 282 150 262 C176 250 160 222 182 210 C208 196 262 214 274 170 C290 110 240 40 150 40Z" fill="#f8e1c0" ${S()}/>
 <g ${S()}><circle cx="94" cy="104" r="18" fill="${R}"/><circle cx="150" cy="82" r="18" fill="${Y}"/><circle cx="208" cy="104" r="18" fill="${B}"/><circle cx="76" cy="168" r="18" fill="#40c057"/><circle cx="104" cy="222" r="18" fill="${a}"/></g>
 <g transform="rotate(40 214 210)"><rect x="206" y="120" width="18" height="120" rx="8" fill="#8d5a3b" ${S()}/><path d="M206 120 q9-40 18 0z" fill="${K}"/></g>
 <g fill="${W}" ${S()}><path d="M250 20v54"/><ellipse cx="240" cy="76" rx="13" ry="10"/><path d="M250 20 q20 6 24 24"/></g>`,
tec:a=>`
 <rect x="40" y="52" width="220" height="150" rx="12" fill="#212529" ${S()}/><rect x="54" y="66" width="192" height="122" rx="4" fill="#0b7285"/>
 ${T(150,142,'&lt;/&gt;',48,'#63e6be')}
 <path d="M14 214h272l-22 34H36z" fill="#ced4da" ${S()}/>
 <g transform="translate(240 236)"><circle r="34" fill="${Y}" ${S()}/><circle r="12" fill="${W}" ${S()}/>
 <g fill="${Y}" ${S()}><rect x="-7" y="-48" width="14" height="16" rx="3"/><rect x="-7" y="32" width="14" height="16" rx="3"/><rect x="-48" y="-7" width="16" height="14" rx="3"/><rect x="32" y="-7" width="16" height="14" rx="3"/></g></g>
 <rect x="16" y="232" width="74" height="58" rx="14" fill="${W}" ${S()}/><circle cx="40" cy="258" r="7" fill="${a}"/><circle cx="66" cy="258" r="7" fill="${a}"/><path d="M42 276h22" ${S()}/><path d="M53 232v-14" ${S()}/><circle cx="53" cy="214" r="5" fill="${R}"/>`,
rel:a=>`
 <g stroke="${Y}" stroke-width="8" stroke-linecap="round" opacity=".9"><path d="M150 20v40M150 20M70 50l26 30M230 50l-26 30M40 130h40M220 130h40"/></g>
 <circle cx="150" cy="130" r="56" fill="${Y}" opacity=".9"/>
 <path d="M60 210 C90 150 150 150 176 180 C200 150 246 120 284 128 C262 160 236 196 200 214 C160 240 96 244 60 210Z" fill="${W}" ${S()}/>
 <path d="M176 180 C190 200 196 220 192 232" fill="none" stroke="${K}" stroke-width="3"/>
 <circle cx="96" cy="196" r="5" fill="${K}"/><path d="M62 206 l-20 6 l20 6" fill="#ff922b" ${S()}/>
 <path d="M44 224 C70 260 110 270 140 262" fill="none" stroke="#2b8a3e" stroke-width="5"/><g fill="#51cf66" ${S()}><ellipse cx="80" cy="256" rx="12" ry="6" transform="rotate(30 80 256)"/><ellipse cx="112" cy="268" rx="12" ry="6" transform="rotate(10 112 268)"/></g>`,
eti:a=>`
 <path d="M150 40v220" ${S()}/><rect x="96" y="260" width="108" height="24" rx="6" fill="${K}"/><circle cx="150" cy="40" r="12" fill="${Y}" ${S()}/>
 <path d="M40 84h220" ${S()} stroke-width="6"/>
 <path d="M40 84 L14 170 M40 84 L66 170 M260 84 L234 170 M260 84 L286 170" stroke="${K}" stroke-width="3"/>
 <path d="M6 170 h68 a34 22 0 0 1 -68 0z" fill="${Y}" ${S()}/><path d="M226 170 h68 a34 22 0 0 1 -68 0z" fill="${Y}" ${S()}/>
 <path d="M150 238 C96 200 96 150 128 146 C142 144 150 158 150 164 C150 158 158 144 172 146 C204 150 204 200 150 238Z" fill="${R}" ${S()}/>`,
ori:a=>`
 <rect x="138" y="60" width="24" height="230" fill="#8d5a3b" ${S()}/>
 <path d="M40 70h150l30 26-30 26H40z" fill="${Y}" ${S()}/>${T(116,105,'Mi proyecto',22)}
 <path d="M260 140H110l-30 26 30 26h150z" fill="${W}" ${S()}/>${T(176,175,'de vida',22,a)}
 <circle cx="62" cy="242" r="46" fill="${W}" ${S()}/><path d="M62 206 l12 36 -12 36 -12-36z" fill="${R}" ${S()}/><path d="M62 242 l12 0" stroke="${K}" stroke-width="3"/>${T(62,204,'N',14)}
 <rect x="196" y="248" width="80" height="42" rx="8" fill="#51cf66" ${S()}/>${T(236,276,'★',22,W)}`,
apo:a=>`
 <g ${S()}><path d="M30 40h100v34a18 18 0 1 0 0 34v32H96a18 18 0 1 1-34 0H30z" fill="${B}"/>
 <path d="M130 40h100v100h-32a18 18 0 1 0-34 0h-34v-32a18 18 0 1 1 0-34z" fill="${Y}"/>
 <path d="M30 140h32a18 18 0 1 0 34 0h34v34a18 18 0 1 1 0 34v32H30z" fill="#40c057"/>
 <path d="M130 140h34a18 18 0 1 1 34 0h32v100H130v-32a18 18 0 1 0 0-34z" fill="${R}"/></g>
 <path d="M248 286 C214 262 214 230 234 228 C243 227 248 236 248 240 C248 236 253 227 262 228 C282 230 282 262 248 286Z" fill="${W}" ${S()}/>`
};

const PAL={ped:'#1f4bb8',rec:'#b3122e',coo:'#0f7c8a',mat:'#e8590c',len:'#7a2e8e',soc:'#0b6e99',nat:'#2b8a3e',ing:'#d6336c',fil:'#3b3f8f',lec:'#d9480f',
pre:'#f25c54',pri:'#1c7ed6',efi:'#087f5b',art:'#c2255c',tec:'#243b6b',rel:'#4c7ed1',eti:'#8a5a2b',ori:'#0c8599',apo:'#e67700',abm:'#0b7285',abp:'#5f3dc4',abd:'#862e9c',abo:'#c2255c'};
const ACC={ped:'#ffd23f',rec:'#ffd23f',coo:'#ffd23f',mat:'#ffd23f',len:'#ffd23f',soc:'#ffd23f',nat:'#ffd23f',ing:'#1f4bb8',fil:'#ffd23f',lec:'#ffd23f',
pre:'#ffd23f',pri:'#ffd23f',efi:'#ffd23f',art:'#ffd23f',tec:'#63e6be',rel:'#ffd23f',eti:'#ffd23f',ori:'#ffd23f',apo:'#1f4bb8'};
const MAIN={ing:'#ffd23f'};

const RL={rlr:["0 -70 800 525",'#ffd23f',"\n<circle cx=\"640\" cy=\"78\" r=\"58\" fill=\"#fff\" opacity=\".55\"/><path d=\"M0 214V170q70-46 150-10t150 0 160-14 170 12 170-6v62z\" fill=\"#f2b705\"/>\n<rect x=\"160\" y=\"96\" width=\"480\" height=\"118\" fill=\"#fff\"/><path d=\"M148 96h504l-18-20H166z\" fill=\"#c81e3a\"/><rect x=\"182\" y=\"112\" width=\"26\" height=\"30\" fill=\"#1f4bb8\"/><rect x=\"182\" y=\"160\" width=\"26\" height=\"30\" fill=\"#1f4bb8\"/><rect x=\"226\" y=\"112\" width=\"26\" height=\"30\" fill=\"#1f4bb8\"/><rect x=\"226\" y=\"160\" width=\"26\" height=\"30\" fill=\"#1f4bb8\"/><rect x=\"270\" y=\"112\" width=\"26\" height=\"30\" fill=\"#1f4bb8\"/><rect x=\"270\" y=\"160\" width=\"26\" height=\"30\" fill=\"#1f4bb8\"/><rect x=\"504\" y=\"112\" width=\"26\" height=\"30\" fill=\"#1f4bb8\"/><rect x=\"504\" y=\"160\" width=\"26\" height=\"30\" fill=\"#1f4bb8\"/><rect x=\"548\" y=\"112\" width=\"26\" height=\"30\" fill=\"#1f4bb8\"/><rect x=\"548\" y=\"160\" width=\"26\" height=\"30\" fill=\"#1f4bb8\"/><rect x=\"592\" y=\"112\" width=\"26\" height=\"30\" fill=\"#1f4bb8\"/><rect x=\"592\" y=\"160\" width=\"26\" height=\"30\" fill=\"#1f4bb8\"/>\n<rect x=\"312\" y=\"96\" width=\"176\" height=\"118\" fill=\"#fff\"/><path d=\"M296 98L400 34l104 64z\" fill=\"#c81e3a\"/><circle cx=\"400\" cy=\"74\" r=\"13\" fill=\"#fff\"/><path d=\"M400 66v8l6 4\" stroke=\"#121418\" stroke-width=\"2.5\" fill=\"none\"/><rect x=\"330\" y=\"104\" width=\"14\" height=\"110\" fill=\"#dfe4ec\"/><rect x=\"358\" y=\"104\" width=\"14\" height=\"110\" fill=\"#dfe4ec\"/><rect x=\"428\" y=\"104\" width=\"14\" height=\"110\" fill=\"#dfe4ec\"/><rect x=\"456\" y=\"104\" width=\"14\" height=\"110\" fill=\"#dfe4ec\"/>\n<rect x=\"380\" y=\"140\" width=\"40\" height=\"74\" fill=\"#121418\"/><circle cx=\"412\" cy=\"180\" r=\"3\" fill=\"#ffd23f\"/>\n<path d=\"M400 36V4\" stroke=\"#121418\" stroke-width=\"4\"/><path d=\"M402 4h40l-9 9 9 9h-40z\" fill=\"#1f4bb8\"/>\n<rect y=\"214\" width=\"800\" height=\"498\" fill=\"#1f4bb8\"/><polyline fill=\"none\" stroke=\"#ffd23f\" stroke-width=\"16\" stroke-linejoin=\"round\" points=\"660,712 660,656 608,656 608,604 556,604 504,604 504,552 504,500 504,448 556,448 556,500 556,552 608,552 660,552 660,604 712,604 712,656 764,656 764,604 764,552 764,500 712,500 712,448 764,448 764,396 764,344 764,292 764,240 712,240 660,240 608,240 556,240 504,240 452,240 400,240 400,206\"/><path d=\"M10 266h52M62 318v52M62 422v52M10 526h52M10 578h52M10 630h52M114 266v52M62 318h52M62 370h52M62 422h52M114 422v52M114 474v52M114 526v52M62 578h52M114 578v52M166 214v52M114 318h52M114 370h52M166 370v52M166 422v52M166 474v52M166 526v52M114 630h52M218 266v52M166 318h52M218 370v52M166 474h52M166 578h52M166 630h52M218 266h52M270 318v52M218 370h52M270 370v52M270 422v52M270 474v52M218 526h52M270 526v52M218 578h52M270 578v52M270 266h52M322 266v52M322 318v52M322 370v52M270 474h52M322 526v52M270 630h52M322 630v52M374 214v52M374 266v52M322 370h52M322 474h52M322 526h52M322 578h52M374 630v52M426 266v52M374 318h52M374 370h52M374 422h52M374 474h52M426 474v52M374 578h52M374 630h52M426 266h52M478 318v52M426 370h52M478 370v52M426 422h52M478 422v52M478 474v52M478 526v52M426 578h52M478 578v52M478 266h52M478 318h52M530 318v52M478 422h52M530 474v52M530 526v52M478 630h52M530 630v52M530 266h52M582 266v52M582 370v52M530 422h52M582 422v52M582 474v52M530 578h52M582 630v52M582 266h52M634 266v52M634 318v52M582 370h52M582 474h52M582 578h52M634 578v52M634 266h52M686 266v52M634 370h52M634 422h52M686 422v52M686 474v52M634 526h52M686 526v52M634 630h52M686 630v52M686 266h52M738 318v52M686 370h52M738 370v52M686 422h52M738 526v52M686 578h52M738 578v52M738 474h52M10 214V682M790 214V682M10 214H374M426 214H790M10 682H114M166 682H374M426 682H634M686 682H790\" stroke=\"#fff\" stroke-width=\"6\" stroke-linecap=\"round\" fill=\"none\"/>"],rlc:["-20 -10 840 551",'#c81e3a',"\n<path d=\"M0 330H800V560H0z\" fill=\"#a5152e\"/>\n<path d=\"M300 34V8M500 34V8\" stroke=\"#121418\" stroke-width=\"10\" stroke-linecap=\"round\"/>\n<rect x=\"40\" y=\"26\" width=\"728\" height=\"500\" rx=\"26\" fill=\"#121418\"/><rect x=\"32\" y=\"18\" width=\"728\" height=\"500\" rx=\"26\" fill=\"#f3e7d3\"/><text x=\"225\" y=\"76\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"800\" fill=\"#121418\">Lunes</text><text x=\"375\" y=\"76\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"800\" fill=\"#121418\">Martes</text><text x=\"525\" y=\"76\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"800\" fill=\"#121418\">Miércoles</text><text x=\"675\" y=\"76\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"800\" fill=\"#121418\">Jueves</text><text x=\"98\" y=\"158\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"800\" fill=\"#121418\">1.ª</text><text x=\"98\" y=\"262\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"800\" fill=\"#121418\">2.ª</text><text x=\"98\" y=\"366\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"800\" fill=\"#121418\">3.ª</text><text x=\"98\" y=\"470\" text-anchor=\"middle\" font-size=\"27\" font-weight=\"800\" fill=\"#121418\">4.ª</text><rect x=\"155\" y=\"101\" width=\"140\" height=\"94\" rx=\"10\" fill=\"#fff\" /><g transform=\"translate(225 148) scale(1)\"><circle r=\"30\" fill=\"#1f4bb8\"/></g><rect x=\"305\" y=\"101\" width=\"140\" height=\"94\" rx=\"10\" fill=\"#fff\" /><g transform=\"translate(375 148) scale(1)\"><path d=\"M0-33L34 27H-34z\" fill=\"#c81e3a\"/></g><rect x=\"455\" y=\"101\" width=\"140\" height=\"94\" rx=\"10\" fill=\"#fff\" /><g transform=\"translate(525 148) scale(1)\"><rect x=\"-27\" y=\"-27\" width=\"54\" height=\"54\" fill=\"#121418\"/></g><rect x=\"605\" y=\"101\" width=\"140\" height=\"94\" rx=\"10\" fill=\"#fff\" /><g transform=\"translate(675 148) scale(1)\"><path d=\"M0-36L10-12 36-11 16 6 23 31 0 17-23 31-16 6-36-11-10-12z\" fill=\"#f2a900\"/></g><rect x=\"155\" y=\"205\" width=\"140\" height=\"94\" rx=\"10\" fill=\"#fff\" /><g transform=\"translate(225 252) scale(1)\"><rect x=\"-27\" y=\"-27\" width=\"54\" height=\"54\" fill=\"#121418\"/></g><rect x=\"305\" y=\"205\" width=\"140\" height=\"94\" rx=\"10\" fill=\"#fff\" /><g transform=\"translate(375 252) scale(1)\"><path d=\"M0-36L10-12 36-11 16 6 23 31 0 17-23 31-16 6-36-11-10-12z\" fill=\"#f2a900\"/></g><rect x=\"455\" y=\"205\" width=\"140\" height=\"94\" rx=\"10\" fill=\"#fff\" /><g transform=\"translate(525 252) scale(1)\"><circle r=\"30\" fill=\"#1f4bb8\"/></g><rect x=\"605\" y=\"205\" width=\"140\" height=\"94\" rx=\"10\" fill=\"#fff\" /><g transform=\"translate(675 252) scale(1)\"><path d=\"M0-33L34 27H-34z\" fill=\"#c81e3a\"/></g><rect x=\"155\" y=\"309\" width=\"140\" height=\"94\" rx=\"10\" fill=\"#fff\" /><g transform=\"translate(225 356) scale(1)\"><path d=\"M0-33L34 27H-34z\" fill=\"#c81e3a\"/></g><rect x=\"305\" y=\"309\" width=\"140\" height=\"94\" rx=\"10\" fill=\"#fff\" /><g transform=\"translate(375 356) scale(1)\"><circle r=\"30\" fill=\"#1f4bb8\"/></g><rect x=\"455\" y=\"309\" width=\"140\" height=\"94\" rx=\"10\" fill=\"#ffd23f\" stroke=\"#121418\" stroke-width=\"4\" stroke-dasharray=\"12 9\"/><text x=\"525\" y=\"376\" text-anchor=\"middle\" font-size=\"58\" font-weight=\"800\" fill=\"#121418\">?</text><rect x=\"605\" y=\"309\" width=\"140\" height=\"94\" rx=\"10\" fill=\"#fff\" /><g transform=\"translate(675 356) scale(1)\"><rect x=\"-27\" y=\"-27\" width=\"54\" height=\"54\" fill=\"#121418\"/></g><rect x=\"155\" y=\"413\" width=\"140\" height=\"94\" rx=\"10\" fill=\"#fff\" /><g transform=\"translate(225 460) scale(1)\"><path d=\"M0-36L10-12 36-11 16 6 23 31 0 17-23 31-16 6-36-11-10-12z\" fill=\"#f2a900\"/></g><rect x=\"305\" y=\"413\" width=\"140\" height=\"94\" rx=\"10\" fill=\"#fff\" /><g transform=\"translate(375 460) scale(1)\"><rect x=\"-27\" y=\"-27\" width=\"54\" height=\"54\" fill=\"#121418\"/></g><rect x=\"455\" y=\"413\" width=\"140\" height=\"94\" rx=\"10\" fill=\"#fff\" /><g transform=\"translate(525 460) scale(1)\"><path d=\"M0-33L34 27H-34z\" fill=\"#c81e3a\"/></g><rect x=\"605\" y=\"413\" width=\"140\" height=\"94\" rx=\"10\" fill=\"#fff\" /><g transform=\"translate(675 460) scale(1)\"><circle r=\"30\" fill=\"#1f4bb8\"/></g>"]};
function ART(id,o){o=o||{};if(RL[id]){const [v,c,g]=RL[id];return `<svg viewBox="${v}" role="img" aria-label="${o.alt||'Ilustración del simulacro'}" preserveAspectRatio="xMidYMid slice"><rect x="-40" y="-80" width="900" height="700" fill="${c}"/>${g}</svg>`}const c=PAL[id]||'#1f4bb8',acc=ACC[id]||Y,m=M[id]||M[{abm:'mat',abp:'pri',abd:'rec',abo:'ori'}[id]]||M.ped;
 const lbl=o.label?`<g><rect x="34" y="34" width="${Math.max(150,o.label.length*13+40)}" height="44" rx="22" fill="${W}" ${S()} stroke-width="3"/>${T(34+Math.max(150,o.label.length*13+40)/2,64,o.label,20,K,800)}</g>`:'';
 return `<svg viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${o.alt||'Ilustración del simulacro'}" preserveAspectRatio="xMidYMid slice">
 <rect width="640" height="420" fill="${c}"/>
 <circle cx="470" cy="200" r="190" fill="${W}" opacity=".13"/><circle cx="470" cy="200" r="130" fill="${W}" opacity=".10"/>
 <g fill="${W}" opacity=".35"><circle cx="60" cy="300" r="4"/><circle cx="110" cy="250" r="3"/><circle cx="250" cy="60" r="4"/><circle cx="600" cy="40" r="3"/><circle cx="300" cy="380" r="5"/></g>
 <path d="M0 352 Q160 318 320 344 T640 334 V420 H0Z" fill="${K}" opacity=".22"/>
 ${star(276,96,1.4,acc)}${star(604,330,1,W)}${star(58,118,.9,W)}
 <g transform="translate(64 140) rotate(-8)"><rect width="150" height="190" rx="12" fill="${W}" ${S()} stroke-width="4"/><rect width="150" height="40" rx="12" fill="${K}"/>${T(75,27,'CUADERNILLO',15,W)}
  <g font-family="Outfit,Arial,sans-serif" font-weight="800" font-size="15" text-anchor="middle"><circle cx="36" cy="74" r="14" fill="${W}" ${S()} stroke-width="3"/><text x="36" y="79">A</text><circle cx="75" cy="74" r="14" fill="${acc}" ${S()} stroke-width="3"/><text x="75" y="79">B</text><circle cx="114" cy="74" r="14" fill="${W}" ${S()} stroke-width="3"/><text x="114" y="79">C</text></g>
  <path d="M22 112h106M22 132h90M22 152h106M22 172h70" stroke="#ced4da" stroke-width="7" stroke-linecap="round"/></g>
 <g transform="translate(306 66) scale(.94)">${m(acc)}</g>
 ${lbl}
</svg>`}
g.ART=ART;g.ART_COLOR=PAL;
if(typeof module!=='undefined')module.exports={ART,PAL};
})(typeof window!=='undefined'?window:globalThis);
