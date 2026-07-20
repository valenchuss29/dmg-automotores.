"use client";

import { useMemo, useState } from "react";

type Vehicle = {
  type: "Autos y pickups" | "Motos y cuatriciclos" | "Camiones";
  brand: string; name: string; year: number; price?: string; km?: string;
  transmission?: string; financing?: string; color?: string; detail?: string; plate?: string;
};

const rows: Array<[Vehicle["type"], string, string, number, string?, string?, string?, string?, string?, string?, string?]> = [
  ["Autos y pickups","Volkswagen","Amarok Trendline 140HP",2022,"$34.000.000","133.000 km","Manual","Sí","Blanco","Interior de cuero","AF265LR"],
  ["Autos y pickups","Volkswagen","Saveiro Cross",2016,"$18.000.000","125.000 km","Manual","Sí","Negro","Interior de tela"],
  ["Autos y pickups","Volkswagen","Amarok V6",2023,"$50.000.000","124.000 km","Automática","Sí","Gris","Escape y Stage 2","AF740XM"],
  ["Autos y pickups","Volkswagen","Sharan",2010,"$11.000.000","400.000 km","Manual","Sí","Gris","7 asientos","ITF878"],
  ["Autos y pickups","Volkswagen","Gol Trend MSI",2016,"$15.000.000","86.000 km","Manual","Sí","Blanco","3 puertas · interior de tela","AA440JC"],
  ["Autos y pickups","Volkswagen","Amarok Highline",2014,"$30.000.000","230.000 km","Automática","Sí","Blanco","Interior de cuero","OFY352"],
  ["Autos y pickups","Toyota","Hilux SRV",2013,"USD 23.000","250.000 km","Manual","Sí","Blanco","4x2 · interior de tela","NBN844"],
  ["Autos y pickups","Toyota","Hilux SRX",2025,"$86.000.000","0 km","Automática","Sí","Rojo","Interior de cuero","AH967AS"],
  ["Autos y pickups","Toyota","Corolla XEI",2014,"$21.000.000","200.000 km","Manual","Sí","Blanco","Con GNC","NXX407"],
  ["Autos y pickups","Toyota","Etios XS",2018,"$16.500.000","120.000 km","Manual","Sí","Blanco","Nafta","AC095HB"],
  ["Autos y pickups","Renault","Express",1997,"$5.500.000",undefined,"Manual","No","Blanco","Diésel","BOZ256"],
  ["Autos y pickups","Renault","Kangoo Furgón",2017,"$15.500.000","160.000 km","Manual","Sí","Gris oscuro","Nafta","AA586EF"],
  ["Autos y pickups","Renault","Kwid Zen 1.0",2020,"$15.000.000","95.000 km","Manual","Sí","Negro","Nafta","AE217NN"],
  ["Autos y pickups","Renault","Kangoo Furgón",2019,"$16.500.000","146.691 km","Manual","Sí","Gris","Nafta","AD546NO"],
  ["Autos y pickups","Mercedes-Benz","C280",2008,"$21.000.000","200.000 km","Automática","Sí","Negro",undefined,"HGE742"],
  ["Autos y pickups","Peugeot","208 Allure",2025,"$33.000.000","0 km","Manual","Sí","Gris",undefined,"AH130SS"],
  ["Autos y pickups","Peugeot","208",2016,"$16.000.000","129.000 km","Manual","Sí","Rojo"],
  ["Autos y pickups","Peugeot","408",2017,"$15.500.000","222.000 km","Manual","Sí","Blanco",undefined,"AB027TV"],
  ["Autos y pickups","Peugeot","408 1.6 HDI",2018,"$16.000.000","230.000 km","Manual","Sí","Negro","Diésel","AC626ES"],
  ["Autos y pickups","Peugeot","208 GT",2017,"$17.000.000",undefined,"Manual","Sí","Gris","Interior de cuero"],
  ["Autos y pickups","Peugeot","308",2012,"$14.500.000",undefined,"Manual","Sí","Champagne","Interior de tela","LIF967"],
  ["Autos y pickups","Citroën","C4 Grand Picasso",2012,"$14.500.000","220.000 km","Automática","Sí","Marrón","7 asientos","LKQ676"],
  ["Autos y pickups","Citroën","C3 Feel Pack",2025,"$31.000.000","0 km","Automática","Sí","Blanco"],
  ["Autos y pickups","Citroën","Berlingo",2017,"$16.000.000","200.000 km","Manual","Sí","Blanco",undefined,"AB242JY"],
  ["Autos y pickups","Fiat","Toro Freedom",2017,"$20.500.000",undefined,"Manual","Sí","Blanco"],
  ["Autos y pickups","Fiat","Toro Freedom",2016,"$19.000.000",undefined,"Manual","Sí","Blanco"],
  ["Autos y pickups","Fiat","Strada Freedom",2025,"$35.500.000","0 km","Manual","Sí","Blanco",undefined,"AH149FB"],
  ["Autos y pickups","Fiat","Nuevo Palio",2015,"$13.000.000","200.000 km","Manual","Sí","Gris","Con GNC","ORW854"],
  ["Autos y pickups","Ford","Focus Trend",2010,"$10.500.000","220.000 km","Manual","Sí","Champagne",undefined,"JEM 044"],
  ["Autos y pickups","Ford","Ranger XL Plus",2009,"$16.000.000","230.000 km","Manual","Sí","Verde","Diésel"],
  ["Autos y pickups","Ford","F100",2001,"$25.000.000",undefined,"Manual","No","Gris",undefined,"DST117"],
  ["Autos y pickups","Ford","F100",1994,"$12.000.000",undefined,"Manual","No","Gris","Diésel · 4x4 no funcional","VNZ644"],
  ["Autos y pickups","Ford","Maverick Lariat FHEV 2.5",2023,"$50.000.000","57.000 km","Automática","Sí",undefined,"4x2","AG236IN"],
  ["Autos y pickups","Nissan","Sentra Sense Pure Drive",2014,"$16.500.000","170.000 km","Manual","Sí","Gris",undefined,"OGW067"],
  ["Autos y pickups","Chevrolet","Cruze LT 1.4",2022,"$26.000.000","105.000 km","Manual","Sí","Blanco",undefined,"AF301AI"],
  ["Autos y pickups","Chevrolet","C20",1996,undefined,undefined,"Manual","No","Blanco",undefined,"ATH027"],
  ["Autos y pickups","Hyundai","H1 2.5",2011,"USD 23.000",undefined,"Automática",undefined,undefined,"Diésel · 12 asientos","KCF369"],
  ["Motos y cuatriciclos","Suzuki","LTR 450",2008,"USD 6.500",undefined,"Manual","No","Amarillo"],
  ["Motos y cuatriciclos","Yamaha","Banshee",2011,"USD 11.000",undefined,"Manual","No","Azul"],
  ["Motos y cuatriciclos","NP","550 4x4",2012,"USD 7.500",undefined,"Automática","No","Negro"],
  ["Motos y cuatriciclos","NP","UTV",2013,undefined,undefined,"Automática","No","Gris"],
  ["Motos y cuatriciclos","Bajaj","Rouser NS 160",2023,"$4.500.000",undefined,undefined,"Con tarjeta","Rojo"],
  ["Motos y cuatriciclos","Honda","Navi",2023,"$3.300.000",undefined,"Automática","Con tarjeta"],
  ["Motos y cuatriciclos","KTM","Duke 200",2024,"$7.000.000",undefined,undefined,"Con tarjeta","Naranja",undefined,"A216QQV"],
  ["Motos y cuatriciclos","Honda","XR 150",2024,"$4.500.000",undefined,undefined,"Con tarjeta","Rojo",undefined,"A229SUA"],
  ["Camiones","Chevrolet","14.000 Mecánica 1518",1994,"$23.000.000",undefined,"Manual","30%","Blanco","Chasis 5,70 m","RLP752"],
  ["Camiones","Ford","1416",1997,"$35.000.000",undefined,"Manual","30%","Blanco","Chasis 5,70 m","BTM259"],
  ["Camiones","Ford","1730",2005,"$50.000.000",undefined,"Manual","No","Blanco","Tractor","ESA916"],
  ["Camiones","Mercedes-Benz","Axor 2035",2008,"$75.000.000",undefined,"Manual","30%","Blanco","Tractor","GXQ172"],
  ["Camiones","Mercedes-Benz","1718 Porta Contenedor",1999,"$65.000.000",undefined,"Manual","30%","Blanco","Chasis","BRE276"],
  ["Camiones","Mercedes-Benz","Sprinter 515",2013,"USD 30.000",undefined,"Manual","Sí","Blanco","Chasis","MEU733"],
  ["Camiones","Mercedes-Benz","Sprinter 516",2023,"USD 50.000",undefined,"Manual","Sí","Blanco","Furgón","AF857KB"],
  ["Camiones","Renault","Master Furgón",2018,"$42.000.000",undefined,"Manual","Sí","Blanco","Furgón","AB768GH"],
  ["Camiones","Scania","P360",2007,"USD 80.000",undefined,"Manual","30%","Blanco","Tractor","FXI888"],
  ["Camiones","Scania","R380",2008,"USD 90.000",undefined,"Manual","30%","Blanco","Tractor","HBC075"],
  ["Camiones","Iveco","Tector Attack 170 E 22",2016,"$75.000.000",undefined,"Manual","Sí","Blanco","Tractor","AA457UM"],
  ["Camiones","Iveco","Stralis 360",2018,"USD 90.000",undefined,"Automática","Sí","Blanco","Tractor","AC565GI"],
];

