/**
 * MINIJUEGOS DE LA GUARDIA
 * ========================
 * El botón «Jugar» abre uno al azar; no se repite ninguno hasta que han salido todos.
 * Cada juego dura 20 segundos y define:
 *   setup(game)  prepara la pantalla al empezar
 *   frame(game)  (opcional) se llama en cada fotograma
 *   verdicts     [puntos mínimos, frase], de menos a más
 */
const GAME_MS = 20000;
const between = (min, max) => min + Math.random() * (max - min);
const shuffled = list => list.map(value => ({ value, order: Math.random() }))
    .sort((a, b) => a.order - b.order)
    .map(item => item.value);
const drawing = id => `<svg viewBox="0 0 64 64" aria-hidden="true"><use href="#${id}" /></svg>`;

// Casos del triaje: [emoji, texto, ¿es urgente?]
const TRIAGE_CASES = [
    ['☕', 'Se ha acabado el café', true],
    ['📶', 'Pide la clave del wifi', false],
    ['🍫', 'Han traído bombones y ya van por la mitad', true],
    ['🛏️', 'Quiere otra almohada. La quinta', false],
    ['🤐', 'Alguien ha dicho «qué guardia más tranquila»', true],
    ['📺', 'No encuentra el mando de la tele', false],
    ['🖊️', 'Queda un solo boli en toda la planta', true],
    ['⏳', 'Pregunta si falta mucho. Ha llegado hace un minuto', false],
    ['🖨️', 'La impresora está haciendo un ruido nuevo', true],
    ['🌕', 'La luna le da en la cara y pide que la apaguen', false],
    ['🍕', 'La pizza de la guardia se está enfriando', true],
    ['🏋️', 'Viene a por un justificante para el gimnasio', false],
    ['🔑', 'Nadie sabe quién tiene las llaves del almacén', true],
    ['🧦', 'Ha perdido un calcetín y sospecha del de al lado', false],
    ['🕗', 'El relevo dice que llega tarde', true],
    ['🥄', 'La gelatina de hoy no es de su sabor favorito', false],
    ['🫖', 'La cafetera gotea, pero no hace café', true],
    ['🍋', 'Quiere el agua con rodajita de limón', false],
    ['🥫', 'Hay atún para cenar, pero ningún abrelatas', true],
    ['🥕', 'Se queja de que el puré es demasiado puré', false],
    ['🍲', 'Se ha derramado el caldo sobre los informes', true],
    ['🍷', 'Pregunta por la carta de vinos', false],
    ['💶', 'La máquina de vending se ha tragado el euro', true],
    ['🍞', 'Pide el pan de molde sin bordes', false],
    ['🥐', 'Quedan dos cruasanes y sois seis', true],
    ['🍓', 'La mermelada es de fresa y la quería de melocotón', false],
    ['🔌', 'El microondas no arranca y la cena sigue helada', true],
    ['🌡️', 'Exige la sopa a 63 grados exactos', false],
    ['🥔', '¡Alguien ha abierto una bolsa de patatas!', true],
    ['🍎', 'Le ha tocado una manzana poco fotogénica', false],
    ['🧊', 'La nevera del cuarto de estar no enfría', true],
    ['⭐', 'Quiere ponerle tres estrellas al menú del día', false],
    ['🍩', 'Hay dónuts en el control. Corre la voz', true],
    ['🟢', 'Ha contado los guisantes y le faltan dos', false],
    ['🥪', 'El sándwich se ha quedado atascado en la máquina', true],
    ['🧃', 'Pide otra pajita, pero de color azul', false],
    ['🍳', 'Tortilla recién hecha y nadie ha traído pan', true],
    ['👨‍🍳', 'Desea felicitar al chef en persona', false],
    ['🛵', 'El repartidor de la cena no encuentra la puerta', true],
    ['🍌', 'Pregunta si le pueden pelar el plátano', false],
    ['🏷️', 'Alguien se ha comido el yogur con tu nombre', true],
    ['🥚', 'El huevo cocido no le parece simétrico', false],
    ['🍴', 'Ha llegado la cena y no hay ni un tenedor', true],
    ['🍦', 'Quiere el helado del postre en cucurucho', false],
    ['🥛', 'Hay café, pero nadie ha comprado leche', true],
    ['🧂', 'Solicita sal rosa del Himalaya', false],
    ['🎂', 'Tarta en el cuarto de estar y tú sin enterarte', true],
    ['🍿', 'Va a ver una peli y quiere palomitas', false],
    ['🍝', 'Ibas a dar el primer bocado y suena el timbre', true],
    ['🦐', '¿Mañana hay langostinos? Pregunta por ilusión', false],
    ['🧁', 'Magdalena al suelo, con el glaseado hacia abajo', true],
    ['📸', 'Que nadie toque la bandeja: falta la foto', false],
    ['🙅', 'El café de esta noche es descafeinado. Sabotaje', true],
    ['🍪', 'Sus galletas han llegado con una esquina rota', false],
    ['🥡', 'Cierra el sitio de la cena y nadie ha pedido aún', true],
    ['🍉', 'Quiere la sandía sin pepitas y en cubitos', false],
    ['🖋️', 'Se han llevado tu boli de cuatro colores', true],
    ['✂️', 'Han desaparecido tus tijeras buenas', true],
    ['🩹', 'No queda esparadrapo ni en el cajón secreto', true],
    ['🔐', 'Tu contraseña ha caducado en plena guardia', true],
    ['🖥️', 'El ordenador se está actualizando: va por el 1 %', true],
    ['🔼', 'Ascensor averiado y la cafetería, en el sótano', true],
    ['🪑', '¿Quién se ha llevado la única silla que no cojea?', true],
    ['👟', 'Alguien se ha ido a casa con tus zuecos', true],
    ['👖', 'Solo quedan pantalones de pijama sin goma', true],
    ['🔒', 'La taquilla no abre y tu cena está dentro', true],
    ['🥶', 'El aire del control está en modo Polo Norte', true],
    ['💾', 'Se ha ido el sistema justo antes de guardar', true],
    ['🛒', 'Te ha tocado el carro de la rueda que chirría', true],
    ['🔋', 'Tu móvil, al 2 %. Cargadores en la planta: cero', true],
    ['📠', 'El fax se ha puesto a imprimir él solo', true],
    ['🗃️', 'Las fichas ya ordenadas se han caído al suelo', true],
    ['💡', 'La luz del cuarto de descanso no se apaga', true],
    ['🛋️', 'Han retirado el sofá del cuarto de descanso', true],
    ['📦', 'El pedido del almacén trae de todo menos bolis', true],
    ['⌨️', 'Al teclado del control no le funciona la letra A', true],
    ['📻', 'Quiere pasodobles en el hilo musical', false],
    ['🎬', 'La tele no pone su serie y exige un responsable', false],
    ['🎮', '¿Aguantará el wifi una partida online?', false],
    ['🤳', 'El ascensor tiene mala luz para los selfis', false],
    ['🌬️', 'Quiere que el aire acondicionado huela a pino', false],
    ['🧺', 'Pide dar una vuelta en el carro de la ropa', false],
    ['🖱️', 'Pide un ratón de ordenador con orejas', false],
    ['💺', 'Reclama que su silla no da masajes', false],
    ['🕹️', 'Pregunta si el mando de la cama tiene juegos', false],
    ['🕰️', 'El reloj de la pared va tres segundos adelantado', false],
    ['☎️', 'Quiere un teléfono de los de rueda', false],
    ['🎤', 'Pide la megafonía para cantar una copla', false],
    ['✨', 'Quiere unos zuecos como los tuyos, pero dorados', false],
    ['💁', 'Busca un enchufe para la plancha del pelo', false],
    ['⚽', 'Quiere ver el partido en el ordenador del control', false],
    ['🖼️', 'Pide un marco dorado para el menú de hoy', false],
    ['📡', 'Propone cambiar el nombre del wifi por un chiste', false],
    ['🛰️', 'Pregunta cuántos canales coge la antena', false],
    ['🐐', 'Hay una cabra suelta por el pasillo', true],
    ['🦜', 'Un loro colado imita todos los timbres', true],
    ['🎺', 'Una charanga entera sale del ascensor', true],
    ['👨‍👩‍👧‍👦', 'Suben veintitrés primos a la vez y sin avisar', true],
    ['🪁', 'Una cometa se ha enredado en todas las lámparas', true],
    ['🎈', 'Los globos de la visita han tapado el control', true],
    ['🎙️', 'Han montado un karaoke en la 12 a las tres', true],
    ['🐑', 'El vecino del pueblo ha venido con el rebaño', true],
    ['🏊', 'Están inflando una piscina en la habitación', true],
    ['🛶', 'Alguien ha metido una canoa en el ascensor', true],
    ['🚚', 'Una familia sube su sofá por las escaleras', true],
    ['🐹', 'Se ha escapado el hámster de la visita', true],
    ['🎪', 'Montan una carpa en plena sala de espera', true],
    ['🛴', 'Carrera de patinetes entre cuñados en el pasillo', true],
    ['🐸', 'La caja de ranas del nieto ha aparecido vacía', true],
    ['🎻', 'La tuna ha encontrado la puerta de la planta', true],
    ['🧼', 'La máquina de burbujas ha inundado el pasillo', true],
    ['🐴', 'Alguien ha aparcado un poni en recepción', true],
    ['🎳', 'Han montado una bolera con botellas en el pasillo', true],
    ['🪟', 'Quiere una habitación con vistas al mar. En Madrid', false],
    ['📰', 'La revista de la sala es de hace nueve años', false],
    ['🧩', 'Al puzle de la sala le falta una pieza', false],
    ['🪴', 'Pregunta quién le riega los geranios de casa', false],
    ['🎨', 'El cuadro de la pared no le combina con la bata', false],
    ['🐦', 'Un pájaro canta fuera y desafina', false],
    ['✏️', 'Alguien ya ha rellenado el crucigrama', false],
    ['🩴', 'Se ha traído las zapatillas que no le gustan', false],
    ['🧶', 'Se ofrece a tejerle un gorro al fonendo', false],
    ['♟️', 'Busca rival para una partida de ajedrez', false],
    ['⛱️', 'Ha traído tumbona y sombrilla a la sala de espera', false],
    ['🧳', 'Ha traído cuatro maletas y no encuentra el peine', false],
    ['🚪', 'Quiere que la puerta chirríe en otro tono', false],
    ['💐', 'Sus flores son más pequeñas que las del vecino', false],
    ['🐈', 'Pregunta si su gato puede venir de visita el martes', false],
    ['🎩', 'Pide un perchero solo para su sombrero', false],
    ['🃏', 'Su cuñado hace trampas al cinquillo', false],
    ['👪', 'Repite la foto familiar: ha salido con ojos cerrados', false],
    ['🛎️', 'Ha llamado para comprobar que el timbre funciona', false],
    ['📅', 'Han cambiado la planilla sin avisar a nadie', true],
    ['🏖️', 'Te han movido las vacaciones a noviembre', true],
    ['🎄', 'Sorteo de quién trabaja en Nochebuena: ya', true],
    ['📞', 'Llama la supervisora en tu día libre', true],
    ['🐺', 'Luna llena, viernes y puente. Todo a la vez', true],
    ['🧮', 'Faltan dos para el turno y tú cuentas como tres', true],
    ['🔁', 'Quien te cambiaba el turno se ha echado atrás', true],
    ['🥳', 'La fiesta sorpresa es ya y la homenajeada entra', true],
    ['🚷', 'La puerta del control se ha cerrado contigo fuera', true],
    ['🌙', 'Te han puesto siete noches seguidas', true],
    ['👂', 'Cotilleo gordo en el control y te lo estás perdiendo', true],
    ['⏰', 'Nadie puso la alarma y se acaba tu descanso', true],
    ['🎓', 'El curso obligatorio es mañana y nadie lo sabía', true],
    ['🧙', 'Alguien ha apostado a que hoy no entra nadie', true],
    ['🏃', 'El relevo se escapa sin contar nada de la planta', true],
    ['🙈', 'Has criticado al jefe y lo tienes detrás', true],
    ['✍️', 'Dos personas apuntadas al mismo día libre', true],
    ['😩', 'Reunión sorpresa justo cuando ibas a salir', true],
    ['👍', 'Cuarenta pulgares arriba en el grupo de la planta', false],
    ['🌅', 'Otro «buenos días» con purpurina en el grupo', false],
    ['🖌️', 'Debate: ¿la planilla en azul o en verde?', false],
    ['📊', 'Reunión para decidir cuándo será la reunión', false],
    ['💇', 'Quiere tu opinión sobre su nuevo flequillo', false],
    ['😴', 'Te cuenta con detalle lo que soñó en la siesta', false],
    ['🏝️', 'Enseña las 300 fotos de sus vacaciones', false],
    ['♈', 'Culpa a su horóscopo de haber venido con sueño', false],
    ['🗳️', 'Votación para el color de los globos del cumple', false],
    ['💬', 'Discute en el grupo si la tortilla lleva cebolla', false],
    ['🗓️', 'Pregunta por el puente de dentro de dos años', false],
    ['😤', 'Dice que le han quitado su lado del sofá de descanso', false],
    ['🎧', 'Audio de nueve minutos que empieza por «nada, que»', false],
    ['🌱', 'Propone ponerle nombre a la planta del control', false],
    ['🕵️', 'Investiga quién se fue del grupo en 2019', false],
    ['📜', 'Ensaya su discurso para la cena de Navidad', false],
    ['👕', 'Propone camisetas a juego para el turno de tarde', false],
    ['🥱', 'Bosteza y exige saber quién se lo ha pegado', false],
    ['🏆', 'Reclama el premio a la mejor siesta del mes', false],
    ['🚿', 'La ducha del vestuario sale helada, y tú con champú', true],
    ['🧴', 'Alguien ha gastado tu gel bueno en el vestuario', true],
    ['🧖', 'No queda ni una toalla seca en el vestuario', true],
    ['👻', 'Pasos en el pasillo y estáis todos en el control', true],
    ['🧹', 'Suelo recién fregado y tu café, al otro lado', true],
    ['👷', 'Han empezado obras justo delante de la cafetera', true],
    ['🦟', 'Hay un mosquito en el cuarto de descanso', true],
    ['🛌', 'Te toca descansar en el colchón que se hunde', true],
    ['💥', 'Por fin dormían todos y alguien da un portazo', true],
    ['🐻', 'Los ronquidos de la 8 han despertado a media planta', true],
    ['🌄', 'Vuelves de la noche y la persiana de casa no baja', true],
    ['🚧', 'Obras bajo tu ventana justo al acostarte', true],
    ['🔦', 'Se va la luz del vestuario y tú a medio cambiar', true],
    ['🛑', 'Una cama vacía atascada bloquea todo el pasillo', true],
    ['🦉', 'Las cuatro y toda la planta con ganas de charla', true],
    ['🧣', 'Tu manta de las noches ha cambiado de dueño', true],
    ['💪', 'Cinco camas que mover y ni un celador a la vista', true],
    ['📢', 'Megafonía abierta en pleno cotilleo de madrugada', true],
    ['🧻', 'Se acabó el papel del baño. Lo descubres tarde', true],
    ['🎶', 'Un móvil perdido suena a reguetón cada diez minutos', true],
    ['💤', 'Ha contado 800 ovejas y pide que las recuentes', false],
    ['🌟', 'Pide estrellitas fluorescentes para el techo', false],
    ['🐰', 'Quiere pulsera de ingreso para su conejo de peluche', false],
    ['🎚️', 'Quiere la luz del pasillo en tono atardecer', false],
    ['🌇', 'Solicita retrasar el amanecer media hora', false],
    ['🐓', 'Pide un gallo de verdad como despertador', false],
    ['📖', 'Exige un cuento antes de dormir. Con voces', false],
    ['🐟', 'Son las cuatro y duda si los peces bostezan', false],
    ['🎢', 'Sube y baja la cama para sentirse en la feria', false],
    ['🧵', 'Quiere sus iniciales bordadas en la manta', false],
    ['🦢', 'Quiere la toalla doblada en forma de cisne', false],
    ['❄️', 'Pide que le enfríen el otro lado de la almohada', false],
    ['🎼', 'Dice que los ronquidos del vecino no llevan ritmo', false],
    ['🛁', '¿El baño tiene jacuzzi? Es por organizarse', false],
    ['🗺️', 'Quiere que el celador le narre el trayecto como guía', false],
    ['🐊', 'Hace sombras de animales en la pared y pide público', false],
    ['💃', 'Pide que pasen la fregona a ritmo de vals', false],
    ['🚫', 'Encarga un cartel de «No molestar» con purpurina', false],
    ['🏨', 'Pregunta si hay salida tarde, como en los hoteles', false],
    ['😪', 'Quiere que le despierten para avisarle de que duerme', false],
    ['🍇', 'Casi las doce de Nochevieja y no hay uvas', true],
    ['👽', 'Un extraterrestre pregunta dónde se coge número', false],
    ['🎟️', 'Ha tocado la lotería y nadie encuentra el décimo', true],
    ['🗄️', 'El fantasma del archivo pide cita para dar sustos', false],
    ['🐫', 'Los Reyes han dejado tres camellos en el ascensor', true],
    ['✉️', 'Quiere corregir su carta a los Reyes. Es agosto', false],
    ['🛸', 'Un ovni ha aparcado en la plaza de la supervisora', true],
    ['🎭', 'Su disfraz de croqueta no parece crujiente', false],
    ['🧞', 'Un genio concede deseos y la cola llega a la calle', true],
    ['🔢', 'Pregunta qué número va a salir en la lotería', false],
    ['🎥', 'Un rodaje ha cambiado el control por uno de cartón', true],
    ['🔔', 'Exige repetir las campanadas porque parpadeó', false],
    ['🎅', 'Siete Papás Noel atascan la puerta giratoria', true],
    ['📝', 'Encuesta de 90 preguntas sobre la encuesta anterior', false],
    ['🤖', 'El robot de un inventor se lleva todas las sillas', true],
    ['📄', 'Pide un impreso para poder pedir impresos', false],
    ['🦖', 'Un dinosaurio hinchable ha volcado el papeleo', true],
    ['🔧', 'Viene a patentar una cuchara con retrovisor', false],
    ['🌵', 'Ensaya su papel de cactus para una película', false],
    ['🎁', 'El amigo invisible es hoy y no has comprado nada', true],
    ['🕴️', 'Pide un autógrafo al doble de un famoso', false],
    ['🏟️', 'Cien hinchas celebran la copa dentro del control', true],
    ['🥅', 'Sigue reclamando un penalti de 1987', false],
    ['📑', 'Los cambios de turno firmados, en la trituradora', true],
    ['🎵', 'Está componiendo un villancico a la grapadora', false],
    ['💸', 'Tu nómina ha llegado a nombre de otra persona', true],
    ['🦌', 'Quiere devolver un jersey de renos en ventanilla', false],
    ['🤩', 'Los fans de un cantante han tomado la planta', true],
    ['🙋', 'Pide el comodín del público para elegir asiento', false],
    ['👑', 'Ha llegado el roscón y ya solo queda el haba', true],
    ['🛂', 'Quiere un sello en el pasaporte por haber venido', false],
    ['🍖', 'Sortean el jamón y tu papeleta no aparece', true],
    ['⛄', 'Su muñeco de nieve ha venido sin cita previa', false],
    ['📹', 'Estáis en directo en la tele y nadie lo sabía', true],
    ['🤴', 'Busca a quien le cambie figuritas del roscón', false],
    ['🌲', 'El árbol de Navidad gira solo y arrastra los cables', true],
    ['💭', 'Exige una silla para su amigo imaginario', false],
    ['⌛', 'Una máquina del tiempo ha reiniciado tu turno', true],
    ['📆', 'Viene a renegociar sus propósitos de Año Nuevo', false]
];

