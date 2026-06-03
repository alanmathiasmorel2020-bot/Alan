const services = [
  {id:'oil',name:'Cambio de aceite',price:40},
  {id:'brakes',name:'Revisión/frenos',price:60},
  {id:'tire',name:'Cambio/neumáticos',price:80},
  {id:'diag',name:'Diagnóstico electrónico',price:50},
  {id:'battery',name:'Batería',price:90},
  {id:'trans',name:'Transmisión',price:200},
  {id:'suspension',name:'Revisión suspensión',price:75},
  {id:'cooling',name:'Sistema de refrigeración',price:85},
  {id:'exhaust',name:'Sistema de escape',price:120},
  {id:'alignment',name:'Alineación y balanceo',price:65},
  {id:'clutch',name:'Cambio de embrague',price:180},
  {id:'radiator',name:'Radiador',price:150},
  {id:'alternator',name:'Alternador',price:110},
  {id:'starter',name:'Motor de arranque',price:95},
  {id:'spark',name:'Bujías de encendido',price:35},
  {id:'detailing',name:'Detallado y lavado',price:55}
];

const serviceImages = {
  oil: 'https://source.unsplash.com/400x300/?oil-change,mechanic',
  brakes: 'https://source.unsplash.com/400x300/?brake-service,car',
  tire: 'https://source.unsplash.com/400x300/?tire,wheel,mechanic',
  diag: 'https://source.unsplash.com/400x300/?diagnostic,car,computer',
  battery: 'https://source.unsplash.com/400x300/?battery,car',
  trans: 'https://source.unsplash.com/400x300/?transmission,gears,mechanic',
  suspension: 'https://source.unsplash.com/400x300/?suspension,car-repair',
  cooling: 'https://source.unsplash.com/400x300/?radiator,cooling-system',
  exhaust: 'https://source.unsplash.com/400x300/?exhaust,muffler,pipes',
  alignment: 'https://source.unsplash.com/400x300/?wheel-alignment,tire,machine',
  clutch: 'https://source.unsplash.com/400x300/?clutch,transmission,parts',
  radiator: 'https://source.unsplash.com/400x300/?radiator,cooling-system,engine',
  alternator: 'https://source.unsplash.com/400x300/?alternator,engine-parts,motor',
  starter: 'https://source.unsplash.com/400x300/?starter-motor,engine,parts',
  spark: 'https://source.unsplash.com/400x300/?spark-plugs,engine-parts,ignition',
  detailing: 'https://source.unsplash.com/400x300/?car-wash,detailing,cleaning'
};

const offers = [
  {title:'Cambio de aceite + Filtro',desc:'Combo especial',discount:15,originalPrice:55},
  {title:'Revisión completa',desc:'Diagnóstico + suspensión + frenos',discount:40,originalPrice:185},
  {title:'Paquete de mantenimiento',desc:'Bujías + batería + aceite',discount:50,originalPrice:165},
  {title:'Alineado y balanceo combo',desc:'2 en 1 - 20% OFF',discount:26,originalPrice:130}
];

const whyUs = [
  {icon:'⚡',title:'Experiencia',text:'20 años trabajando en el rubro'},
  {icon:'🔧',title:'Profesionales certificados',text:'Técnicos capacitados y actualizados'},
  {icon:'⏱️',title:'Rápidos y eficientes',text:'Resolvemos en el menor tiempo posible'},
  {icon:'💰',title:'Presupuestos justos',text:'Mejor relación precio-calidad'},
  {icon:'🛡️',title:'Garantía de trabajo',text:'Cobertura total en reparaciones'},
  {icon:'📱',title:'Soporte 24/7',text:'Atiende emergencias todo el día'}
];

const reviews = [
  {name:'Carlos M.',stars:5,text:'Excelente servicio, el mejor taller de la zona'},
  {name:'Sofía R.',stars:5,text:'Muy profesional, volvería sin dudarlo'},
  {name:'Juan P.',stars:4,text:'Buen trabajo, precios competitivos'},
  {name:'Mariana L.',stars:5,text:'Trabajaron al detalle, quedé muy satisfecha'}
];