const vehicles: Vehicle[] = rows.map(([type,brand,name,year,price,km,transmission,financing,color,detail,plate]) => ({type,brand,name,year,price,km,transmission,financing,color,detail,plate}));

function CarPlaceholder({type}:{type:Vehicle["type"]}) {
  return <div className="placeholder"><span>{type === "Camiones" ? "▰" : type === "Motos y cuatriciclos" ? "◇" : "▱"}</span><small>Foto próximamente</small></div>;
}

export default function Home() {
  const [query,setQuery]=useState(""); const [type,setType]=useState("Todos"); const [brand,setBrand]=useState("Todas");
  const [page,setPage]=useState(1); const perPage=12;
  const brands=useMemo(()=>Array.from(new Set(vehicles.map(v=>v.brand))).sort(),[]);
  const filtered=useMemo(()=>vehicles.filter(v=>{
    const q=query.toLowerCase();
    return (type==="Todos"||v.type===type)&&(brand==="Todas"||v.brand===brand)&&(`${v.brand} ${v.name} ${v.year}`.toLowerCase().includes(q));
  }),[query,type,brand]);
  const shown=filtered.slice(0,page*perPage);
  const resetPage=()=>setPage(1);
  return <main>
    <header className="header"><a href="#inicio"><img src="/dmg-logo.png" alt="DMG Automotores" /></a><nav><a href="#inicio">Inicio</a><a href="#stock">Stock</a><a href="#financiacion">Financiación</a><a href="#contacto">Contacto</a></nav><a className="location" href="https://maps.google.com/?q=Rancagua+3255+Córdoba" target="_blank">⌖ Córdoba Capital</a><a className="button compact" href="#stock">Ver stock</a></header>
    <section className="hero" id="inicio"><div><p className="eyebrow">DMG AUTOMOTORES</p><h1>Encontrá tu próximo vehículo</h1><p className="lead">Usados y 0km <b>·</b> Financiación <b>·</b> Recibimos tu usado</p><a className="button" href="#stock">Ver stock <span>→</span></a></div><div className="searchPanel"><label className="search"><span>⌕</span><input value={query} onChange={e=>{setQuery(e.target.value);resetPage()}} placeholder="Buscar marca o modelo" /></label><div className="filters"><label>Tipo<select value={type} onChange={e=>{setType(e.target.value);resetPage()}}><option>Todos</option><option>Autos y pickups</option><option>Motos y cuatriciclos</option><option>Camiones</option></select></label><label>Marca<select value={brand} onChange={e=>{setBrand(e.target.value);resetPage()}}><option>Todas</option>{brands.map(b=><option key={b}>{b}</option>)}</select></label><div className="result"><strong>{filtered.length}</strong><span>disponibles</span></div></div></div></section>
    <section className="stock" id="stock"><div className="sectionTitle"><div><span></span><h2>Vehículos disponibles</h2></div><p>{filtered.length} resultados</p></div>{shown.length?<div className="grid">{shown.map((v,i)=><article className="card" key={`${v.brand}-${v.name}-${i}`}><CarPlaceholder type={v.type}/><div className="cardBody"><div className="tag">Disponible</div><p className="brand">{v.brand}</p><h3>{v.name}</h3><div className="facts"><span>{v.year}</span><span>{v.km||"Km a consultar"}</span><span>{v.transmission||"Transmisión a consultar"}</span></div>{v.detail&&<p className="detail">{v.detail}</p>}<div className="price"><small>Precio</small><strong>{v.price||"Consultar"}</strong></div><a className="outline" href={`https://www.instagram.com/dmg.automotores/`} target="_blank">Consultar unidad <span>↗</span></a></div></article>)}</div>:<div className="empty">No encontramos vehículos con esos filtros.</div>}{shown.length<filtered.length&&<button className="more" onClick={()=>setPage(p=>p+1)}>Ver más vehículos</button>}</section>
    <section className="benefits" id="financiacion"><div><p className="eyebrow">HACEMOS MÁS FÁCIL TU COMPRA</p><h2>Opciones para llegar a tu próximo vehículo</h2></div><div className="benefitGrid"><article><b>01</b><h3>Financiación y créditos</h3><p>Consultá las alternativas disponibles para cada unidad.</p></article><article><b>02</b><h3>Recibimos tu usado</h3><p>Entregalo como parte de pago y simplificá la operación.</p></article><article><b>03</b><h3>Compramos tu vehículo</h3><p>Autos, motos, cuatriciclos y camiones.</p></article></div></section>
    <section className="contact" id="contacto"><div><p className="eyebrow">VISITANOS</p><h2>DMG Automotores</h2><p>Rancagua 3255, Córdoba Capital</p></div><div className="hours"><p><b>Lunes a viernes</b><span>09:00 a 19:00 hs</span></p><p><b>Sábados</b><span>09:00 a 13:00 hs</span></p></div><a className="button light" href="https://www.instagram.com/dmg.automotores/" target="_blank">Escribir por Instagram ↗</a></section>
    <footer><img src="/dmg-logo.png" alt="DMG Automotores"/><p>Compra y venta de vehículos usados y 0km.</p><small>Precios y disponibilidad sujetos a modificación. Consultar condiciones.</small></footer>
  </main>;
}