// Pacientes de la sala de espera, dibujados a línea como los objetos del fondo.
// Contorno común (styles.css) y rellenos suaves de varios colores.
const SKINS = ['#fbdcc2', '#f0bf98', '#cf9468', '#9a6546'];
const HAIR_COLORS = ['#5b4238', '#a8683f', '#e8b968', '#cfd6d6', '#c9694d'];
const PASTELS = ['#8ec9e0', '#f6cf73', '#f4a59a', '#b9a7e0', '#93d1b4', '#fff6e8'];
const FRINGE = '<path class="hair" d="M32 40c-2-17 7-23 18-23s20 6 18 23c-3-6-7-9-13-10-7 3-17 2-23 10z"/>';
// [detrás de la cabeza, delante]
const HAIR = [
    ['', FRINGE],
    ['<path class="hair" d="M30 62c-4-24-3-46 20-46s24 22 20 46z"/>', '<path class="hair" d="M33 40c1-8 7-12 13-15 5 7 14 7 21 15 1-16-6-23-17-23S31 24 33 40z"/>'],
    ['<circle class="hair" cx="50" cy="13" r="7.500"/>', FRINGE],
    ['', '<path d="M43 25c3-2 7-2 10-1"/>'],
    ['', '<path class="hair" d="M33 39c-6-3-5-10 0-12 0-7 7-10 11-7 4-5 12-3 14 2 7 0 9 6 7 10 3 3 2 6-1 7-2-4-5-6-9-7-4 2-7 1-9-1-4 2-8 3-13 8z"/>']
];
// El bigote solo sale con pelo corto, rizado o sin pelo (nunca con melena o moño)
const MOUSTACHE = '<path class="hair" d="M41.500 49.500c1.500-4 6-4.500 8.500-2 2.500-2.500 7-2 8.500 2-3 1-6 .800-8.500-.700-2.500 1.500-5.500 1.700-8.500.700z" stroke-width="2"/>';
const NO_MOUSTACHE = [1, 2]; // posiciones en HAIR
const FACE_DETAILS = [
    '', '', '',
    '<circle cx="42.500" cy="42" r="5.500"/><circle cx="57.500" cy="42" r="5.500"/>',
    '<g transform="rotate(-24 60 30)"><rect class="plaster" x="52" y="26" width="16" height="7.500" rx="3.700"/></g>',
    MOUSTACHE
];
const CLOTHES = ['<path d="M43 66l7 8 7-8"/>', '<path d="M31 82h38"/>', '<path d="M43 65c2 5 12 5 14 0"/>', '<path d="M50 67v25"/>'];
const oneOf = list => list[Math.floor(Math.random() * list.length)];

