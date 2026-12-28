// The mark is drawn at display size. Shared by the cover, menu and colophon.
const monogram = id => `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="signature" viewBox="0 0 1216 233" fill="currentColor">
<defs><path id="${id}-n" d="M0 4H52L179 160V49C179 14 175 10 148 8V4H212V8C189 10 187 15 187 49V216H182L31 31V167C31 199 36 204 62 206V210H0V206C21 205 23 196 23 167V31C23 15 15 9 0 8Z"/></defs>
<path d="M0 4H87V8C64 8 61 12 68 31L121 166L152 82L131 30C124 12 120 9 105 8V4H188V8C163 8 160 12 167 30L219 166L262 42C271 16 269 9 242 8V4H304V8C286 10 281 15 270 44L209 215H203L156 93L110 215H104L31 31Q23 9 0 8Z"/>
<path d="M313 4H405V8C378 9 376 12 376 31V182C376 202 379 205 405 206V210H313V206C339 205 342 202 342 182V31C342 12 340 9 313 8Z"/>
<use href="#${id}-n" x="416"/><use href="#${id}-n" x="626"/>
<path d="M845 4H1003L1006 59H1001C990 16 982 11 944 11H908V100H936C964 100 967 92 973 65H977V144H973C968 115 963 107 936 107H908V186C908 201 912 203 939 203H949C985 203 998 186 1009 150H1014L1007 210H845V206C872 205 874 202 874 181V32C874 11 872 9 845 8Z"/>
<path fill-rule="evenodd" d="M1026 4H1115C1162 4 1190 22 1190 56C1190 87 1167 102 1138 107C1170 111 1175 131 1185 164C1196 199 1200 212 1216 218V222C1175 221 1162 205 1151 163C1141 125 1136 111 1108 111H1089V181C1089 202 1092 205 1118 206V210H1026V206C1051 205 1055 202 1055 181V33C1055 12 1051 9 1026 8ZM1089 11V104H1109C1142 104 1154 90 1154 56C1154 24 1139 11 1109 11Z"/></svg>`
// Hand-traced silhouettes in the coordinate space of the club's photograph.
// Both layers reuse the same local resource, including at the narrow breakpoint.
const silhouettes=[
'M0 599 C56 604 92 635 122 628 C146 618 169 563 209 538 C236 521 258 520 283 501 C311 480 321 451 358 422 Q391 394 423 368 Q425 340 445 352 Q482 335 535 311 L545 306 Q550 291 564 300 L577 296 Q582 275 600 285 L610 285 Q625 273 636 294 L646 295 C646 254 656 225 687 218 Q703 213 698 235 Q704 260 705 280 Q719 276 736 292 L754 306 C769 279 793 240 817 242 Q831 240 824 255 C822 294 826 297 791 337 L788 343 Q812 388 828 410 C868 431 852 450 845 479 C839 509 857 543 867 571 C886 603 900 644 923 677 Q928 682 922 702 Q926 744 899 772 Q894 793 854 793 C802 802 795 779 789 741 L780 718 C740 688 708 648 678 645 C641 642 617 614 601 580 C596 569 589 568 580 577 C548 611 529 628 517 675 C510 702 487 752 488 775 C489 797 513 846 515 914 C516 957 492 1018 481 1072 H0Z',
'M1920 519 Q1855 515 1782 552 Q1736 507 1705 492 L1661 472 Q1665 452 1650 453 L1637 434 Q1646 420 1621 419 L1611 404 Q1621 388 1596 390 L1582 385 Q1579 371 1557 373 Q1556 354 1536 355 Q1526 340 1505 343 Q1496 323 1476 329 L1452 323 Q1448 311 1431 314 Q1414 298 1395 306 Q1384 296 1364 303 Q1347 298 1325 307 L1308 308 Q1300 301 1267 314 L1225 314 Q1202 298 1186 280 Q1173 264 1152 254 Q1162 277 1163 295 L1182 330 Q1171 322 1155 329 Q1147 302 1114 292 L1094 269 Q1085 261 1086 276 Q1086 303 1103 320 Q1118 359 1152 367 Q1134 406 1116 452 Q1098 469 1109 483 L1103 539 Q1064 656 1041 720 L1036 728 L1041 734 Q1041 764 1064 784 Q1078 823 1114 816 C1143 823 1178 791 1174 750 C1195 719 1225 695 1240 689 C1262 678 1275 648 1295 640 Q1344 614 1361 566 C1399 608 1445 660 1445 708 Q1403 822 1418 902 Q1443 1017 1437 1072 H1920Z'
]
function portraits(){
 return silhouettes.map((d,i)=>`<div class="portrait p${i}" aria-hidden="true"><div class="move"><svg viewBox="${i?960:0} 200 960 872" xmlns="http://www.w3.org/2000/svg">
  <defs><clipPath id="profile-${i}"><path d="${d}"/></clipPath></defs>
  <image href="/media/hero-horses.webp" width="1920" height="1072" clip-path="url(#profile-${i})"/>
 </svg></div></div>`).join('')
}