const tools = [
  'Elevador / Gato hidráulico','Llaves y vasos','Compresor de aire','Máquina de diagnosis','Equilibradora de ruedas','Pulidora y lijadora']

const staff = [
  'Jefe técnico: Juan Pérez','Mecánico senior: Marta López','Técnico eléctrico: Diego Ruiz','Administrador: Ana Gómez'
];

function qs(sel){return document.querySelector(sel)}

// Crear placeholders SVG para imágenes que no cargan
const serviceIcons = {
  oil: '🛢️',
  brakes: '🛑',
  tire: '⚙️',
  diag: '🔧',
  battery: '🔋',
  trans: '⚡',
  suspension: '🚗',
  cooling: '❄️',
  exhaust: '💨',
  alignment: '📐',
  clutch: '🔩',
  radiator: '🌡️',
  alternator: '⚡',
  starter: '🔌',
  spark: '✨',
  detailing: '✨'
};

function createRealisticPlaceholder(serviceId, size=400) {
  // Definir SVGs específicos para cada servicio
  const svgs = {
    oil: `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 400 300'><defs><linearGradient id='g' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' style='stop-color:%238B4513'/><stop offset='100%' style='stop-color:%23654321'/></linearGradient></defs><rect fill='url(%23g)' width='400' height='300'/><circle cx='200' cy='120' r='50' fill='%23FFD700' opacity='0.8'/><polygon points='200,90 220,160 180,160' fill='%23DAA520'/><rect x='170' y='180' width='60' height='80' fill='%23999' rx='5'/><text x='200' y='250' font-size='24' text-anchor='middle' fill='white' font-weight='bold'>ACEITE</text></svg>`,
    
    brakes: `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 400 300'><defs><linearGradient id='g' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' style='stop-color:%232F4F4F'/><stop offset='100%' style='stop-color:%23000'/></linearGradient></defs><rect fill='url(%23g)' width='400' height='300'/><circle cx='200' cy='150' r='80' fill='%23333' stroke='%23888' stroke-width='4'/><circle cx='200' cy='150' r='60' fill='%23666'/><circle cx='200' cy='150' r='40' fill='%23FF4444'/><rect x='80' y='130' width='40' height='40' fill='%23888' rx='5'/><rect x='280' y='130' width='40' height='40' fill='%23888' rx='5'/><text x='200' y='270' font-size='24' text-anchor='middle' fill='white' font-weight='bold'>FRENOS</text></svg>`,
    
    tire: `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 400 300'><defs><linearGradient id='g' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' style='stop-color:%231C1C1C'/><stop offset='100%' style='stop-color:%23333'/></linearGradient></defs><rect fill='url(%23g)' width='400' height='300'/><circle cx='200' cy='120' r='70' fill='%23111' stroke='%23666' stroke-width='3'/><circle cx='200' cy='120' r='50' fill='%23222'/><circle cx='200' cy='120' r='30' fill='%238B8B8B'/><path d='M 200 60 L 230 80 L 200 120 L 170 80 Z' fill='%23666'/><text x='200' y='230' font-size='24' text-anchor='middle' fill='white' font-weight='bold'>NEUMÁTICO</text></svg>`,
    
    diag: `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 400 300'><defs><linearGradient id='g' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' style='stop-color:%231E90FF'/><stop offset='100%' style='stop-color:%230047AB'/></linearGradient></defs><rect fill='url(%23g)' width='400' height='300'/><rect x='100' y='60' width='200' height='150' fill='%23000' rx='10' stroke='%23888' stroke-width='2'/><rect x='110' y='75' width='180' height='80' fill='%2300FF00'/><circle cx='150' cy='110' r='8' fill='%23444'/><circle cx='200' cy='110' r='8' fill='%23444'/><circle cx='250' cy='110' r='8' fill='%23444'/><text x='200' y='250' font-size='24' text-anchor='middle' fill='white' font-weight='bold'>DIAGNÓSTICO</text></svg>`,
    
    battery: `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 400 300'><defs><linearGradient id='g' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' style='stop-color:%23DC143C'/><stop offset='100%' style='stop-color:%238B0000'/></linearGradient></defs><rect fill='url(%23g)' width='400' height='300'/><rect x='120' y='70' width='160' height='120' fill='%23333' rx='10' stroke='%23666' stroke-width='3'/><rect x='130' y='80' width='140' height='100' fill='%23000'/><rect x='140' y='90' width='120' height='80' fill='%23FF0000' opacity='0.7'/><rect x='210' y='50' width='20' height='30' fill='%23666' rx='3'/><text x='200' y='250' font-size='24' text-anchor='middle' fill='white' font-weight='bold'>BATERÍA</text></svg>`,
    
    trans: `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 400 300'><defs><linearGradient id='g' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' style='stop-color:%23FFD700'/><stop offset='100%' style='stop-color:%23FF8C00'/></linearGradient></defs><rect fill='url(%23g)' width='400' height='300'/><circle cx='150' cy='130' r='50' fill='%23666' stroke='%23999' stroke-width='2'/><circle cx='150' cy='130' r='35' fill='%23333'/><circle cx='250' cy='130' r='50' fill='%23666' stroke='%23999' stroke-width='2'/><circle cx='250' cy='130' r='35' fill='%23333'/><line x1='185' y1='130' x2='215' y2='130' stroke='%23999' stroke-width='8' stroke-linecap='round'/><text x='200' y='250' font-size='24' text-anchor='middle' fill='white' font-weight='bold'>TRANSMISIÓN</text></svg>`,
    
    suspension: `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 400 300'><defs><linearGradient id='g' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' style='stop-color:%23228B22'/><stop offset='100%' style='stop-color:%23006400'/></linearGradient></defs><rect fill='url(%23g)' width='400' height='300'/><rect x='50' y='100' width='300' height='40' fill='%23999' rx='5'/><circle cx='100' cy='140' r='30' fill='%23333'/><circle cx='300' cy='140' r='30' fill='%23333'/><line x1='100' y1='60' x2='100' y2='100' stroke='%23888' stroke-width='6'/><line x1='300' y1='60' x2='300' y2='100' stroke='%23888' stroke-width='6'/><path d='M 100 60 Q 200 40 300 60' stroke='%23666' stroke-width='4' fill='none'/><text x='200' y='250' font-size='24' text-anchor='middle' fill='white' font-weight='bold'>SUSPENSIÓN</text></svg>`,
    
    cooling: `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 400 300'><defs><linearGradient id='g' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' style='stop-color:%2300CED1'/><stop offset='100%' style='stop-color:%23006666'/></linearGradient></defs><rect fill='url(%23g)' width='400' height='300'/><rect x='100' y='60' width='200' height='120' fill='%23333' stroke='%23666' stroke-width='3' rx='5'/><line x1='120' y1='80' x2='280' y2='80' stroke='%2300FFFF' stroke-width='2'/><line x1='120' y1='110' x2='280' y2='110' stroke='%2300FFFF' stroke-width='2'/><line x1='120' y1='140' x2='280' y2='140' stroke='%2300FFFF' stroke-width='2'/><line x1='120' y1='170' x2='280' y2='170' stroke='%2300FFFF' stroke-width='2'/><text x='200' y='250' font-size='24' text-anchor='middle' fill='white' font-weight='bold'>REFRIGERACIÓN</text></svg>`,
    
    exhaust: `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 400 300'><defs><linearGradient id='g' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' style='stop-color:%23696969'/><stop offset='100%' style='stop-color:%23000'/></linearGradient></defs><rect fill='url(%23g)' width='400' height='300'/><rect x='80' y='100' width='20' height='100' fill='%23444' rx='10'/><path d='M 100 100 Q 150 80 200 100 Q 250 120 300 100' stroke='%23666' stroke-width='20' fill='none' stroke-linecap='round'/><circle cx='320' cy='80' r='25' fill='%23555'/><circle cx='320' cy='80' r='20' fill='%23333'/><circle cx='320' cy='80' r='12' fill='%23111'/><text x='200' y='250' font-size='24' text-anchor='middle' fill='white' font-weight='bold'>ESCAPE</text></svg>`,
    
    alignment: `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 400 300'><defs><linearGradient id='g' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' style='stop-color:%234B0082'/><stop offset='100%' style='stop-color:%23000080'/></linearGradient></defs><rect fill='url(%23g)' width='400' height='300'/><line x1='100' y1='150' x2='300' y2='150' stroke='%23FFD700' stroke-width='3' stroke-dasharray='10,5'/><circle cx='150' cy='150' r='40' fill='%23333' stroke='%23888' stroke-width='2'/><circle cx='250' cy='150' r='40' fill='%23333' stroke='%23888' stroke-width='2'/><path d='M 200 100 L 220 130 L 180 130 Z' fill='%23FF00FF' opacity='0.7'/><text x='200' y='250' font-size='24' text-anchor='middle' fill='white' font-weight='bold'>ALINEACIÓN</text></svg>`,
    
    clutch: `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 400 300'><defs><linearGradient id='g' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' style='stop-color:%238B0000'/><stop offset='100%' style='stop-color:%23660000'/></linearGradient></defs><rect fill='url(%23g)' width='400' height='300'/><circle cx='200' cy='120' r='60' fill='%23333' stroke='%23888' stroke-width='2'/><circle cx='200' cy='120' r='50' fill='%23555'/><polygon points='200,80 230,110 200,140 170,110' fill='%23FF6347' opacity='0.8'/><circle cx='200' cy='120' r='20' fill='%23888'/><text x='200' y='250' font-size='24' text-anchor='middle' fill='white' font-weight='bold'>EMBRAGUE</text></svg>`,
    
    radiator: `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 400 300'><defs><linearGradient id='g' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' style='stop-color:%23FF4500'/><stop offset='100%' style='stop-color:%23CC0000'/></linearGradient></defs><rect fill='url(%23g)' width='400' height='300'/><rect x='100' y='60' width='200' height='140' fill='%23333' stroke='%23888' stroke-width='2' rx='5'/><rect x='110' y='75' width='40' height='110' fill='%23666' rx='3'/><rect x='175' y='75' width='50' height='110' fill='%23666' rx='3'/><rect x='250' y='75' width='40' height='110' fill='%23666' rx='3'/><text x='200' y='250' font-size='24' text-anchor='middle' fill='white' font-weight='bold'>RADIADOR</text></svg>`,
    
    alternator: `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 400 300'><defs><linearGradient id='g' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' style='stop-color:%23FFD700'/><stop offset='100%' style='stop-color:%23FFA500'/></linearGradient></defs><rect fill='url(%23g)' width='400' height='300'/><circle cx='200' cy='130' r='70' fill='%23333' stroke='%23999' stroke-width='3'/><circle cx='200' cy='130' r='55' fill='%23555'/><circle cx='200' cy='130' r='40' fill='%23333'/><path d='M 200 90 L 220 130 L 180 130 Z' fill='%23FFD700'/><text x='200' y='250' font-size='24' text-anchor='middle' fill='white' font-weight='bold'>ALTERNADOR</text></svg>`,
    
    starter: `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 400 300'><defs><linearGradient id='g' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' style='stop-color:%23000080'/><stop offset='100%' style='stop-color:%23008B8B'/></linearGradient></defs><rect fill='url(%23g)' width='400' height='300'/><circle cx='200' cy='130' r='60' fill='%23333' stroke='%23888' stroke-width='2'/><circle cx='200' cy='130' r='45' fill='%23555'/><polygon points='200,85 230,140 170,140' fill='%230080FF' opacity='0.8'/><circle cx='200' cy='130' r='20' fill='%23888'/><text x='200' y='250' font-size='24' text-anchor='middle' fill='white' font-weight='bold'>ARRANQUE</text></svg>`,
    
    spark: `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 400 300'><defs><linearGradient id='g' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' style='stop-color:%23FFD700'/><stop offset='100%' style='stop-color:%23FFA500'/></linearGradient></defs><rect fill='url(%23g)' width='400' height='300'/><rect x='160' y='60' width='25' height='140' fill='%23888' rx='5'/><circle cx='172' cy='200' r='20' fill='%23555'/><path d='M 200 80 L 210 110 L 190 110 Z' fill='%23FF00FF'/><path d='M 220 90 L 235 120 L 205 120 Z' fill='%23FF00FF' opacity='0.6'/><path d='M 180 90 L 165 120 L 195 120 Z' fill='%23FF00FF' opacity='0.6'/><text x='200' y='270' font-size='24' text-anchor='middle' fill='white' font-weight='bold'>BUJÍAS</text></svg>`,
    
    detailing: `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 400 300'><defs><linearGradient id='g' x1='0%' y1='0%' x2='100%' y2='100%'><stop offset='0%' style='stop-color:%2387CEEB'/><stop offset='100%' style='stop-color:%23004B9F'/></linearGradient></defs><rect fill='url(%23g)' width='400' height='300'/><path d='M 100 150 L 300 150 Q 320 130 340 150 Q 320 170 300 150' fill='%23FFF' opacity='0.8'/><path d='M 110 170 L 290 170 Q 310 150 330 170 Q 310 190 290 170' fill='%23FFF' opacity='0.6'/><circle cx='200' cy='100' r='35' fill='%23333' stroke='%23999' stroke-width='2'/><circle cx='180' cy='85' r='12' fill='%23666'/><text x='200' y='260' font-size='24' text-anchor='middle' fill='white' font-weight='bold'>DETALLADO</text></svg>`
  };
  
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 400 300'%3E${svgs[serviceId] || svgs.oil}%3C/svg%3E`;
}

