'use strict';
// Primera ampliación editorial del 31/12/2026. Se conservan los números de expediente existentes.
casos.push(...[
{
  id:'69',num:'033',nombre:'Al Capone',alias:'Crimen organizado · evasión fiscal',region:'Illinois',pais:'Estados Unidos',hechos:'Evasión fiscal federal',anio:'1931',balance:'Condenado por evasión fiscal',pena:'11 años de prisión federal, multa y liquidación fiscal',tipo:'historico',situacion:'Expediente histórico; fallecido en 1947',
  relato:'Alphonse Capone lideró una organización criminal en el Chicago de la Ley Seca. Su influencia se desarrolló en un ambiente de corrupción y comercio clandestino. La causa federal que culminó en su condena de 1931 fue por evasión fiscal, no por todos los delitos que se le han atribuido en relatos populares.',
  pista:'Qué estableció la justicia',detalle:'La investigación fiscal dio lugar a una condena de once años de prisión y sanciones económicas. El archivo histórico del FBI permite distinguir ese fallo de la imagen del gánster popularizada por la ficción.',
  revision:'Cumplió parte de la condena en Atlanta y Alcatraz, salió de prisión en 1939 y murió en 1947. No hay revisión penal pendiente.',
  fuentes:['https://www.fbi.gov/history/cases-and-criminals/al-capone'],
  foto:'https://commons.wikimedia.org/wiki/File:Al_Capone_in_1929.jpg',credito:'Pennsylvania Department of Corrections / FBI, retrato de archivo (1929); dominio público. Conversión a WebP y visualización en blanco y negro en el índice.',
  galeria:[{src:'fotos/69-archivo-1.webp',titulo:'Retrato de archivo en Alcatraz',detalle:'Fotografía penitenciaria histórica, distinta del retrato principal.',credito:'Federal Bureau of Prisons · 1934 · dominio público · conversión a WebP',url:'https://commons.wikimedia.org/wiki/File:Al-Capone-Alcatraz-mug-shot-front.jpg'}]
},
{
  id:'70',num:'034',nombre:'Bernard Madoff',alias:'Bernie Madoff · fraude financiero',region:'Nueva York',pais:'Estados Unidos',hechos:'Fraude de inversión',anio:'2009',balance:'Se declaró culpable de 11 delitos federales',pena:'150 años de prisión',tipo:'larga',situacion:'Fallecido en prisión en 2021',
  relato:'Madoff dirigió una firma financiera cuyos supuestos rendimientos ocultaban una estafa de inversiones. La crisis de 2008 sacó a la luz la magnitud del engaño. Muchas familias, entidades y ahorradores perdieron recursos de toda una vida.',
  pista:'Restitución a las víctimas',detalle:'El Departamento de Justicia comunicó en diciembre de 2024 que el fondo de compensación había alcanzado más de 4.300 millones de dólares distribuidos entre 40.930 víctimas de 127 países. Las cifras del fondo no equivalen a las pérdidas totales del fraude.',
  revision:'Se declaró culpable en marzo de 2009 y en junio recibió una condena de 150 años. Murió en prisión en 2021, según confirmó la autoridad penitenciaria federal. El resarcimiento de las víctimas continuó después de su muerte.',
  fuentes:['https://www.justice.gov/archive/usao/nys/pressreleases/June09/madoffbernardsentencingpr.pdf','https://www.justice.gov/archives/opa/pr/justice-departments-10th-distribution-brings-total-provided-over-43b-nearly-full-recovery','https://www.opb.org/article/2021/04/14/ponzi-schemer-bernie-madoff-dies-in-prison-at-82/'],
  foto:'https://commons.wikimedia.org/wiki/File:BernardMadoff_(headshot).jpg',credito:'U.S. Department of Justice, retrato de registro (2009), dominio público; recorte de Wikimedia Commons, conversión a WebP.'
},
{
  id:'71',num:'035',nombre:'Elizabeth Holmes',alias:'Theranos · fraude a inversores',region:'California',pais:'Estados Unidos',hechos:'Fraude electrónico y conspiración',anio:'2022',balance:'Condenada por cuatro cargos relativos a inversores',pena:'135 meses de prisión y tres años de supervisión posterior',tipo:'temporal',situacion:'Condena determinada; no se estima aquí una fecha de salida',
  relato:'Holmes fundó Theranos, empresa que aseguraba que sus sistemas podían realizar análisis clínicos con muestras muy pequeñas. Los resultados y capacidades no coincidían con las afirmaciones que la empresa presentó a sus inversores. El caso motivó un proceso penal federal y un debate sobre la supervisión de las tecnologías sanitarias.',
  pista:'Alcance del veredicto',detalle:'El jurado la declaró culpable de conspirar para defraudar a inversores y de tres cargos de fraude contra inversores individuales. Fue absuelta de los cargos relativos a pacientes que el jurado resolvió; otros cargos no obtuvieron veredicto unánime o fueron desestimados. La condena no debe extenderse a los cargos por los que no hubo culpabilidad.',
  revision:'La condena de 135 meses fue impuesta en noviembre de 2022. Una resolución del Noveno Circuito de diciembre de 2025 confirmó las condenas, las penas y la orden de restitución de 452 millones de dólares en la causa de Holmes y Balwani. Se evita estimar su fecha de salida, que puede variar.',
  fuentes:['https://www.justice.gov/usao-ndca/us-v-elizabeth-holmes-et-al','https://cdn.ca9.uscourts.gov/datastore/opinions/2025/12/22/23-1166.pdf'],
  foto:'https://commons.wikimedia.org/wiki/File:Elizabeth_Holmes_2014_(cropped_2).jpg',licencia:'https://creativecommons.org/licenses/by/2.0/',credito:'Max Morse para TechCrunch, TechCrunch Disrupt 2014 · CC BY 2.0 (https://creativecommons.org/licenses/by/2.0/); recorte y conversión a WebP.',
  galeria:[{src:'fotos/71-archivo-1.webp',titulo:'Elizabeth Holmes en TechCrunch Disrupt',detalle:'Evento público de 2014; fotografía anterior al proceso judicial.',credito:'Kevin Krejci, 8/9/2014 · CC BY 2.0 · conversión a WebP',licencia:'https://creativecommons.org/licenses/by/2.0/',url:'https://commons.wikimedia.org/wiki/File:Elizabeth_Holmes_of_Theranos_(15186113882).jpg'}]
},
{
  id:'72',num:'036',nombre:'Charles Ponzi',alias:'Estafa financiera · esquema Ponzi',region:'Massachusetts',pais:'Estados Unidos',hechos:'Fraude postal y condena estatal posterior',anio:'1920',balance:'Condenas por fraude',pena:'Cinco años federales; condena estatal posterior de siete a nueve años',tipo:'historico',situacion:'Expediente histórico; fallecido en 1949',
  relato:'Ponzi convenció a numerosos ahorradores de que su negocio generaba grandes ganancias. La investigación de los inspectores postales reveló que los rendimientos prometidos no procedían de una actividad económica sostenible. Cuando la empresa colapsó, muchas personas perdieron sus ahorros.',
  pista:'Dos jurisdicciones y una resolución del Supremo',detalle:'En 1922, el Tribunal Supremo estadounidense resolvió en Ponzi contra Fessenden que el hecho de estar en custodia federal no impedía su comparecencia ante un tribunal estatal. El museo postal Smithsonian conserva documentación de las causas.',
  revision:'En 1920 obtuvo una condena federal de cinco años; una causa estatal posterior resultó en otra pena de siete a nueve años. Fue deportado en 1934. El caso es histórico y no existe revisión pendiente.',
  fuentes:['https://www.archives.gov/publications/prologue/2010/summer/ponzi-inmate-case-file','https://postalmuseum.si.edu/exhibition/behind-the-badge-case-histories-scams-and-schemes/ponzi-scheme','https://tile.loc.gov/storage-services/service/ll/usrep/usrep258/usrep258254/usrep258254.pdf'],
  foto:'https://commons.wikimedia.org/wiki/File:Charles_Ponzi_mug_shot.jpg',credito:'Archivo del Gobierno de Estados Unidos, década de 1920; dominio público según la ficha original; conversión a WebP.'
}
]);
Object.assign(medios,{
  '69':[{titulo:'Los intocables de Eliot Ness (1987)',tipo:'Película de ficción',plataforma:'Consulta de catálogo',url:'https://www.justwatch.com/es/pelicula/los-intocables-de-eliot-ness',estado:'Consulta de disponibilidad ES',descripcion:'Dramatización del conflicto entre las autoridades federales y Al Capone; no equivale a un expediente judicial.'}],
  '70':[{titulo:'MADOFF: El monstruo de Wall Street',tipo:'Serie documental',plataforma:'Netflix',url:'https://www.netflix.com/es/title/81466159',estado:'Ficha de catálogo ES',descripcion:'Documental sobre el fraude financiero y sus consecuencias para los inversores.'}],
  '71':[{titulo:'The Dropout: Auge y caída de Elizabeth Holmes',tipo:'Miniserie de ficción',plataforma:'Disney+',url:'https://www.justwatch.com/es/serie/the-dropout',estado:'Catálogo ES según JustWatch',descripcion:'Dramatización de la historia de Theranos protagonizada por Amanda Seyfried. Distinguir de los hechos probados en juicio.'}]
});
