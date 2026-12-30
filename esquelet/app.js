/* Operació Solstici — app.js (esquelet)
   Completa les funcions seguint l'ordre de les tasques del README.md.
   Normes: noms en català, textContent (mai innerHTML), bucle for...of,
   createElement, appendChild, addEventListener i localStorage.
   No facis servir map, filter, reduce, sort, class, fetch, async ni await. */

const CLAU_ESTAT = "operacio_solstici_estat";

const SELECTORS_INVENTARI = {
  llacos: "#estocLlacos",
  mantes: "#estocMantes",
  torxes: "#estocTorxes"
};

// Estat inicial de la nit.
let estat = {
  districteActiu: "Tots",
  prioritatActiva: "Totes",
  cerca: "",
  ordreActiu: "cap",
  tornActiu: 1,
  tema: "nit",
  enllestides: [],
  inventari: {
    llacos: INVENTARI_INICIAL.llacos,
    mantes: INVENTARI_INICIAL.mantes,
    torxes: INVENTARI_INICIAL.torxes
  },
  historial: [],
  notes: ""
};

function carregarEstat() {
  // TODO 1: Llegeix localStorage amb la clau CLAU_ESTAT.
  // Si no hi ha res o el text no és JSON vàlid, deixa l'estat inicial.
  // Valida cada camp abans de copiar-lo a estat:
  // districteActiu (DISTRICTES), prioritatActiva (PRIORITATS),
  // ordreActiu (ORDENACIONS), cerca (text), tornActiu (1, 2 o 3),
  // tema ("nit" o "clar"), enllestides (array), inventari (nombres >= 0
  // per a CLAUS_INVENTARI), historial (array) i notes (text).
  let textEstat;
  try {
    textEstat = localStorage.getItem(CLAU_ESTAT);
    if (textEstat) {
      textEstat = JSON.parse(textEstat);
    };

  } catch (error) { return; };
  if (!textEstat) { return; };
  if (DISTRICTES.includes(textEstat.districteActiu)) { estat.districteActiu = textEstat.districteActiu };
  if (PRIORITATS.includes(textEstat.prioritatActiva)) { estat.prioritatActiva = textEstat.prioritatActiva };
  if (ORDENACIONS.includes(textEstat.ordreActiu)) { estat.ordreActiu = textEstat.ordreActiu };
  if (typeof textEstat.cerca == "string") { estat.cerca = textEstat.cerca };
  if ([1, 2, 3].includes(textEstat.tornActiu)) { estat.tornActiu = textEstat.tornActiu };
  if (textEstat.tema == ("nit") || textEstat.tema == ("clar")) { estat.tema = textEstat.tema };
  if (Array.isArray(textEstat.enllestides)) { estat.enllestides = textEstat.enllestides };
  if (Array.isArray(textEstat.historial)) { estat.historial = textEstat.historial };
  if (typeof textEstat.notes == "string") { estat.notes = textEstat.notes };
  if (textEstat.inventari) {
    if (typeof textEstat.inventari.llacos == "number" && textEstat.inventari.llacos >= 0) { estat.inventari.llacos = textEstat.inventari.llacos };
    if (typeof textEstat.inventari.torxes == "number" && textEstat.inventari.torxes >= 0) { estat.inventari.torxes = textEstat.inventari.torxes };
    if (typeof textEstat.inventari.mantes == "number" && textEstat.inventari.mantes >= 0) { estat.inventari.mantes = textEstat.inventari.mantes };
  };

}

function desarEstat() {
  // TODO 1: Desa estat a localStorage amb CLAU_ESTAT i JSON.stringify.
  localStorage.setItem(CLAU_ESTAT, JSON.stringify(estat));

}

function esEnllestida(id) {
  // TODO 7: Retorna true si l'id és a estat.enllestides. Pots fer servir indexOf.
}

function trobarCarta(id) {
  // TODO 7: Recorre CARTES amb for...of i retorna la carta amb aquest id.
  // Si no existeix, retorna null.
}

function calcularCarregaTorn(torn) {
  // TODO 4: Recorre CARTES amb for...of i suma pesKg de les cartes
  // del torn indicat que són a estat.enllestides.
  let totalEnllestides = 0;
  for (const carta of CARTES) {
    if (carta.torn === torn && estat.enllestides.indexOf(carta.codi) !== -1) {
      totalEnllestides = totalEnllestides + carta.pesKg
    }
  } return totalEnllestides;

}