function createPlaceholderSvg(icon, size=64) {
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 ${size} ${size}'%3E%3Crect fill='%234ecdc4' width='${size}' height='${size}'/%3E%3Ctext x='50%25' y='50%25' font-size='${Math.floor(size*0.5)}' text-anchor='middle' dy='.3em' fill='white' font-family='Arial'%3E${icon}%3C/text%3E%3C/svg%3E`;
}

function handleImageError(img, serviceId) {
  const icon = serviceIcons[serviceId] || '🖼️';
  img.src = createRealisticPlaceholder(serviceId, 400);
  img.style.background = 'linear-gradient(135deg, #4ecdc4, #95e1d3)';
  img.style.objectFit = 'cover';
}

function renderLists(){
  const sList = qs('#services-list');
  const checkWrap = qs('#services-checkboxes');
  sList.innerHTML = '';
  checkWrap.innerHTML = '';
  services.forEach(s=>{
    const li = document.createElement('li');
    const row = document.createElement('div'); row.className = 'service-row';
    const img = document.createElement('img'); img.className = 'service-thumb'; img.src = serviceImages[s.id] || createRealisticPlaceholder(s.id, 64);
    img.onerror = () => handleImageError(img, s.id);
    const info = document.createElement('div'); info.innerHTML = `<div style="font-weight:700">${s.name}</div><div style="font-size:.95rem;color:var(--muted)">$${s.price}</div>`;
    row.appendChild(img); row.appendChild(info);
    li.appendChild(row);
    sList.appendChild(li);
    const label = document.createElement('label');
    const cb = document.createElement('input'); cb.type='checkbox'; cb.value=s.id; cb.dataset.price=s.price;
    label.appendChild(cb); label.append(' '+s.name+' ($'+s.price+')'); checkWrap.appendChild(label);
  })
  qs('#tools-list').innerHTML = tools.map(t=>`<li>${t}</li>`).join('');
  qs('#staff-list').innerHTML = staff.map(r=>`<li>${r}</li>`).join('');
  const offersHtml = offers.map(o=>`<div class="offer-card"><strong>${o.title}</strong><br/><small>${o.desc}</small><br/><div class="offer-price">Antes: $${o.originalPrice} | <span class="discount">-$${o.discount}</span></div></div>`).join('');
  qs('#offers-list').innerHTML = offersHtml;
  // add pay buttons to offers
  document.querySelectorAll('.offer-card').forEach((el,i)=>{
    const price = offers[i].originalPrice - offers[i].discount;
    const btn = document.createElement('button'); btn.textContent = `Pagar $${price}`; btn.className='pay-offer'; btn.dataset.price=price;
    el.appendChild(btn);
  });

  const whyHtml = whyUs.map(w=>`<div style="display:grid;grid-template-columns:auto 1fr;gap:12px;padding:12px;background:rgba(78,205,196,.1);border-radius:8px;align-items:start;margin-bottom:10px"><span style="font-size:2rem">${w.icon}</span><div><strong style="color:#4ecdc4">${w.title}</strong><br/><small>${w.text}</small></div></div>`).join('');
  qs('#why-list').innerHTML = whyHtml;
  const revHtml = reviews.map(r=>`<div style="padding:14px;background:rgba(255,107,53,.1);border-radius:8px;margin-bottom:10px;border-left:3px solid var(--accent)"><div style="font-weight:700;color:var(--accent)">${r.name} ${'⭐'.repeat(r.stars)}</div><small>${r.text}</small></div>`).join('');
  qs('#reviews-list').innerHTML = revHtml;
}

