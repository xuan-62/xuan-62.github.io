const steps = (count: number) => Array.from({length: count}, (_, i) => i);

// Starlink: Main, SatSetting, SatelliteList and WorldMap.
function Tracker() {
  return <>
    <rect width="420" height="264" fill="#183451"/>
    <rect x="14" y="18" width="392" height="228" fill="white" rx="7"/>
    <text x="28" y="44" fontSize="17" fontWeight="bold" fill="#1f6099">StarLink Tracker</text>
    <path d="M14 57H406M147 57V246" stroke="#cfdeee"/>
    <text x="26" y="80" fontWeight="bold">From Location</text>
    {["Longitude", "Latitude", "Elevation"].map((label,i) =>
      <g key={label} transform={`translate(26 ${102+i*20})`}>
        <text>{label}</text><rect x="74" y="-12" width="34" height="16" rx="3" fill="#eef3f9"/>
        <text x="86">0</text>
      </g>)}
    <text x="26" y="169">Duration · 0–90</text>
    <path d="M29 185H130" stroke="#2582ce" strokeWidth="3"/>
    <circle cx="29" cy="185" r="5" fill="#2582ce"/><circle cx="130" cy="185" r="5" fill="#2582ce"/>
    <rect x="24" y="204" width="112" height="27" rx="4" fill="#1f6099"/>
    <text x="80" y="222" textAnchor="middle" fill="white">Track on the map</text>
    <g transform="translate(275 151)">
      <g stroke="#d1e0ec" fill="none">
        {steps(7).map(i => <ellipse key={i} rx={15+i*17} ry="73"/>)}
        <path d="M-116 0H116M-105-30H105M-105 30H105M-78-55H78M-78 55H78"/>
      </g>
      <path fill="#B3DDEF" stroke="#41758b" strokeLinejoin="round" d="M-97-30l19-16 34-5 12 13-21 20-7 17-18-13-5-18zM-60-2l30 7 5 12-25 39 2-29-12-10zM-35-55l24-5-13 18zM-13-14l25-2 17 19-18 34-11-7-3-19-19-6zM-9-22l16-21 56-8 33 18-24 13-10 22-13-13-10 19-17-26-17-6zM63 23l22-9 9 19-19 7-15-5z"/>
      <g fill="none" strokeWidth="2.4"><path stroke="#ea7624" d="M-112 18Q-52-69 13-10T113 15"/><path stroke="#304cde" d="M-99-27Q-28 68 47-3L92-42"/></g>
      <circle cx="47" cy="-3" r="5" fill="#304cde"/><circle cx="13" cy="-10" r="5" fill="#ea7624"/>
    </g>
  </>;
}

function Landscape() {
  return <>
    <rect width="100" height="60" fill="#aae2ff"/>
    <circle cx="73" cy="17" r="10" fill="#ffdb79"/>
    <path d="M0 44L29 9 67 46 83 27 100 42V60H0Z" fill="#5677b9"/>
    <path d="M0 50L32 33 61 47 100 21V60H0Z" fill="#164963"/>
  </>;
}