function pintarResum() {
  // TODO 4: Calcula total, enllestides, pendents, pes pendent i
  // calcularCarregaTorn(estat.tornActiu). Actualitza amb textContent:
  // #totalCartes, #totalEnllestides, #totalPendents, #pesPendent i
  // #carregaTorn (format "X / " + CAPACITAT_TORN).
  const total = CARTES.length;
  let totalEnllestides = 0;
  let pesPendents = 0;

  for (const carta of CARTES) {
    if (estat.enllestides.indexOf(carta.codi) !== -1) {
      totalEnllestides = totalEnllestides + 1;
    }
    if (estat.enllestides.indexOf(carta.codi) === -1) {
      pesPendents = pesPendents + carta.pesKg;
    }
  }
  const totalPendents = total - totalEnllestides;
  document.querySelector("#pesPendent").textContent = pesPendents;
  document.querySelector("#totalPendents").textContent = totalPendents;
  document.querySelector("#totalCartes").textContent = total;
  document.querySelector("#totalEnllestides").textContent = totalEnllestides;
  document.querySelector("#carregaTorn").textContent = calcularCarregaTorn(estat.tornActiu) + "/" + CAPACITAT_TORN;


}


function pintarInventari() {
  // TODO 4: Per a cada clau de CLAUS_INVENTARI, actualitza amb textContent
  // l'element indicat a SELECTORS_INVENTARI amb estat.inventari[clau].
  for (const clau of CLAUS_INVENTARI) {
    document.querySelector(SELECTORS_INVENTARI[clau]).textContent = estat.inventari[clau];
  }
}

function pintarProgresDistrictes() {
  // TODO 5: Buida #progresDistrictes (sense innerHTML).
  // Per a cada districte de DISTRICTES (excepte "Tots"), compta les seves
  // cartes enllestides, el total i el pes pendent amb bucles.
  // Crea un li.progres__item amb:
  //   - span.progres__nom amb el nom del districte
  //   - span.progres__detall amb "X / Y enllestides · Z kg pendents"
  const tots = document.querySelector("#progresDistrictes");
  tots.textContent = ""
  for (const districte of DISTRICTES) {
    if (districte !== "Tots") {
      let total = 0;
      let enlletides = 0;
      let pendents = 0;
      for (const carta of CARTES) {
        if (carta.districte === districte) {
          total = total + 1;

          if (estat.enllestides.indexOf(carta.codi) !== -1) {
            enlletides = enlletides + 1;
          } else {
            pendents = pendents + carta.pesKg;
          }
        }
      }
      const X = enlletides;
      const Y = total;
      const Z = pendents;

      const item = document.createElement("li");
      item.className = "progres__item";
      const nom = document.createElement("span");
      nom.className = "progres__nom";
      nom.textContent = districte
      const detall = document.createElement("span");
      detall.className = "progres__detall";
      detall.textContent = " " + X + "  /  " + Y + " " + "enllestides · " + Z + " kg pendents";
      item.append(nom, detall);
      tots.append(item);
    }
  }
}
function pintarHistorial() {
  // TODO 5: Buida #llistaHistorial (sense innerHTML).
  // Si estat.historial és buit, afegeix un li.historial__buit amb el text
  // "Encara no hi ha cap acció registrada."
  // Si no, crea un li amb textContent per a cada acció.
  const llista = document.querySelector("#llistaHistorial");
  llista.textContent = "";

  if (estat.historial.length === 0) {
    const buit = document.createElement("li");
    buit.className = "historial__buit";
    buit.textContent = "Encara no hi ha cap acció registrada.";
    llista.append(buit)
  } else {
    for (const acció of estat.historial) {
      const item = document.createElement("li");
      item.textContent = acció;
      llista.append(item);

    }
  }

}

function ordenarCartes(llista) {
  // TODO 3: Ordena la llista segons estat.ordreActiu sense fer servir sort().
  // "cap" -> deixa l'ordre original.
  // "prioritat" -> alta, mitjana, baixa (mantén l'ordre entre empatats).
  // "pes" -> de més pes a menys pes (mantén l'ordre entre empatats).
  // La forma d'ordenar-la és decisió teva.
  const order = document.querySelector("#filtreOrdre").value;
  const prioritat = ["alta", "mitjana", "baixa"];
  const ordenar = []
  const ordropes = []

  if (order !== "prioritat" && order !== "pes") {
    estat.ordreActiu = "cap";
    return llista;
  }
  if (order === "prioritat") {
    estat.ordreActiu = "prioritat";
    // aqui el for va comparando primero alta con las prioritat de carta si ya es egual lo añade a la lista que hemos creado hasta que los termina y pasa otra vez pero lo compara ahora con mitjana asi hasta que termini y les ordina
    for (const prioritatActiva of prioritat) {
      for (const carta of llista) {
        if (carta.prioritat === prioritatActiva) {
          ordenar.push(carta);

        }
      }
    }
    return ordenar;
  }
  if (order === "pes") {
    estat.ordreActiu = "pes";
    for (let i = 0; i < llista.length; i++) {
      let posicio = 0;
      while (
        posicio < ordropes.length && ordropes[posicio].pesKg >= llista[i].pesKg) {
        posicio++;

      }
      ordropes.splice(posicio, 0, llista[i]);
    }
    return ordropes;
  }
}