function saveBooking(b){
  const items = JSON.parse(localStorage.getItem('bookings')||'[]');
  items.push(b);
  localStorage.setItem('bookings',JSON.stringify(items));
  renderBookings();
}

function renderBookings(){
  const wrap = qs('#bookings-list');
  const items = JSON.parse(localStorage.getItem('bookings')||'[]');
  if(!wrap) return;
  if(items.length===0){
    wrap.innerHTML = '<div class="result">No hay reservas guardadas.</div>';
    return;
  }
  wrap.innerHTML = items.map(b=>{
    return `
      <div class="booking-item ${b.paid? 'paid':''}" data-id="${b.id}" style="padding:12px;margin-bottom:10px;border-radius:8px;border-left:4px solid var(--accent2)">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div>
            <div style="font-weight:700;color:var(--accent)">${b.name} — ${b.vehicle} — ${new Date(b.datetime).toLocaleString()}</div>
            <div style="font-size:.95rem;color:var(--muted)">Servicios: ${b.services.map(s=>s.name).join(', ')}</div>
            <div style="margin-top:6px;font-weight:600">Total: $${b.total} ${b.paid? '<span style="color:gold;font-weight:800;margin-left:8px">(Pagado)</span>':''}</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;align-items:flex-end">
            ${b.paid?'<button disabled style="background:#666;padding:8px 10px;border-radius:8px;border:0;color:#fff">Pagado</button>' : `<button id="pay-booking-${b.id}" data-id="${b.id}" data-amount="${b.total}" style="background:var(--accent);padding:8px 10px;border-radius:8px;border:0;color:#fff">Pagar</button>`}
            <button data-action="delete" data-id="${b.id}" style="background:#b22222;padding:8px 10px;border-radius:8px;border:0;color:#fff">Eliminar</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
  // attach handlers
  wrap.querySelectorAll('button[data-action="delete"]').forEach(btn=>{
    btn.addEventListener('click',()=>deleteBooking(Number(btn.dataset.id)));
  });
  // attach pay handlers for generated pay buttons
  wrap.querySelectorAll('[id^="pay-booking-"]').forEach(btn=>{
    btn.addEventListener('click',()=>openPayment(btn.dataset.amount, Number(btn.dataset.id)));
  });
}

function deleteBooking(id){
  const items = JSON.parse(localStorage.getItem('bookings')||'[]');
  const next = items.filter(b=>b.id!==id);
  localStorage.setItem('bookings',JSON.stringify(next));
  renderBookings();
}

// Payment UI
function openPayment(amount, bookingId){
  const modal = qs('#payment-modal');
  modal.setAttribute('aria-hidden','false');
  qs('#payment-amount').textContent = `Total: $${amount}`;
  qs('#payment-status').textContent = '';
  qs('#pay-button').dataset.amount = amount;
  qs('#pay-button').dataset.bid = bookingId||'';
  // card options (text badges)
  const opts = qs('#card-options'); opts.innerHTML = '';
  const cards = ['VISA','MasterCard','AMEX','Discover','Diners Club','JCB','UnionPay','Maestro'];
  cards.forEach(c=>{const b=document.createElement('div');b.className='card-badge';b.textContent=c;opts.appendChild(b)});
}

function closePayment(){
  const modal = qs('#payment-modal');
  modal.setAttribute('aria-hidden','true');
}

function processPayment(){
  const btn = qs('#pay-button');
  const amount = btn.dataset.amount;
  const bid = Number(btn.dataset.bid)||null;
  qs('#payment-status').textContent = 'Procesando pago...';
  setTimeout(()=>{
    qs('#payment-status').textContent = `Pago exitoso. Monto: $${amount}`;
    // mark booking as paid if id
    if(bid){
      const items = JSON.parse(localStorage.getItem('bookings')||'[]');
      const idx = items.findIndex(b=>b.id===bid);
      if(idx!==-1){items[idx].paid = true; localStorage.setItem('bookings',JSON.stringify(items)); renderBookings();}
    }
    setTimeout(()=>closePayment(),1200);
  },1200);
}

function handleSubmit(e){
  e.preventDefault();
  const name = qs('#name').value.trim();
  const phone = qs('#phone').value.trim();
  const vehicle = qs('#vehicle-type').value;
  const datetime = qs('#datetime').value;
  const checked = Array.from(document.querySelectorAll('#services-checkboxes input:checked'));
  if(!name||!phone||!datetime||checked.length===0){
    qs('#booking-result').textContent = 'Por favor completa todos los campos y selecciona al menos un servicio.'; return;
  }
  const selected = checked.map(cb=>{
    const s = services.find(x=>x.id===cb.value); return {id:s.id,name:s.name,price:s.price};
  });
  const total = selected.reduce((a,b)=>a+b.price,0);
  const booking = {id:Date.now(),name,phone,vehicle,datetime,services:selected,total};
  saveBooking(booking);
  qs('#booking-result').innerHTML = `Reserva guardada. <strong>Total: $${total}</strong><br/>ID: ${booking.id} <button id="pay-now" data-id="${booking.id}" data-amount="${total}">Pagar ahora</button>`;
  document.getElementById('booking-form').reset();
}

function handleClear(){
  if(confirm('Borrar todas las reservas guardadas en local?')){
    localStorage.removeItem('bookings');
    renderBookings();
    alert('Reservas borradas.');
  }
}

function init(){
  renderLists();
  qs('#booking-form').addEventListener('submit',handleSubmit);
  qs('#clear').addEventListener('click',handleClear);
  renderBookings();
  // payment handlers
  document.addEventListener('click',e=>{
    if(e.target.matches('.pay-offer')){ openPayment(e.target.dataset.price); }
    if(e.target && e.target.id==='pay-now'){ openPayment(e.target.dataset.amount, Number(e.target.dataset.id)); }
  });
  qs('#modal-close').addEventListener('click',closePayment);
  qs('#pay-button').addEventListener('click',processPayment);
  const backdrop = qs('#modal-backdrop'); if(backdrop) backdrop.addEventListener('click',closePayment);
  
  // Generate QR Code
  generateQRCode();
}

function generateQRCode(){
  const url = window.location.href;
  const encodedUrl = encodeURIComponent(url);
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodedUrl}`;
  const qrImg = qs('#qr-code-header');
  if(qrImg) qrImg.src = qrUrl;
}

document.addEventListener('DOMContentLoaded',init);
