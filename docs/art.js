export function sheep({color='#00c7fd', mini=false, id='sheep'}={}) {
  return `<svg class="sheep-art ${mini?'mini':''}" viewBox="0 0 160 112" fill="none" aria-hidden="true"><defs><linearGradient id="w-${id}" x1="40" y1="25" x2="90" y2="90" gradientUnits="userSpaceOnUse"><stop stop-color="#fff"/><stop offset="1" stop-color="#b5d7eb"/></linearGradient><linearGradient id="v-${id}" x1="100" y1="40" x2="140" y2="75" gradientUnits="userSpaceOnUse"><stop stop-color="#183544"/><stop offset="1" stop-color="#030f26"/></linearGradient></defs><ellipse cx="79" cy="103" rx="59" ry="5" fill="#000" opacity=".2"/><g class="leg leg-a"><path d="M48 74L43 93L48 102" stroke="#405b74" stroke-width="9"/><path d="M42 102H54" stroke="${color}" stroke-width="5"/></g><g class="leg leg-b"><path d="M87 78L96 92L92 102" stroke="#405b74" stroke-width="9"/><path d="M86 102H100" stroke="${color}" stroke-width="5"/></g><path d="M30 62L18 51L22 40" stroke="${color}" stroke-width="5"/><path d="M28 49L37 33L53 30L63 18L82 22L97 20L109 33L118 49L111 73L96 85L70 88L45 79L30 65Z" fill="url(#w-${id})" stroke="#e7f5ff" stroke-width="2"/><path d="M49 32L57 46L40 54M64 22L73 41L94 24M73 41L88 57L69 77M88 57L107 45M40 54L52 76" stroke="#83b2cd" stroke-width="1.5" opacity=".5"/><path d="M67 42L80 39L91 46L89 60L75 65L65 56Z" fill="${color}" opacity=".8"/><path d="M73 46L82 44L87 48L84 57L75 58L70 53Z" fill="#fff" opacity=".8"/><path d="M106 36L127 33L144 47L145 67L132 79L111 76L101 60Z" fill="url(#v-${id})" stroke="#88bdcf" stroke-width="2"/><path d="M112 49H137L139 58H112Z" fill="${color}"/><path d="M117 51H134" stroke="white" stroke-width="2" opacity=".8"/><path d="M107 37L102 22L114 26L119 35M128 34L135 24L140 39" fill="${color}"/><g class="leg leg-b"><path d="M61 80L59 94L64 105" stroke="#183544" stroke-width="9"/><path d="M57 105H71" stroke="${color}" stroke-width="5"/></g><g class="leg leg-a"><path d="M104 77L108 95L104 105" stroke="#183544" stroke-width="9"/><path d="M98 105H112" stroke="${color}" stroke-width="5"/></g><path d="M119 69H130" stroke="${color}" stroke-width="2"/></svg>`;
}
export const bolt = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M13 2L4 14H11L10 22L20 9H13L13 2Z" fill="currentColor"/></svg>';
export const expand = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M9 4H4V9M15 4H20V9M4 15V20H9M20 15V20H15"/></svg>';
export const eye = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
export function circuitScene(q,{reveal=false}={}) {
  let seed=q.seed;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  let s='<svg class="circuit-svg" viewBox="0 0 1000 650" role="img" aria-label="晶片電路中的機器羊觀察題"><defs><pattern id="grid" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0V25" fill="none" stroke="#23507c" stroke-width=".55"/></pattern></defs><rect width="1000" height="650" fill="#061b35"/><rect width="1000" height="650" fill="url(#grid)"/>';
  for(let i=0;i<64;i++){
    const x=Math.round(rnd()*960)+20,y=Math.round(rnd()*610)+20;
    const dx=(rnd()>.5?1:-1)*(40+rnd()*130),dy=(rnd()>.5?1:-1)*(25+rnd()*80);
    s+=`<path d="M${x} ${y}h${dx}v${dy}h${dx*.6}" fill="none" stroke="${i%4===0?'#00b6e5':'#20547b'}" stroke-width="${i%4===0?2:1.3}" opacity=".65"/><circle cx="${x}" cy="${y}" r="3.3" fill="${i%4===0?'#50c8ed':'#326a8e'}"/>`;
  }
  for(let i=0;i<16;i++){
    const x=35+rnd()*905,y=25+rnd()*565;
    s+=`<g transform="translate(${x},${y})"><rect width="${18+rnd()*20}" height="${14+rnd()*14}" rx="2" fill="#0d2b48" stroke="#39617b"/><path d="M-5 4h5M-5 11h5M7-5v5M14-5v5" stroke="#708f9e" stroke-width="2"/></g>`;
  }
  s+='<g class="center-chip"><rect x="393" y="234" width="214" height="182" fill="#123d66" stroke="#36b5e7" stroke-width="2"/><rect x="407" y="248" width="186" height="154" fill="#092b4d" stroke="#356a8d"/><path d="M424 265h24v24M576 385h-24v-24" stroke="#00c7fd" stroke-width="3"/><text x="500" y="323" text-anchor="middle" fill="#c1efff" font-family="system-ui, sans-serif" font-size="32">SHEEP CORE</text><text x="500" y="354" text-anchor="middle" fill="#67a4c9" font-size="14" letter-spacing="3">VISION CHALLENGE</text></g>';
  const cells=[];for(let row=0;row<4;row++)for(let col=0;col<5;col++){if((row===1||row===2)&&col===2)continue;cells.push([98+col*198,90+row*154]);}
  for(let i=cells.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[cells[i],cells[j]]=[cells[j],cells[i]];}
  cells.slice(0,q.count).forEach(([x,y],i)=>{
    x+=(rnd()-.5)*42;y+=(rnd()-.5)*26;
    s+=`<g class="target-sheep" transform="translate(${x-46},${y-35})">${sheep({mini:true,id:`q${q.seed}-${i}`,color:'#50c8ed'}).replace('viewBox="0 0 160 112"','x="0" y="0" width="92" height="65" viewBox="0 0 160 112"')}${reveal?`<circle cx="46" cy="32" r="48" stroke="#ffe500" stroke-width="3" fill="none"/><circle cx="8" cy="2" r="13" fill="#ffe500"/><text x="8" y="7" text-anchor="middle" fill="#030f26" font-size="15" font-weight="bold">${i+1}</text>`:''}</g>`;
  });return s+'</svg>';
}