function pintarCartes() {
  // Base mínima: ja es veuen les targetes del torn actiu perquè la pàgina
  // no arrenqui buida. Completa els filtres, l'ordenació, els estats,
  // l'aria-label i el clic del botó.
  const llista = document.querySelector("#llistaCartes");
  llista.textContent = "";
  const cerca = estat.cerca.trim().toLocaleLowerCase();

  for (const carta of CARTES) {
    if (carta.torn !== estat.tornActiu) {
      continue;
    }
    if (estat.districteActiu !== "Tots" && carta.districte !== estat.districteActiu) {
      continue;
    }
    if (estat.prioritatActiva !== "Totes" && carta.prioritat !== estat.prioritatActiva) {
      continue;
    }
    if (!carta.destinatari.toLocaleLowerCase().includes(cerca) && !carta.codi.toLocaleLowerCase().includes(cerca)) {
      continue;
    }

    const targeta = document.createElement("li");
    targeta.className = "carta";

    const capcalera = document.createElement("div");
    capcalera.className = "carta__capcalera";

    const codi = document.createElement("span");
    codi.className = "carta__codi";
    codi.textContent = carta.codi;

    const prioritat = document.createElement("span");
    prioritat.className = "carta__prioritat carta__prioritat--" + carta.prioritat;
    prioritat.textContent = "Prioritat " + carta.prioritat;

    capcalera.appendChild(codi);
    capcalera.appendChild(prioritat);

    const destinatari = document.createElement("h3");
    destinatari.className = "carta__destinatari";
    destinatari.textContent = carta.destinatari;

    const detall = document.createElement("p");
    detall.className = "carta__detall";
    detall.textContent =
      carta.districte + " · " + carta.pesKg + " kg · " + NOMS_INVENTARI[carta.requereix];

    const boto = document.createElement("button");
    boto.type = "button";
    boto.className = "boto boto--carta";
    boto.textContent = "Marca com a enllestida";

    const posició = estat.enllestides.indexOf(carta.codi);
    if (posició !== -1) {
      targeta.classList.add("carta--enllestida")
      boto.textContent = "Desfés";
      boto.setAttribute("aria-label", "Desfés la carta de " + carta.destinatari);
    } else {
      boto.setAttribute("aria-label", "Marca com a enllestida la carta de " + carta.destinatari);
    }
    targeta.appendChild(capcalera);
    targeta.appendChild(destinatari);
    targeta.appendChild(detall);
    targeta.appendChild(boto);
    llista.appendChild(targeta);
  }
  if (llista.children.length === 0) { document.querySelector("#missatgeEstat").textContent = "No hi ha cap carta"; }
  // TODO 2: Afegeix els filtres de torn, districte, prioritat i cerca,
  // l'ordenació, la classe carta--enllestida, el text Desfés, l'aria-label,
  // el missatge a #missatgeEstat i el listener del botó (TODO 7).
  // La base només pinta les cartes del torn actiu sense filtrar ni ordenar.
}

function canviarDistricte(event) {
  // TODO 6: estat.districteActiu = event.target.value; desa i repinta.
  estat.districteActiu = event.target.value;
  desarEstat();
  pintarCartes();

}


function canviarPrioritat(event) {
  // TODO 6: estat.prioritatActiva = event.target.value; desa i repinta.
  estat.prioritatActiva = event.target.value;
  desarEstat();
  pintarCartes();


}


function canviarCerca(event) {
  // TODO 6: estat.cerca = event.target.value; desa i repinta.
  estat.cerca = event.target.value;
  desarEstat();
  pintarCartes();
}

function canviarTorn(event) {
  // TODO 6: estat.tornActiu = Number(event.target.value); desa i repinta
  // el resum i les cartes (també la càrrega del torn).
  estat.tornActiu = Number(event.target.value);
  desarEstat();
  pintarCartes();
  pintarResum();

}

function canviarOrdre(event) {
  // TODO 6: estat.ordreActiu = event.target.value; desa i repinta les cartes.
  estat.ordreActiu = event.target.value;
  desarEstat();
  pintarCartes();

}

function canviarNotes(event) {
  // TODO 10: estat.notes = event.target.value; desa l'estat.
}

function aplicarTema() {
  // TODO 8: Posa l'atribut data-tema a document.documentElement amb estat.tema
  // i actualitza aria-pressed de #botoTema ("true" si "clar", "false" si "nit").
  document.documentElement.setAttribute("data-tema", estat.tema);
  botoTema = document.querySelector("#botoTema");
  if (estat.tema === "clar") {
    botoTema.setAttribute("aria-pressed", "true");
  } else {
    botoTema.setAttribute("aria-pressed", "false");
  }
}

