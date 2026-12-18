// Catalogo estatico. Esta web solo muestra destinos, precios y fotos: no hay
// backend ni base de datos detras. El registro del cliente ocurre por WhatsApp,
// que es donde vive la gestion real (bandeja, ficha, cupos y seguimiento).
//
// Se mantiene la interfaz API.get / API.post para no tocar las paginas.

const WHATSAPP = '51935438935';

const RUTAS = {
  'empresa/': 'datos/empresa.json',
  'portadas/': 'datos/portadas.json',
  'destinos/': 'datos/destinos.json',
  'destinos/destacados/': 'datos/destinos-destacados.json',
  'galeria/': 'datos/galeria.json',
};

const RAIZ = process.env.PUBLIC_URL || '';

function archivoPara(ruta) {
  const limpia = String(ruta).replace(/^\/+/, '');
  if (RUTAS[limpia]) return RUTAS[limpia];
  const detalle = limpia.match(/^destinos\/(\d+)\/?$/);
  return detalle ? `datos/destinos/${detalle[1]}.json` : null;
}

async function get(ruta) {
  const archivo = archivoPara(ruta);
  if (!archivo) throw new Error(`Sin datos estaticos para "${ruta}"`);
  const respuesta = await fetch(`${RAIZ}/${archivo}`);
  if (!respuesta.ok) throw new Error(`No se pudo leer ${archivo} (${respuesta.status})`);
  return { data: await respuesta.json() };
}

const ETIQUETAS = {
  nombre: 'Nombre',
  email: 'Correo',
  telefono: 'Telefono',
  destino: 'Destino',
  fecha_viaje: 'Fecha de viaje',
  personas: 'Personas',
  punto_embarque: 'Punto de embarque',
  mensaje: 'Mensaje',
};

// El <select> de reservas manda el id del destino; en el mensaje debe ir el
// nombre, que es lo unico que el agente puede leer.
async function nombreDestino(id) {
  try {
    const { data } = await get('destinos/');
    const encontrado = data.find((d) => String(d.id) === String(id));
    return encontrado ? encontrado.nombre : id;
  } catch (_e) {
    return id;
  }
}

async function post(ruta, datos) {
  const campos = { ...(datos || {}) };
  if (campos.destino) campos.destino = await nombreDestino(campos.destino);

  const cuerpo = Object.entries(campos)
    .filter(([, valor]) => String(valor ?? '').trim() !== '')
    .map(([clave, valor]) => `${ETIQUETAS[clave] || clave}: ${valor}`)
    .join('\n');

  const encabezado = String(ruta).includes('reserva')
    ? 'Hola, quiero reservar un viaje:'
    : 'Hola, escribo desde la pagina web:';

  const texto = encodeURIComponent(`${encabezado}\n${cuerpo}`);
  window.open(`https://wa.me/${WHATSAPP}?text=${texto}`, '_blank', 'noopener');
  return { data: campos };
}

export const API = { get, post };