// SocialNetwork: Home tabs and AroundMarker media popup.
function Around() {
  return <>
    <rect width="420" height="264" fill="#b6dece"/>
    <rect x="20" y="17" width="380" height="230" rx="6" fill="#282c34"/>
    <text x="36" y="43" fontSize="18" fontWeight="bold" fill="#61dafb">Around</text>
    <rect x="20" y="56" width="380" height="33" fill="white"/>
    <text x="37" y="77">Image Posts<tspan x="131">Video Posts</tspan></text>
    <text x="234" y="77" textAnchor="middle" fill="#1160ca">Map</text>
    <path d="M218 87h32" stroke="#1160ca" strokeWidth="3"/>
    <svg x="20" y="89" width="380" height="158">
      <rect width="380" height="158" fill="#eeeadd"/>
      <path d="M0 0h94L35 75 0 58M230 94l30-46 69 38-55 53Z" fill="#b3dcb8"/>
      <path d="M349-14Q330 77 166 173" stroke="#88ccef" strokeWidth="34" fill="none"/>
      <path d="M-20 87L160-10M-15 154L235-12M40 167L287 0M0 19L197 170M60-12L333 169M197-13L389 100M360-10L231 177M104-8L26 171" stroke="white" strokeWidth="7"/>
      {[[63,68],[104,132],[190,125],[294,55],[330,128]].map(([x,y],i) =>
        <g key={x} transform={`translate(${x} ${y})`}>
          <path d="M0 0Q-12-14-12-21a12 12 0 0 1 24 0Q12-14 0 0" fill={i%2 ? "#2876e0" : "#e94e40"}/>
          <circle cy="-21" r="4" fill="white"/>
        </g>)}
      <rect x="134" y="14" width="112" height="72" rx="5" fill="white" stroke="#bbb"/>
      <g transform="translate(140 20)"><Landscape/></g>
      <path d="M181 85l9 10 9-10" fill="white"/>
    </svg>
  </>;
}

// TinNews: swipe_news_card.xml, fragment_home.xml and bottom_nav_menu.xml.
function News() {
  return <>
    <rect width="420" height="264" fill="#ded7ff"/>
    {[-1,1].map(direction => <g key={direction} transform={`translate(210 154) rotate(${direction*12}) translate(${direction*68-67} -78)`}>
      <rect width="134" height="155" rx="8" fill="white"/>
      <path d="M12 20H121M12 35H90" stroke="#bcb8d3" strokeWidth="7"/>
      <g transform="translate(10 59) scale(1.14)"><Landscape/></g>
    </g>)}
    <rect x="130" y="8" width="160" height="248" rx="17" fill="white" stroke="#252121" strokeWidth="5"/>
    <path d="M145 13H275Q285 13 285 26V43H135V26Q135 13 145 13" fill="#6200ee"/>
    <text x="147" y="33" fill="white" fontWeight="bold" fontSize="15">Home</text>
    <text x="146" y="65" fontWeight="bold" fontSize="15">A day in the hills</text>
    <path d="M146 73H274" stroke="#6200ee"/>
    <path d="M146 83H268M146 91H239" stroke="#b9bfbf" strokeWidth="4"/>
    <g transform="translate(146 100) scale(1.28)"><Landscape/></g>
    {[-1,1].map(d => <g key={d} transform={`translate(${210+d*32} 200) scale(${d})`}>
      <circle r="17" fill={d===1 ? "#328553" : "#d44b5c"}/>
      <path fill="white" d="M-10-1h3v10h-3zM-5-1l5-10q5-1 2 8h7q3 0-1 12H-5z"/>
    </g>)}
    <text x="210" y="240" textAnchor="middle" fontSize="11"><tspan fill="#6200ee">Home</tspan>　Search　Save</text>
  </>;
}

// WasherDryerBackend: ChangeMachineStatus schedules Reminder and AutoChangeStatus.
function Laundry() {
  return <>
    <rect width="420" height="264" fill="#202548"/>
    <text x="24" y="34" fill="#babfff" fontFamily="monospace" fontSize="16">POST /changeMachineStatus</text>
    <rect x="24" y="50" width="372" height="42" rx="6" fill="#333966"/>
    <text x="42" y="76" fill="white" fontSize="15">reserve　　 →　　 15 min　　 →　　 available</text>
    <text x="24" y="122" fill="#babfff" fontWeight="bold">QUARTZ　 /　 START</text>
    {["Washer","Dryer"].map((name,i) => {
      const end = 270+i*100;
      return <g key={name} transform={`translate(0 ${156+i*50})`} fill="white" fontSize="15">
        <text x="24" y="5">{name}</text>
        <path d={`M100 0H${end}`} stroke="#979fff" strokeWidth="6" strokeLinecap="round"/>
        <circle cx={end-25} r="7" fill="#ffc061"/><circle cx={end} r="7" fill="#65e4cb"/>
        <text x={end-32} y="-11" textAnchor="end" fill="#ffc061">{35+i*20}m</text>
        <text x={end} y="23" textAnchor="middle">{40+i*20}m</text>
      </g>;
    })}
    <text x="24" y="247" fill="#ffc061">● Email reminder　 <tspan fill="#65e4cb">● Done</tspan></text>
  </>;
}