function canviarTema() {
  // TODO 8: Alterna estat.tema entre "nit" i "clar", desa i aplica el tema.
  if (estat.tema === "clar") {
    estat.tema === "nit";
  } else {
    estat.tema === "clar";
  }
  desarEstat();
  aplicarTema();
}

function registrarAccio(text) {
  // TODO 7: Afegeix text a estat.historial i conserva només les 8 últimes accions.
}

function alternarEnllestida(id) {
  // TODO 7: Busca la carta amb trobarCarta(id). Si no existeix, surt.
  // Si ja és enllestida: treu l'id de estat.enllestides, retorna 1 unitat
  // del seu material a estat.inventari i registra l'acció "Desfeta...".
  // Si no és enllestida, comprova abans:
  //   1) capacitat: calcularCarregaTorn(estat.tornActiu) + carta.pesKg
  //      no pot superar CAPACITAT_TORN. Si supera, escriu un missatge clar
  //      a #missatgeEstat i no canviïs res més.
  //   2) inventari: estat.inventari[carta.requereix] ha de ser > 0.
  //      Si és 0, escriu un missatge clar a #missatgeEstat i no canviïs res més.
  // Si passa les dues regles: resta 1 al material, afegeix l'id a
  // estat.enllestides i registra l'acció "Enllestida...".
  // Després: desa i torna a pintar resum, inventari, progrés, historial i cartes.
}

function reiniciarNit() {
  // TODO 9: Torna a l'estat inicial de partida (filtres, cerca, ordre, torn 1,
  // enllestides, inventari inicial, historial i notes) però CONSERVA estat.tema.
  // Desa, sincronitza controls, aplica tema, repinta tots els panells
  // i buida #informeNit i #missatgeEstat.
  estat.districteActiu="Tots";
  estat.prioritatActiva="Totes";
  estat.cerca="";
  estat.ordreActiu="cap";
  estat.tornActiu=1;
  estat.enllestides=[];
  estat.inventari=INVENTARI_INICIAL;
  estat.historial=[];
  estat.notes="";
  desarEstat();
  aplicarTema();
  sincronitzarControls();
  pintarResum();
  pintarInventari();
  pintarProgresDistrictes();
  pintarHistorial();
  pintarCartes();
  document.querySelector("#informeNit").textContent="";
  document.querySelector("#missatgeEstat").textContent="";
}

function construirInforme() {
  // TODO 11: Retorna un text amb:
  //   - títol "INFORME DE LA NIT — OPERACIÓ SOLSTICI"
  //   - resum: cartes, enllestides, pendents i pes pendent
  //   - detall per torn 1, 2 i 3: enllestides i "X / 25 kg"
  //   - detall per districte (sense "Tots"): "X / Y enllestides"
  //   - inventari restant amb NOMS_INVENTARI
  //   - historial o "Sense accions registrades."
  // Calcula-ho tot amb bucles for...of, sense map/filter/reduce.
}

function generarInforme() {
  // TODO 11: Escriu construirInforme() a #informeNit amb textContent.
}

function sincronitzarControls() {
  document.querySelector("#filtreDistricte").value = estat.districteActiu;
  document.querySelector("#filtrePrioritat").value = estat.prioritatActiva;
  document.querySelector("#filtreTorn").value = String(estat.tornActiu);
  document.querySelector("#filtreOrdre").value = estat.ordreActiu;
  document.querySelector("#cercaDestinatari").value = estat.cerca;
  document.querySelector("#notesGuarda").value = estat.notes;
}

function iniciar() {
  document.querySelector("#filtreDistricte").addEventListener("change", canviarDistricte);
  document.querySelector("#filtrePrioritat").addEventListener("change", canviarPrioritat);
  document.querySelector("#filtreTorn").addEventListener("change", canviarTorn);
  document.querySelector("#filtreOrdre").addEventListener("change", canviarOrdre);
  document.querySelector("#cercaDestinatari").addEventListener("input", canviarCerca);
  document.querySelector("#notesGuarda").addEventListener("input", canviarNotes);
  document.querySelector("#botoTema").addEventListener("click", canviarTema);
  document.querySelector("#botoReiniciar").addEventListener("click", reiniciarNit);
  document.querySelector("#botoInforme").addEventListener("click", generarInforme);

  carregarEstat();
  desarEstat();
  sincronitzarControls();
  aplicarTema();
  pintarResum();
  pintarInventari();
  pintarProgresDistrictes();
  pintarHistorial();
  pintarCartes();
}

iniciar();