// A type specimen cut from the same photograph and profiles as the cover.
// The mane and muzzle can cross the rim; the shoulders stay inside the oval.
function runawayNumber(){
 return `<svg class="lost-number" viewBox="0 0 960 454" fill="currentColor" aria-hidden="true" focusable="false">
  <defs>
   <path id="lost-four" fill-rule="evenodd" d="M208 0H224V237H249Q270 237 276 209H283L276 258H224V308Q224 340 271 341V348H117V341Q168 340 168 308V258H0V245ZM168 237V68L25 237Z"/>
   <radialGradient id="lost-halo" cx=".35" cy=".35" r=".82">
    <stop stop-color="#48735a"/><stop offset="1" stop-color="#062f24"/>
   </radialGradient>
   <path id="lost-heart" d="M0 5C-13 -13 -30 5 0 24C30 5 13 -13 0 5Z"/>
   <clipPath id="bay-frame"><ellipse cx="480" cy="252" rx="145" ry="166"/><path d="M220 0H480V265L432 394H220Z"/></clipPath>
   <clipPath id="dark-frame"><ellipse cx="480" cy="252" rx="145" ry="166"/><path d="M740 0H480V265L528 394H740Z"/></clipPath>
   ${silhouettes.map((d,i)=>`<clipPath id="lost-profile-${i}"><path d="${d}"/></clipPath>`).join('')}
  </defs>
  <use href="#lost-four" x="9" y="78"/><use href="#lost-four" x="668" y="78"/>
  <ellipse cx="480" cy="252" rx="154" ry="175" fill="url(#lost-halo)"/>
  <ellipse cx="480" cy="252" rx="148" ry="169" fill="none" stroke="#e7c696" stroke-width="1.5"/>
  ${[1,0].map((id,n)=>`<g class="lost-horse${n?'':' is-here'}" clip-path="url(#${n?'dark':'bay'}-frame)">
   <g class="lost-nod"><g transform="translate(${n?'160 -60':'-240 -70'}) scale(.53)">
    <image href="/media/hero-horses.webp" width="1920" height="1072" clip-path="url(#lost-profile-${id})"/>
   </g></g><circle class="muzzle" cx="${n?627:337}" cy="350" r="2" fill="none"/>
  </g>`).join('')}
  <g class="lost-love" fill="#b55b40">
   <use href="#lost-heart" transform="translate(0 0) rotate(-12) scale(1.16)"/>
   <use href="#lost-heart" transform="translate(28 19) rotate(14) scale(.7)"/>
   <use href="#lost-heart" transform="translate(33 -11) rotate(22) scale(.44)"/>
  </g>
 </svg>`
}
function carrot(){
 return `<svg class="carrot" width="29" height="29" viewBox="0 0 40 40" fill="none" aria-hidden="true">
  <g transform="rotate(42 20 20)">
   <path d="M19 15C12 14 8 8 11 5Q15 4 18 11C15 4 18 0 20 0C24 0 24 6 22 11Q26 4 29 6C32 9 28 14 21 15Z" fill="#34784c"/>
   <path d="M13 18Q12 12 20 12Q28 12 27 18C26 25 22 39 20 39C18 39 14 26 13 18Z" fill="#da672a"/>
   <path d="M14 18Q14 13 20 13C16 20 21 34 20 38C18 35 15 24 14 18Z" fill="#f3a451"/>
   <path d="M14 19h4m4 5h3m-8 5h3" stroke="#994321" stroke-width="1.4" stroke-linecap="round"/>
  </g>
 </svg>`
}
