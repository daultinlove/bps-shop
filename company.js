// Public sales preview. Use fictional examples only.
window.shop = {
 id:'bps-pilot05', name:'Bender Performance Solutions', initials:'BPS',
 logo:'bps.svg?v=pilot05', accent:'#DAA520', region:'Performance workshop',
 rate:100, diagnostic:100, dyno:0, rent:0, deposit:40,
 project:'Project Apex', request:'Project Drift',
 headline:'Performance for', emphasis:'the way you drive.',
 services:['Cam packages','Engine diagnostics','Dyno coordination']
}
document.documentElement.style.setProperty('--gold',window.shop.accent)