function patient() {
    const style = Math.floor(Math.random() * HAIR.length);
    const [hairBack, hairFront] = HAIR[style];
    const detail = oneOf(FACE_DETAILS.filter(item => item !== MOUSTACHE || !NO_MOUSTACHE.includes(style)));
    const colors = `--piel: ${oneOf(SKINS)}; --pelo: ${oneOf(HAIR_COLORS)}; --ropa: ${oneOf(PASTELS)}`;
    return `<svg viewBox="8 3 86 110" aria-hidden="true" style="${colors}">
        <path class="legs" d="M30 100v10M70 100v10"/>
        <rect class="chair" x="24" y="56" width="52" height="40" rx="9"/>
        <g class="arm"><path class="sleeve" d="M65 72c8-4 12-11 13-21l9 1c-1 15-6 25-17 31z"/><circle class="skin" cx="83" cy="45" r="6.500"/></g>
        <path class="shirt" d="M29 95V81c0-11 8-17 21-17s21 6 21 17v14z"/>
        ${oneOf(CLOTHES)}
        ${hairBack}
        <circle class="skin" cx="50" cy="41" r="18"/>
        ${hairFront}
        <path class="eyes" d="M43 42v.010M57 42v.010"/>
        ${detail}
        <path class="calm" d="M46 53h8"/><path class="call" d="M45 50.500h10c0 7-10 7-10 0z"/>
        <path class="happy" d="M43 50c3 6 11 6 14 0"/><path class="angry" d="M44 54c3-4 9-4 12 0M39 35l7 3M61 35l-7 3"/>
        <rect class="chair" x="19" y="92" width="62" height="9" rx="4.500"/>
        <g class="bubble"><circle cx="22" cy="20" r="12"/><path d="M22 14v7M22 26.500v.010"/></g>
    </svg>`;
}