// Based on the owner's workflow description. No repository paths assumed.
function Pipeline() {
  return <>
    <rect width="420" height="264" fill="#372642"/>
    {["Writers", "Artists", "Developers"].map((role, i) =>
      <text key={role} x={70 + i * 140} y="29" textAnchor="middle" fill="white" fontSize="16">{role}</text>
    )}
    <path d="M70 38V49H350V38M210 38V60" stroke="#ffc271" strokeWidth="2" fill="none"/>
    {["Asset synchronization", "Manifest + hash checks", "Ren’Py build", "Steam deployment"].map((label, i) => {
      const last = i === 3;
      return <g key={label} transform={`translate(210 ${77 + i * 51})`}>
        <rect x="-125" y="-17" width="250" height="34" rx="7" stroke="#ffc271" fill={last ? "#ffc271" : "#503458"}/>
        <text textAnchor="middle" y="6" fontSize="17" fill={last ? "#372642" : "white"}>{label}</text>
        {!last && <path d="M0 17V31M-5 26L0 31 5 26" stroke="#ffc271" strokeWidth="2" fill="none"/>}
      </g>;
    })}
  </>;
}

function Perfume() {
  return <>
    <rect width="420" height="264" fill="#f5e7de"/>
    <g fill="none" stroke="#96516b" strokeWidth="2">
      <path d="M100 104V135H320V104M210 135V164"/>
      <path d="M204 157l6 7 6-7"/>
    </g>
    {["User", "Fragrance"].map((label, i) =>
      <g key={label} transform={`translate(${100 + i * 220} 66)`}>
        <rect x="-68" y="-43" width="136" height="86" rx="12" fill="#fffaf6"/>
        <text textAnchor="middle" y="29" fontSize="16" fill="#582841">{label}</text>
      </g>)}
    <g fill="#96516b">
      <circle cx="100" cy="48" r="10"/>
      <path d="M80 76a20 15 0 0 1 40 0Z"/>
      <rect x="312" y="36" width="16" height="9" rx="2"/>
      <rect x="302" y="48" width="36" height="29" rx="7"/>
    </g>
    <rect x="310" y="56" width="20" height="13" fill="#f7d0a0"/>
    <rect x="92" y="168" width="236" height="72" rx="12" fill="#582841"/>
    <text x="210" y="196" textAnchor="middle" fontSize="18" fill="white">Review</text>
    <text x="210" y="220" textAnchor="middle" fontSize="15" fill="#f7d0a0">Rating + comment</text>
  </>;
}

const covers = {
  "Academic team project": [Perfume, "A review connects a user to a fragrance through a rating and a written comment."],
  Tooling: [Pipeline, "Writers, artists and developers sync assets. Automated checks verify manifests and file hashes before building the Ren’Py game and deploying it to Steam."],
  Visualization: [Tracker, "StarLink Tracker controls and world map with illustrative satellite paths"],
  "Full stack": [Around, "Around map with example image and video pins and an illustrated photo preview"],
  Android: [News, "TinNews home screen with a sample article, thumbs down and up, search and saved news"],
  Backend: [Laundry, "Unused reservations expire after 15 minutes. Washer and dryer cycles last 40 and 60 minutes, with email reminders 5 minutes before completion."],
} as const;

export function Cover({type}: {type: keyof typeof covers}) {
  const [Drawing, description] = covers[type];
  return <svg className="cover" viewBox="0 0 420 264" fontFamily="Arial, sans-serif" fontSize="12" fill="#191c23" role="img" aria-label={description}>
    <title>{description}</title>
    <Drawing/>
  </svg>;
}