const GAMES = [
    {
        id: 'timbres',
        title: 'Sala de espera',
        help: 'Atiende a quien levante la mano antes de que pierda la paciencia.',
        picture: () => `<div class="seat calling">${patient()}</div>`,
        verdicts: [[0, 'Han pedido la hoja de reclamaciones. Todos.'], [10, 'Sala controlada. Más o menos.'], [18, 'Hasta el de la revista ha sonreído.'], [26, '¿Pero cuántos brazos tienes?']],
        setup(game) {
            const room = game.create('div', 'waiting-room');
            room.innerHTML = '<div class="wall"><span>Sala de espera</span><span class="turn">Turno <b>001</b></span></div><div class="seats"></div>';
            const turnEl = room.querySelector('b');
            let turn = 1;
            const seats = Array.from({ length: 12 }, (_, i) => {
                const seat = document.createElement('button');
                seat.type = 'button';
                seat.className = 'seat';
                seat.setAttribute('aria-label', `Asiento ${i + 1}`);
                seat.innerHTML = patient();
                game.onTap(seat, event => {
                    if (!seat.classList.contains('calling')) return;
                    clearTimeout(seat.timer);
                    seat.className = 'seat attended';
                    turnEl.textContent = String(++turn).padStart(3, '0');
                    game.score(1, event);
                    // Se va contento y se sienta otra persona
                    game.later(() => {
                        seat.className = 'seat';
                        seat.innerHTML = patient();
                        game.animate(seat.firstChild, [{ transform: 'translateY(-14px)', opacity: 0 }, { transform: 'none', opacity: 1 }], 160);
                    }, 420);
                });
                room.lastChild.append(seat);
                return seat;
            });
            const call = () => {
                const seat = oneOf(seats.filter(s => s.className === 'seat'));
                if (seat) {
                    seat.className = 'seat calling';
                    seat.timer = game.later(() => {
                        seat.className = 'seat fed-up';
                        game.later(() => { seat.className = 'seat'; }, 600);
                    }, 1650 - 600 * game.progress);
                }
                game.later(call, 850 - 400 * game.progress);
            };
            call();
        }
    },
    {
        id: 'cafe',
        title: 'Atrapa el café',
        help: 'Toca las tazas antes de que caigan. Las tachadas en rojo son descafeinado: restan.',
        icon: 'taza-color',
        verdicts: [[0, 'Se ha derramado casi todo. Trae la fregona.'], [9, 'Suficiente para abrir un ojo.'], [17, 'Cafeína en niveles óptimos.'], [25, 'La cafetera te pide un autógrafo.']],
        setup(game) {
            game.cups = [];
            const drop = () => {
                const decaf = Math.random() < 0.22;
                const size = between(72, 92);
                const el = game.create('div', decaf ? 'thing cup decaf' : 'thing cup');
                el.innerHTML = drawing(decaf ? 'descafeinado' : 'taza-color');
                // Sin rosa en las tazas buenas: el rojo queda solo para el descafeinado
                if (!decaf) el.style.setProperty('--color-relleno', oneOf(PASTELS.filter(color => color !== '#f4a59a')));
                el.style.width = el.style.height = `${size}px`;
                const cup = { el, size, x: between(4, game.width - size - 4), y: -size, speed: between(150, 210) * (1 + game.progress * 0.9), spin: between(-40, 40), angle: between(-15, 15) };
                game.onTap(el, event => {
                    if (cup.gone) return;
                    cup.gone = true;
                    game.burst(el);
                    game.score(decaf ? -1 : 1, event, decaf ? '¡Descafeinado! −1' : '');
                });
                game.cups.push(cup);
                game.later(drop, 760 - 360 * game.progress);
            };
            drop();
        },
        frame(game, dt) {
            game.cups = game.cups.filter(cup => {
                if (cup.gone) return false;
                cup.y += cup.speed * dt;
                cup.angle += cup.spin * dt;
                cup.el.style.transform = `translate3d(${cup.x}px, ${cup.y}px, 0) rotate(${cup.angle}deg)`;
                if (cup.y < game.height) return true;
                cup.el.remove();
                return false;
            });
        }
    },
    {
        id: 'triaje',
        title: 'Triaje rápido',
        help: 'Decide qué no puede esperar. Con criterio de guardia, claro.',
        icon: 'carpeta',
        verdicts: [[0, 'La sala de espera se ha amotinado.'], [6, 'Orden razonable. Solo han protestado dos.'], [11, 'Criterio impecable, sobre todo con los bombones.'], [16, 'Deberían ponerle tu nombre al protocolo.']],
        setup(game) {
            const card = game.create('div', 'case');
            const row = game.create('div', 'case-actions');
            let deck = [];
            let current;
            const next = () => {
                if (!deck.length) deck = shuffled(TRIAGE_CASES);
                current = deck.pop();
                card.innerHTML = '<span class="case-emoji"></span><p></p>';
                card.firstChild.textContent = current[0];
                card.lastChild.textContent = current[1];
                game.animate(card, [{ transform: 'translateX(40px) rotate(3deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], 180);
            };
            [['Urgente', true], ['Puede esperar', false]].forEach(([label, urgent]) => {
                const button = document.createElement('button');
                button.type = 'button';
                button.className = urgent ? 'btn case-urgent' : 'btn case-wait';
                button.textContent = label;
                game.onTap(button, event => {
                    const right = current[2] === urgent;
                    game.score(right ? 1 : -1, event, right ? '' : '¡Error! −1');
                    next();
                });
                row.append(button);
            });
            next();
        }
    },
    {
        id: 'pulso',
        title: 'Pulso loco',
        help: 'Toca justo cuando el contorno encaje con el corazón. Cada vez va más rápido.',
        icon: 'corazon',
        verdicts: [[0, 'El monitor ha pedido un técnico.'], [8, 'Ritmo irregular, pero con mucho estilo.'], [15, 'Pulso de cirujano.'], [21, 'Eres un metrónomo con zuecos.']],
        setup(game) {
            const heart = game.create('div', 'beat-heart');
            heart.innerHTML = drawing('corazon');
            const ring = game.create('div', 'beat-ring');
            ring.innerHTML = drawing('corazon');
            const label = game.create('p', 'beat-label');
            Object.assign(game, { heart, ring, phase: 0, used: false, usedLast: true });
            game.onTap(game.stage, event => {
                // phase va de 0 a 1; el contorno encaja con el corazón en 1 (y justo al empezar el siguiente)
                const early = game.phase > 0.5;
                const miss = early ? 1 - game.phase : game.phase;
                const alreadyHit = early ? game.used : game.usedLast;
                if (alreadyHit) return;
                if (early) game.used = true;
                else game.usedLast = true;
                const hit = miss < 0.17;
                label.textContent = hit ? (miss < 0.07 ? '¡Clavado!' : '¡Bien!') : early ? 'Muy pronto' : 'Muy tarde';
                game.animate(heart, [{ scale: 1 }, { scale: hit ? 1.25 : 0.9 }, { scale: 1 }], 180);
                if (hit) game.score(1, event);
            });
        },
        frame(game, dt) {
            game.phase += dt * 1000 / (1050 - 480 * game.progress);
            if (game.phase >= 1) {
                game.phase -= 1;
                game.usedLast = game.used;
                game.used = false;
                // El corazón late al encajar: marca el momento exacto
                game.animate(game.heart, [{ scale: 1 }, { scale: 1.12 }, { scale: 1 }], 200);
            }
            game.ring.style.transform = `scale(${2.5 - 1.5 * game.phase})`;
            game.ring.style.opacity = 0.25 + game.phase * 0.75;
        }
    },
    {
        id: 'guantes',
        title: 'Revienta guantes',
        help: 'Cuando se ponen rosas valen el triple. Si esperas demasiado, se escapan.',
        icon: 'guante',
        verdicts: [[0, 'Los guantes siguen de fiesta.'], [18, 'Buen ruido. Ya han mirado desde el pasillo.'], [32, 'Has dejado la planta sin talla M.'], [46, 'Suministros quiere hablar contigo.']],
        setup(game) {
            game.gloves = [];
            const inflate = () => {
                const max = Math.min(118, game.width * 0.34);
                // Busca un hueco que no tape a otro guante
                let spot;
                for (let i = 0; i < 12; i++) {
                    spot = { x: between(max / 2, game.width - max / 2), y: between(max / 2 + 10, game.height - max / 2) };
                    if (game.gloves.every(g => Math.hypot(g.x - spot.x, g.y - spot.y) > max * 0.85)) break;
                }
                const el = game.create('div', 'thing glove');
                el.innerHTML = drawing('guante');
                const color = oneOf(PASTELS.filter(pastel => pastel !== '#f4a59a')); // el rosa avisa de que está a punto
                el.style.setProperty('--color', color);
                el.style.width = el.style.height = `${max}px`;
                const glove = { el, max, ...spot, age: 0, life: between(1.5, 2.1) * (1 - game.progress * 0.35), tilt: between(-18, 18) };
                game.onTap(el, event => {
                    if (glove.gone) return;
                    glove.gone = true;
                    const points = glove.age < glove.life * 0.45 ? 1 : glove.age < glove.life * 0.8 ? 2 : 3;
                    game.burst(el);
                    // Trozos de látex por los aires
                    for (let i = 0; i < 5 + points * 2; i++) {
                        const scrap = game.create('i', 'scrap');
                        const angle = between(0, Math.PI * 2);
                        const reach = between(40, 75 + points * 22);
                        const size = between(8, 20);
                        scrap.style.cssText = `width:${size}px;height:${size * between(0.5, 1)}px;--color:${color}`;
                        scrap.classList.toggle('ripe', el.classList.contains('ripe'));
                        game.animate(scrap, [
                            { transform: `translate(${glove.x}px, ${glove.y}px) rotate(0deg)`, opacity: 1 },
                            { transform: `translate(${glove.x + Math.cos(angle) * reach}px, ${glove.y + Math.sin(angle) * reach + 30}px) rotate(${between(-400, 400)}deg)`, opacity: 0 }
                        ], between(380, 620)).onfinish = () => scrap.remove();
                    }
                    game.score(points, event, points === 3 ? '¡PUM! +3' : '');
                });
                game.gloves.push(glove);
                game.later(inflate, 780 - 330 * game.progress);
            };
            inflate();
        },
        frame(game, dt) {
            game.gloves = game.gloves.filter(glove => {
                if (glove.gone) return false;
                glove.age += dt;
                const grown = Math.min(1, glove.age / glove.life);
                const escaping = Math.max(0, glove.age - glove.life);
                if (escaping) glove.gone = true;
                glove.el.classList.toggle('ripe', grown >= 0.8); // rosa: vale 3 puntos
                const wobble = grown > 0.8 ? Math.sin(glove.age * 45) * 4 : 0;
                glove.el.style.transform = `translate3d(${glove.x - glove.max / 2}px, ${glove.y - glove.max / 2}px, 0) rotate(${glove.tilt + wobble}deg) scale(${0.42 + 0.58 * grown})`;
                if (!glove.gone) return true;
                const from = glove.el.style.transform;
                game.animate(glove.el, [{ transform: from }, { transform: `translate3d(${glove.x}px, ${-glove.max * 2}px, 0) rotate(200deg) scale(0.5)` }], 500, 'ease-in')
                    .onfinish = () => glove.el.remove();
                return false;
            });
        }
    }
];

function setupGames() {
    const byId = id => document.getElementById(id);
    const panel = byId('game-panel');
    const stage = byId('game-stage');
    const cover = byId('game-cover');
    const scoreEl = byId('game-score');
    const barEl = byId('game-bar');
    const startBtn = byId('game-start');
    const nextBtn = byId('game-next');
    const openBtn = byId('btn-play');
    let deck = [];
    let spec;
    let game = null;

    function readRecords() {
        try {
            return JSON.parse(localStorage.getItem('guardia_records')) || {};
        } catch {
            return {};
        }
    }

    // Pantalla de presentación o de resultado, encima de la zona de juego
    function showCover({ title, text, note, points, start }) {
        byId('game-icon').innerHTML = points !== undefined ? '' : spec.picture ? spec.picture() : drawing(spec.icon);
        byId('game-result').textContent = points === undefined ? '' : points;
        byId('game-title').textContent = title;
        byId('game-text').textContent = text;
        byId('game-note').textContent = note;
        startBtn.textContent = start;
        cover.hidden = false;
    }

    function pickGame() {
        if (!deck.length) {
            deck = shuffled(GAMES);
            if (deck[deck.length - 1] === spec) deck.reverse(); // nunca dos veces seguidas
        }
        spec = deck.pop();
        stage.dataset.game = spec.id;
        clearStage();
        scoreEl.textContent = 0;
        barEl.style.transform = 'none';
        const best = readRecords()[spec.id];
        showCover({ title: spec.title, text: spec.help, note: best ? `Tu récord: ${best}` : '', start: 'Empezar' });
    }

    function clearStage() {
        [...stage.children].forEach(child => {
            if (child !== cover) child.remove();
        });
    }

    function stop() {
        if (!game) return;
        game.timers.forEach(clearTimeout);
        cancelAnimationFrame(game.raf);
        game = null;
    }

    function start() {
        stop();
        clearStage();
        cover.hidden = true;
        const box = stage.getBoundingClientRect();
        const current = {
            stage,
            width: box.width,
            height: box.height,
            progress: 0,
            points: 0,
            timers: [],
            create(tag, className) {
                const el = document.createElement(tag);
                el.className = className;
                stage.append(el);
                return el;
            },
            later(fn, ms) {
                const id = setTimeout(() => game === current && fn(), ms);
                current.timers.push(id);
                return id;
            },
            // Responde al apoyar el dedo, sin esperar a levantarlo; con teclado, al pulsar
            onTap(el, fn) {
                const run = event => game === current && fn(event);
                el.addEventListener('pointerdown', run, { signal: current.off.signal });
                el.addEventListener('click', event => event.detail === 0 && run(event), { signal: current.off.signal });
            },
            off: new AbortController(),
            animate(el, frames, duration, easing = 'ease-out') {
                return el.animate(frames, { duration, easing, fill: 'forwards' });
            },
            burst(el) {
                const from = el.style.transform;
                el.style.pointerEvents = 'none';
                current.animate(el, [{ transform: from, opacity: 1 }, { transform: `${from} scale(1.5)`, opacity: 0 }], 160)
                    .onfinish = () => el.remove();
            },
            score(points, event, text) {
                current.points = Math.max(0, current.points + points);
                scoreEl.textContent = current.points;
                current.animate(scoreEl, [{ scale: 1.35 }, { scale: 1 }], 200);
                const x = event.clientX ? event.clientX - box.left : box.width / 2;
                const y = event.clientY ? event.clientY - box.top : box.height / 2;
                const label = current.create('span', points > 0 ? 'float' : 'float bad');
                label.textContent = text || `+${points}`;
                current.animate(label, [
                    { transform: `translate(${x}px, ${y - 30}px) translateX(-50%)`, opacity: 1 },
                    { transform: `translate(${x}px, ${y - 95}px) translateX(-50%)`, opacity: 0 }
                ], 650).onfinish = () => label.remove();
            }
        };
        game = current;
        scoreEl.textContent = 0;
        spec.setup(current);

        const startedAt = performance.now();
        let last = startedAt;
        const loop = now => {
            if (game !== current) return;
            current.progress = Math.min(1, Math.max(0, (now - startedAt) / GAME_MS));
            barEl.style.transform = `scaleX(${1 - current.progress})`;
            if (current.progress >= 1) return finish();
            const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
            last = now;
            if (spec.frame) spec.frame(current, dt);
            current.raf = requestAnimationFrame(loop);
        };
        current.raf = requestAnimationFrame(loop);
    }

    function finish() {
        const points = game.points;
        game.off.abort();
        stop();
        clearStage();
        const records = readRecords();
        const best = records[spec.id] || 0;
        const isRecord = points > best;
        if (isRecord) localStorage.setItem('guardia_records', JSON.stringify({ ...records, [spec.id]: points }));
        const verdict = spec.verdicts.filter(([min]) => points >= min).pop()[1];
        showCover({ title: verdict, text: '', note: isRecord ? '¡Récord nuevo!' : `Tu récord: ${best}`, points, start: 'Otra vez' });
        // Evita que el último toque del juego pulse un botón sin querer
        cover.inert = true;
        setTimeout(() => { cover.inert = false; }, 500);
    }

    function close() {
        if (game) game.off.abort();
        stop();
        panel.classList.add('hidden');
        openBtn.focus({ preventScroll: true });
    }

    openBtn.addEventListener('click', () => {
        pickGame();
        panel.classList.remove('hidden');
    });
    startBtn.addEventListener('click', start);
    nextBtn.addEventListener('click', pickGame);
    byId('game-close').addEventListener('click', close);
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !panel.classList.contains('hidden')) close();
    });
}

setupGames();
