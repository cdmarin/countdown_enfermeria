/**
 * CONFIGURACIÓN POR DEFECTO
 * =========================
 * Puedes modificar esta variable a mano para establecer la fecha y hora de finalización
 * por defecto en formato ISO: YYYY-MM-DDTHH:MM:SS
 * El inicio de la guardia se calculará automáticamente 24 horas antes.
 */
const DEFAULT_END   = "2026-12-27T15:00:00";

// Banco de frases motivacionales de enfermería (50 opciones por cada rango de 4 horas y fin de guardia)
const PHRASES = [
    // Bloque 1: Horas 0 a 4 (Inicio de la Guardia)
    [
        { text: "¡Empezamos con energía! Tu sonrisa cura más que cualquier medicina. 🩺✨", emoji: "🩺" },
        { text: "Guardia iniciada. Pacientes listos, bolis listos... ¡y tú lista para brillar! 💪🏥", emoji: "🏥" },
        { text: "Café en mano y estetoscopio al cuello. ¡A por la guardia! ☕🩺", emoji: "☕" },
        { text: "Que esta guardia sea tranquila, rápida y llena de cafés calentitos. 🍀☕", emoji: "🍀" },
        { text: "¡A por las primeras horas! El hospital tiene suerte de tenerte hoy al mando. 🏨✨", emoji: "🏨" },
        { text: "Energía al 100% y lista para cuidar. ¡Eres increíble! 💪🌟", emoji: "💪" },
        { text: "¡Primeros timbres bajo control! Esto no es nada para una superheroína como tú. 🩺🏃‍♀️", emoji: "🩺" },
        { text: "Que tu turno sea tan leve y brillante como tu propia sonrisa. ✨😊", emoji: "✨" },
        { text: "Empieza el viaje de 24 horas. ¡Mucha fuerza en este arranque! 🚀🏥", emoji: "🚀" },
        { text: "Acuérdate de respirar hondo y tomar agua desde el principio. 💧✨", emoji: "💧" },
        { text: "¡Estetoscopio listo y corazón contento! Que tengas un inicio excelente. 🌟🩺", emoji: "🌟" },
        { text: "El primer café de la guardia sabe a superación. ¡Tú puedes con todo! ☕💪", emoji: "☕" },
        { text: "¡A por el día con fuerza! La mejor enfermera ya está en su puesto. 🩺🥇", emoji: "🩺" },
        { text: "Con tu empatía y tu profesionalidad, esta guardia será pan comido. 🍞🏥", emoji: "🍞" },
        { text: "Que el turno empiece suave y siga igual de bien hasta el final. 🍀✨", emoji: "🍀" },
        { text: "Uniforme impecable, zuecos cómodos y corazón listo para darlo todo. 👟👏", emoji: "👟" },
        { text: "Primeras medicaciones organizadas con la precisión de una experta. ¡Grande! 💊✨", emoji: "💊" },
        { text: "Que la tranquilidad reine en planta durante estas primeras horas. 🕊️🏥", emoji: "🕊️" },
        { text: "Cada inicio de guardia es una nueva oportunidad para marcar la diferencia. 🌟🩺", emoji: "🌟" },
        { text: "¡Primer relevo completado con éxito! Ahora a llevar el timón con orgullo. ⚓👩‍⚕️", emoji: "👩‍⚕️" },
        { text: "Tu vocación ilumina todo el servicio desde el minuto uno. ¡A por todas! 💡🌿", emoji: "💡" },
        { text: "Carro de curas preparado y mente enfocada. ¡Nadie lo hace mejor que tú! 🛒🩹", emoji: "🛒" },
        { text: "Inicias el turno con la mejor actitud y esa calidez tan tuya. ¡Mucho éxito! 🌻🩺", emoji: "🌻" },
        { text: "Confía en tu enorme talento; estas primeras 4 horas pasarán volando. ⏳💫", emoji: "⏳" },
        { text: "¡Bienvenida a la guardia! Eres el ángel de la guarda de cada paciente hoy. 👼🏥", emoji: "👼" },
        { text: "Bolis en el bolsillo: cuatro. Bolis que volverán a casa contigo: ya veremos. 🖊️😂", emoji: "🖊️" },
        { text: "Hoy hay gente que va a tener un día mejor solo porque te ha tocado a ti. 💪", emoji: "💪" },
        { text: "Coleta bien hecha, reloj en su sitio y esa mirada de «venga, vamos». 💁‍♀️⌚", emoji: "💁‍♀️" },
        { text: "Regla número uno de la guardia: nadie pronuncia la palabra «tranquila». 🤐🍀", emoji: "🤐" },
        { text: "Todo lo grande empieza por una primera ronda. La tuya ya está en marcha. 👣✨", emoji: "👣" },
        { text: "Ojalá hoy los ordenadores vayan rápidos y las impresoras no se atasquen. 🖨️🙏", emoji: "🖨️" },
        { text: "Que el carro no chirríe, que el tensiómetro tenga pila y que el día te sonría. 🛒😊", emoji: "🛒" },
        { text: "Ya tienes la hoja llena de apuntes que solo entiendes tú. Eso es arte. 📝🎨", emoji: "📝" },
        { text: "Pijama limpio, zuecos puestos y la planta esperando. Allá vamos. 👟🏥", emoji: "👟" },
        { text: "Ni mires el reloj todavía: ve timbre a timbre, que así se hace corto. 🔔🌿", emoji: "🔔" },
        { text: "Menuda suerte tienen tus compañeros de compartir guardia contigo. 👯‍♀️🙌", emoji: "👯‍♀️" },
        { text: "Bolsillos cargados: tijeras, esparadrapo, boli y un poquito de paciencia extra. ✂️🎒", emoji: "✂️" },
        { text: "La guardia es larga, sí, pero tú tienes cuerda para rato. 🧶💪", emoji: "🧶" },
        { text: "Un «buenos días» tuyo en la habitación vale más que abrir la persiana. 🌤️", emoji: "🌤️" },
        { text: "Hoy también vas a hacer mil cosas que nadie apunta y que importan muchísimo. 🌱🍀", emoji: "🌱" },
        { text: "Que encuentres todo en el almacén a la primera. Soñar es gratis. 📦😄", emoji: "📦" },
        { text: "Empiezas de cero, pero con toda tu experiencia en la mochila. 🎒🌟", emoji: "🎒" },
        { text: "Un vistazo a la planta, un plan en la cabeza y a rodar. 🗺️👣", emoji: "🗺️" },
        { text: "Guantes de tu talla en todas las cajas: ese es mi deseo para hoy. 🧤🌠", emoji: "🧤" },
        { text: "Sin prisa y con buena letra. Bueno, con la letra que salga. ✍️😅", emoji: "✍️" },
        { text: "El teléfono del control ya sabe que hoy estás tú. Por eso suena tanto. ☎️😜", emoji: "☎️" },
        { text: "Esta guardia no sabe con quién se ha metido. 😏🔥", emoji: "😏" },
        { text: "Aunque ahora parezca un mundo, has terminado todas las guardias que has empezado. 🗓️✨", emoji: "🗓️" },
        { text: "Dedica un segundo a acordarte de lo buena que eres en lo tuyo. Ya, sigue. 😌💫", emoji: "😌" },
        { text: "Arranca la cuenta atrás: desde aquí, todo lo que hagas resta horas. ⏲️🙌", emoji: "⏲️" }
    ],
    // Bloque 2: Horas 4 a 8 (Mañana/Tarde - Avance)
    [
        { text: "El ritmo no para, pero tú eres más fuerte. ¡Lo estás haciendo increíble! 🩹", emoji: "🩹" },
        { text: "Un pinchazo por aquí, una cura por allá... ¡Tu dedicación es de otro planeta! 🪐✨", emoji: "🪐" },
        { text: "El turno avanza y tú sigues con esa paciencia de oro. ¡Sigue así! 🌟", emoji: "🌟" },
        { text: "Paso a paso, ya te has adaptado al ritmo. ¡La mejor enfermera del mundo! 🩺🥇", emoji: "🥇" },
        { text: "Ánimo con los ingresos y las curas. ¡Tú puedes con todo lo que te echen! 💪👏", emoji: "💪" },
        { text: "El primer cuarto ya es historia. ¡Sigue así, campeona! 📈🏃‍♀️", emoji: "📈" },
        { text: "Tu simpatía es el mejor analgésico para tus pacientes. 😊💊", emoji: "😊" },
        { text: "Haciendo fácil lo difícil, como siempre. ¡Qué gran enfermera eres! 🩺🌟", emoji: "🩺" },
        { text: "Las horas van pasando y tú sigues brillando en los pasillos. ✨🏥", emoji: "✨" },
        { text: "¡Ya llevas unas cuantas horas salvando el día! Buen trabajo. 🏆🩺", emoji: "🏆" },
        { text: "No hay vena que se te resista ni cura que no dejes perfecta. 🩹💉", emoji: "🩹" },
        { text: "¡Un pasito más dado! Tu esfuerzo de hoy vale oro. 🥇✨", emoji: "🥇" },
        { text: "El turno sigue su curso, pero con tu actitud todo es más fácil. 😎🏥", emoji: "😎" },
        { text: "Recuerda que cada hora que pasa es una hora menos para volver a casa. 🏠🌿", emoji: "🏠" },
        { text: "Sigue repartiendo esa magia que tienes para cuidar a los demás. 🩺🪄", emoji: "🪄" },
        { text: "Canalizando vías como una auténtica maestra. ¡No hay vena difícil para ti! 🎯💉", emoji: "🎯" },
        { text: "Tus palabras tranquilizan tanto como tus cuidados. 🗣️🌿", emoji: "🌿" },
        { text: "El ajetreo de la mañana no puede contigo: tu serenidad es contagiosa. 🧘‍♀️🏥", emoji: "🧘‍♀️" },
        { text: "Poco a poco sumando horas de gran labor. ¡Vas a muy buen ritmo! ⏱️💪", emoji: "⏱️" },
        { text: "Sueros colgados, tratamientos al día y tú impecable en cada detalle. 💧📋", emoji: "📋" },
        { text: "Tómate un respiro entre paciente y paciente, te mereces ese pequeño sorbo de café. ☕🌿", emoji: "☕" },
        { text: "Los pasillos del hospital se llenan de calma cuando tú estás de turno. 🕊️✨", emoji: "🕊️" },
        { text: "Tu rapidez resolviendo imprevistos es digna de admiración. ¡Sigue brillando! ⚡🩺", emoji: "⚡" },
        { text: "Avanzando con paso firme y seguro hacia la mitad del camino. ¡Bravo! 🐾💪", emoji: "🐾" },
        { text: "La ternura con la que tratas a cada persona hace del mundo un lugar mejor. 🌺🤗", emoji: "🌺" },
        { text: "Seguro que ya has andado medio Camino de Santiago sin salir de la planta. 🥾😅", emoji: "🥾" },
        { text: "Las primeras horas ya están guardadas en el cajón. A por las siguientes. 🗄️✨", emoji: "🗄️" },
        { text: "Si hoy te han pedido la contraseña del wifi, cuenta como cuidado integral. 📶😂", emoji: "📶" },
        { text: "Esa vía que ha entrado a la primera merecía una ovación del pasillo entero. 👏💉", emoji: "👏" },
        { text: "Vas a buen ritmo: ni corriendo ni parada, a tu manera, que es la buena. 🎶👟", emoji: "🎶" },
        { text: "¿Cuántas veces te han llamado «señorita» hoy? Y tú, ni un mal gesto. 😇", emoji: "😇" },
        { text: "Hay sonrisas en esa planta que llevan tu firma. 🖋️😊", emoji: "🖋️" },
        { text: "Los familiares preguntan, el teléfono suena y tú llegas a todo. No sé cómo. ☎️🐙", emoji: "☎️" },
        { text: "Que el carro ruede recto y todos los cajones estén repuestos. 🛒👌", emoji: "🛒" },
        { text: "Ya le has cogido el pulso a la guardia. Nunca mejor dicho. 🙌😏", emoji: "🙌" },
        { text: "Que la comida te pille sentada y, a poder ser, todavía caliente. 🍲🤞", emoji: "🍲" },
        { text: "Tu boli bueno sigue desaparecido, pero tu buen humor no lo pierde nadie. 🖊️🔎", emoji: "🖊️" },
        { text: "Lo que en una guardia llaman «lo normal» tiene muchísimo mérito. 👏", emoji: "👏" },
        { text: "Un vistazo tuyo y ya sabes quién necesita qué. Eso no viene en los manuales. 👀📚", emoji: "👀" },
        { text: "Aquí tienes un minuto de aplausos silenciosos. Que hay gente descansando. 🤫👏", emoji: "🤫" },
        { text: "Entre goteros y papeleo, un sorbo de agua también cuenta como tarea. 💧📋", emoji: "💧" },
        { text: "Cada timbre atendido es un granito de arena menos en el reloj. ⌛🔔", emoji: "⌛" },
        { text: "Que no se te acumulen los registros ni se te cuelgue el programa. 💻🍀", emoji: "💻" },
        { text: "Has subido, bajado, vuelto y vuelto a ir. Tus zuecos piden un aumento. 👟💸", emoji: "👟" },
        { text: "Contigo hasta el esparadrapo se despega con cariño. 🩹🥹", emoji: "🩹" },
        { text: "Esta guardia va cogiendo forma, y tiene muy buena pinta. 🧩👌", emoji: "🧩" },
        { text: "Si hubiera medallas por encontrar una silla de ruedas libre, tendrías varias. 🥇♿", emoji: "🥇" },
        { text: "Eres esa cara conocida que tranquiliza en un sitio donde todo es nuevo. 🌼", emoji: "🌼" },
        { text: "Una cosa detrás de otra. Así es como lo haces parecer tan fácil. 🪜✨", emoji: "🪜" },
        { text: "Sigues siendo la misma del primer minuto, solo que con más pasos encima. 👣😄", emoji: "👣" }
    ],
    // Bloque 3: Horas 8 a 12 (Tarde - Ecuador)
    [
        { text: "¡Mitad del camino superada! Momento de respirar, estirar las piernas y comer algo. 🍕🥤", emoji: "🍕" },
        { text: "Tu empatía marca la diferencia hoy para mucha gente. 🌟🏥", emoji: "🌟" },
        { text: "Ya hemos cruzado la mitad del turno. ¡Recarga pilas que el final está más cerca! ⚡", emoji: "⚡" },
        { text: "¡Llegamos al ecuador de la guardia! Un pasito más y cuesta abajo. 🏔️👣", emoji: "🏔️" },
        { text: "Respira hondo, hidrátate y descansa cuando puedas. ¡Te lo estás ganando! 💧🍏", emoji: "💧" },
        { text: "¡Cerca de la mitad! Aprovecha para picar algo y recuperar fuerzas. 🍎🍫", emoji: "🍎" },
        { text: "El tiempo vuela cuando haces lo que te gusta. ¡Mucho ánimo con esta tarde! ✈️🍀", emoji: "✈️" },
        { text: "Has superado un montón de retos hoy. ¡Eres una máquina de cuidar! 🩺🤖", emoji: "🩺" },
        { text: "Buen momento para estirar la espalda y coger energía. 🤸‍♀️⚡", emoji: "⚡" },
        { text: "¡El ecuador del turno ya está a la vista! Mantén esa energía tan bonita. 🌟💪", emoji: "🌟" },
        { text: "Tus pacientes agradecen cada segundo de tu dedicación. ¡Se nota el trabajo! ✨🏥", emoji: "✨" },
        { text: "Un café rápido para celebrar que ya va quedando menos. ☕🍰", emoji: "☕" },
        { text: "Mitad hecha, mitad por delante. ¡Tú puedes con la segunda parte sin despeinarte! 💁‍♀️🩺", emoji: "💁‍♀️" },
        { text: "¡La cima de la guardia ya ha sido conquistada! Ahora toca bajar. ⛰️🚶‍♀️", emoji: "⛰️" },
        { text: "Que la energía no decaiga en esta tarde de hospital. ¡Ánimo! 💪🏥", emoji: "💪" },
        { text: "¡12 horas en el bolsillo! La mitad más dura ya ha quedado atrás. 🎒🎉", emoji: "🎒" },
        { text: "No olvides sentarte unos minutos a comer bien y desconectar la mente. 🥗🥪", emoji: "🥗" },
        { text: "El ecuador de la guardia superado con honores. ¡Qué profesionalidad la tuya! 🎖️👏", emoji: "🎖️" },
        { text: "A partir de aquí, cada minuto que pasa te acerca a tu merecido descanso. ⏳🏡", emoji: "🏡" },
        { text: "Tu sonrisa sigue intacta tras horas de intenso trabajo. ¡Eres admirable! 😊🌟", emoji: "😊" },
        { text: "Si el cansancio asoma, piensa en lo mucho que estás ayudando hoy. 🌻🩺", emoji: "🌻" },
        { text: "Recarga tu botella de agua y estira la espalda; te estás ganando el cielo. 💧🤸‍♀️", emoji: "🤸‍♀️" },
        { text: "Tarde productiva y llena de cuidados impecables. ¡Orgullo total! 🌟📋", emoji: "🌟" },
        { text: "Media guardia completada: el marcador ya corre a tu favor. ⏱️🏃‍♀️", emoji: "⏱️" },
        { text: "¡Cuesta abajo desde ahora! La segunda parte será más rápida y liviana. 🛷✨", emoji: "🛷" },
        { text: "Un tercio de la guardia ya está hecho. Ese ya no te lo quita nadie. 📊💪", emoji: "📊" },
        { text: "La primera mitad se va llenando de cosas bien hechas. Todas tuyas. 🧺👏", emoji: "🧺" },
        { text: "Si la merienda trae galletas, que una acabe en tu bolsillo. 🍪😋", emoji: "🍪" },
        { text: "Vas camino del ecuador con paso firme y zuecos con mucha historia. 🧭👟", emoji: "🧭" },
        { text: "Ese paciente que hoy se ha reído contigo se lo va a contar a toda la familia. 😄💬", emoji: "😄" },
        { text: "A estas alturas ya te sabes la guardia de memoria, camas incluidas. 🧠🛏️", emoji: "🧠" },
        { text: "Lo que se hace bien se nota, aunque nadie lo diga en voz alta. 👀👏", emoji: "👏" },
        { text: "Tu hoja de apuntes ya parece un mapa del tesoro. Y tú sabes leerlo. 🗺️✨", emoji: "🗺️" },
        { text: "Las piernas protestan, pero la cabeza y el corazón siguen en su sitio. 🦵🌿", emoji: "🦵" },
        { text: "Menos rato para la mitad del que había al empezar. Suma y sigue. ➕🙂", emoji: "➕" },
        { text: "Que el ascensor llegue pronto y venga vacío. Pequeños lujos de hospital. 🛗✨", emoji: "🛗" },
        { text: "Has hecho ya tantas cosas hoy que mañana no te acordarás ni de la mitad. 😅📋", emoji: "😅" },
        { text: "Hay personas que dan luz sin tocar el interruptor. Tú, por ejemplo. 💡😊", emoji: "💡" },
        { text: "Visita tras visita y tú con una silla y una explicación para todos. 🪑💬", emoji: "🪑" },
        { text: "Alguien debería inventar los zuecos con masaje incorporado. 👟💡", emoji: "💡" },
        { text: "Este tramo es el de coger aire: lo llevas muy bien, de verdad. 🌬️💪", emoji: "🌬️" },
        { text: "Tus manos llevan horas trabajando y siguen siendo igual de suaves con todos. 🤲🌸", emoji: "🤲" },
        { text: "Tranquila, que el reloj también está de guardia y no para de trabajar. 🕰️😉", emoji: "🕰️" },
        { text: "Prohibido compararte con nadie: juegas en otra liga. 🏅😎", emoji: "🏅" },
        { text: "El bolsillo del pijama ya es un almacén paralelo. Orgullo de hormiguita. 🐜🎒", emoji: "🐜" },
        { text: "Qué bien se te da estar en tres sitios a la vez. Cuéntame el truco. 🎩🐇", emoji: "🎩" },
        { text: "Una guardia se hace por trocitos, y ya llevas unos cuantos. 🍰🙂", emoji: "🍰" },
        { text: "Esto es para que levantes la vista, sonrías un segundo y sigas. 📱😊", emoji: "📱" },
        { text: "No hay turno partido, doble ni torcido que pueda con tu buen corazón. 🙌", emoji: "🙌" },
        { text: "Alguien se siente menos solo ahora mismo gracias a ti. Casi nada. 🙌", emoji: "🙌" }
    ],
    // Bloque 4: Horas 12 a 16 (Tarde/Noche)
    [
        { text: "El sol se oculta pero tu brillo sigue encendido. ¡Mucho ánimo con la noche! 🌙🩺", emoji: "🌙" },
        { text: "Ya queda menos de la mitad. Buen momento para un café calentito. ☕🌙", emoji: "☕" },
        { text: "El hospital entra en modo nocturno (¡crucemos dedos!) y tú sigues al pie del cañón. 💪✨", emoji: "💪" },
        { text: "Comienza el turno de noche. ¡Que los timbres respeten tus descansos! 🔔🤫", emoji: "🔔" },
        { text: "Las luces bajan, pero tu vocación sigue iluminando los pasillos. 🕯️🩺", emoji: "🕯️" },
        { text: "Pasada la mitad del turno, entramos en las horas más tranquilas. ¡A por ellas! 🌌✨", emoji: "🌌" },
        { text: "El cansancio se nota, pero tu dedicación nunca baja. ¡Qué profesional! 🩺💼", emoji: "🩺" },
        { text: "Que la noche te sea leve, pacífica y sin apenas incidencias. 🍀🌙", emoji: "🍀" },
        { text: "Una ronda más y ya quedará menos para cerrar el día. 🚶‍♀️📝", emoji: "🚶‍♀️" },
        { text: "Tu fuerza en el turno nocturno es admirable. ¡Mucho ánimo, valiente! 💪🌌", emoji: "💪" },
        { text: "La luna te acompaña en tus rondas nocturnas. 🌙🏥", emoji: "🌙" },
        { text: "Que los pacientes duerman plácidamente y te dejen descansar un ratito. 🛌", emoji: "🛌" },
        { text: "¡Entrando en el terreno de la noche! Que fluya el café en vena. ☕💉", emoji: "☕" },
        { text: "Ya has superado más del 60% de la guardia. ¡El final se empieza a ver! 👀✨", emoji: "👀" },
        { text: "¡Mucho ánimo con el cambio de turno y con la noche! 🌙💪", emoji: "🌙" },
        { text: "La noche llega y tus cuidados siguen siendo el mejor refugio para todos. 🌃🛡️", emoji: "🌃" },
        { text: "Poco a poco la planta se va calmando. ¡Que disfrutes de momentos de paz! 🤫🕊️", emoji: "🕊️" },
        { text: "Más de 14 horas de entrega absoluta. ¡Tu fortaleza no tiene límites! 💥💪", emoji: "💥" },
        { text: "Un té caliente o una infusión para templar el cuerpo en esta noche. 🫖🍵", emoji: "🫖" },
        { text: "Silencio en los controles y medicaciones de noche bien pautadas. ¡Gran trabajo! 🌙💊", emoji: "💊" },
        { text: "La cuenta atrás ya está muy avanzada. ¡Solo queda el último tramo de la noche! ⏳✨", emoji: "⏳" },
        { text: "Cuidando en la sombra mientras el mundo duerme; labor de verdaderas heroínas. 🦸‍♀️🌌", emoji: "🦸‍♀️" },
        { text: "Mantener el buen humor con sueño también es un talento. 😄🌙", emoji: "😄" },
        { text: "Revisión de constantes nocturnas superada sin problemas. ¡Todo bajo control! 📋🩺", emoji: "📋" },
        { text: "La noche se hace más corta cuando se trabaja tan bien como tú. 🕯️💫", emoji: "🕯️" },
        { text: "Llevas más hecho de lo que te queda. Lee esto otra vez, que sienta bien. 😌📉", emoji: "😌" },
        { text: "La balanza ya se ha inclinado de tu lado. ⚖️✨", emoji: "⚖️" },
        { text: "Ahora cada minuto que pasa hace más grande tu ventaja. 🏃‍♀️💨", emoji: "🏃‍♀️" },
        { text: "Que el control esté en silencio y la silla buena, libre. 🪑🤞", emoji: "🪑" },
        { text: "Linterna en mano y pasos de gata: nadie hace la ronda como tú. 🔦🐈", emoji: "🔦" },
        { text: "Si hay algo rico en el cuarto de estar, espero que te hayan guardado un trozo. 🍫👀", emoji: "🍫" },
        { text: "Toca dar las buenas noches a los demás y seguir en pie. 🌛👟", emoji: "🌛" },
        { text: "Has pasado el ecuador y sigues de buen humor. Eso habría que estudiarlo. 🔬😄", emoji: "🔬" },
        { text: "Una manta bien puesta y una palabra bajita: también eso es cuidar. 🧣🍀", emoji: "🧣" },
        { text: "Las bombas de infusión pitan, pero tú tienes más paciencia que pilas ellas. 🔋😏", emoji: "🔋" },
        { text: "Media guardia y pico a la espalda, y qué espalda tan valiente. 🎒💪", emoji: "🎒" },
        { text: "Hay quien cuenta ovejas; tú cuentas camas. Y todas bien cuidadas. 🐑🛏️", emoji: "🐑" },
        { text: "Seguro que tu moño ha vivido ya tres vidas en esta guardia. 💇‍♀️😂", emoji: "💇‍♀️" },
        { text: "Lo de antes ya pasó. Lo que queda es menos y tú sabes cómo se hace. ✨", emoji: "✨" },
        { text: "Que esta noche solo suenen tus zuecos por el pasillo. 👟🌙", emoji: "👟" },
        { text: "Qué tranquilidad da saber que eres tú quien se asoma a la puerta. 🚪🌟", emoji: "🚪" },
        { text: "Más allá de la mitad se respira distinto, ¿a que sí? 🌬️😊", emoji: "🌬️" },
        { text: "La luna ficha contigo, pero se escaquea mucho más. 🌝😜", emoji: "🌝" },
        { text: "Un chascarrillo con las compañeras y esto se lleva de otra manera. 👭😂", emoji: "👭" },
        { text: "Dato objetivo: lo que has hecho ya pesa más que lo que queda. 📊✅", emoji: "📊" },
        { text: "Chaqueta por los hombros y a seguir: estilo de guardia, temporada de noche. 🧥💃", emoji: "🧥" },
        { text: "Ya has doblado la esquina de esta guardia. Ahora se ve la calle entera. 🛣️✨", emoji: "🛣️" },
        { text: "Tus pies han hecho su parte; que ahora les toque un poco de silla. 🦶🪑", emoji: "🦶" },
        { text: "Eres la lucecita del pasillo que hace que todo dé menos miedo. 🏮🌟", emoji: "🏮" },
        { text: "Vas ganando la guardia y ni siquiera has presumido de ello. 🏆🤭", emoji: "🏆" }
    ],
    // Bloque 5: Horas 16 a 20 (Madrugada)
    [
        { text: "Las horas más duras de la madrugada están aquí. ¡Tú puedes con esto y más! 🌌💪", emoji: "🌌" },
        { text: "Si el sueño aprieta, cierra los ojos y piensa en lo cómoda que estará tu cama. 🛌", emoji: "🛌" },
        { text: "Falta muy poco para ver amanecer. ¡Eres una campeona incansable! 🌅🧸", emoji: "🌅" },
        { text: "La noche avanza y el amanecer está a la vuelta de la esquina. ¡Fuerza! 🩺🌙", emoji: "🩺" },
        { text: "Mantén la guardia alta en estas horas tranquilas. ¡Ya casi se ve la luz del día! 🌟🏥", emoji: "🌟" },
        { text: "El silencio de la madrugada te acompaña. ¡Falta muy poco para acabar! 🤫✨", emoji: "🤫" },
        { text: "¡Las horas críticas ya pasaron! Solo queda mantener el rumbo. 🧭💪", emoji: "🧭" },
        { text: "Piensa en el desayuno calentito que te espera al salir. 🥐🥛", emoji: "🥐" },
        { text: "Tu resistencia es legendaria. ¡Enfermera todoterreno! 🚙💪", emoji: "🚙" },
        { text: "Que el sueño no te gane la batalla. ¡Tú eres más fuerte! ☕👁️", emoji: "☕" },
        { text: "El hospital duerme y tú velando por todos. ¡Qué importante es tu labor! 👏🏥", emoji: "👏" },
        { text: "Faltan pocas horas para el relevo. ¡Ya casi rozamos el final! 🤏✨", emoji: "🤏" },
        { text: "Un último esfuerzo en esta madrugada. ¡Estás muy cerca! 💪🌌", emoji: "💪" },
        { text: "Que esta madrugada sea lo más tranquila posible para que puedas descansar algo. 🛌🤫", emoji: "🛌" },
        { text: "Las estrellas brillan y tú en el control de enfermería dando lo mejor. ✨🩺", emoji: "✨" },
        { text: "Aguanta ese bostezo, campeona: ¡las horas más oscuras ya están pasando! 🥱⭐", emoji: "⭐" },
        { text: "El reloj no se detiene y cada tic-tac te acerca al ansiado amanecer. ⏰🌅", emoji: "⏰" },
        { text: "Una pequeña caminata por el pasillo y un vaso de agua fresca para despejarte. 🚶‍♀️💧", emoji: "💧" },
        { text: "¡Superando la barrera del sueño como una auténtica espartana! 🛡️😴", emoji: "🛡️" },
        { text: "Pronto empezarán a clarear los primeros rayos de sol. ¡Falta poquísimo! 🌤️✨", emoji: "🌤️" },
        { text: "El esfuerzo de esta madrugada tendrá su recompensa en un descanso glorioso. 🛌👑", emoji: "👑" },
        { text: "Casi 18 horas superadas. ¡Estás demostrando una resistencia sobrehumana! 🦾🔥", emoji: "🦾" },
        { text: "Visualiza el momento de quitarte los zuecos al llegar a casa... ¡qué delicia! 👟💆‍♀️", emoji: "💆‍♀️" },
        { text: "La calma de las 4 de la mañana te arropa. ¡Ya queda nada para el nuevo día! 🌌🕊️", emoji: "🌌" },
        { text: "Tu vocación es más fuerte que cualquier noche sin dormir. ¡Mucho ánimo! 🌿🩺", emoji: "🌿" },
        { text: "Dos tercios de la guardia ya son pasado. El resto no sabe la que le espera. 😏📊", emoji: "😏" },
        { text: "A estas horas hasta la máquina del pasillo tiene cara de sueño. Tú, no tanta. 🥤😴", emoji: "🥤" },
        { text: "La madrugada tiene su propio ruido: neveras, pitidos y tus pasos. 🌌👣", emoji: "🌌" },
        { text: "Si te has puesto a ordenar el almacén, es que ya eres oficialmente de la noche. 📦🦉", emoji: "📦" },
        { text: "Mientras la ciudad ronca, tú sostienes un trocito de ella. 🏙️💪", emoji: "🏙️" },
        { text: "Un búho te miraría ahora mismo con muchísimo respeto. 🦉🫡", emoji: "🦉" },
        { text: "No hace falta que brilles: con estar ahí ya haces muchísimo. 🕯️🙌", emoji: "🕯️" },
        { text: "Lo difícil no es quedarse despierta, es hacerlo con esa dulzura. 🍯✨", emoji: "🍯" },
        { text: "A estas horas los chistes malos hacen más gracia. Aprovechad. 🤪🌙", emoji: "🤪" },
        { text: "Queda menos de un tercio. Dilo en voz alta, pero bajito, que duermen. 🤫🎉", emoji: "🤫" },
        { text: "La manta del cuarto de descanso no es bonita, pero hoy es alta costura. 🧣👑", emoji: "🧣" },
        { text: "Qué suerte abrir los ojos de noche en un hospital y encontrarte a ti. 🥹🌟", emoji: "🥹" },
        { text: "Tus ojeras de hoy son galones. Llévalas con orgullo. 🎖️😌", emoji: "🎖️" },
        { text: "Una rondita más, una luz que se apaga y otro ratito tachado. 🔦✔️", emoji: "🔦" },
        { text: "Hombros abajo, respira hondo y a por el siguiente ratito. 🌬️🌙", emoji: "🌬️" },
        { text: "El reloj de la pared va lento, pero va. Y siempre a tu favor. 🕰️💪", emoji: "🕰️" },
        { text: "Todo parece más grande de madrugada. También lo valiente que eres. 🌠", emoji: "🌠" },
        { text: "Que las bombas no piten, que el teléfono calle y que haya algo dulce cerca. 🍬🤞", emoji: "🍬" },
        { text: "Ya has hecho lo más largo. Esto es seguir sumando ratitos. 🧮🍀", emoji: "🧮" },
        { text: "Si has leído la misma línea tres veces, bienvenida a la madrugada. 📄😵‍💫", emoji: "📄" },
        { text: "A estas horas casi nadie lo ve, pero el trabajo está ahí y cuenta. 📋🌙", emoji: "📋" },
        { text: "Pasillo en penumbra, pasos suaves y tú al cuidado de todo. 🌃🩺", emoji: "🌃" },
        { text: "El sueño llama a la puerta y tú le dices que vuelva luego. 🚪😴", emoji: "🚪" },
        { text: "Tu cama ya va guardándote el sitio. Es muy leal. 🛏️😊", emoji: "🛏️" },
        { text: "Que esta parte de la noche te trate con la misma ternura que tú a los demás. 🌙🌷", emoji: "🌙" }
    ],
    // Bloque 6: Horas 20 a 24 (Último Tirón)
    [
        { text: "¡Recta final! Ya se huele el café del desayuno y el final de la guardia. 🥐☕", emoji: "🥐" },
        { text: "¡Últimas horas! Ve preparando el relevo y lista para salir volando a casa. 🏃‍♀️🏠", emoji: "🏃‍♀️" },
        { text: "¡La línea de meta está ahí mismo! Un último esfuerzo. 🏁💪", emoji: "🏁" },
        { text: "El último empujón. Deja los informes listos y prepárate para descansar. 📝🛌", emoji: "📝" },
        { text: "¡Despierta el nuevo día y tú has sobrevivido a las 24h! Ya casi estás fuera. 🌅🏥", emoji: "🌅" },
        { text: "Últimos cartuchos de energía. ¡Lo tienes en tus manos! 🔋💪", emoji: "🔋" },
        { text: "¡La luz del sol ya está aquí y la guardia casi terminada! ☀️🏥", emoji: "☀️" },
        { text: "Apunta las últimas constantes y prepárate para desconectar el chip. 📝🩺", emoji: "📝" },
        { text: "¡Qué ganas de cruzar la puerta de salida! Ya no queda nada. 🚪☀️", emoji: "🚪" },
        { text: "Las 24h casi completadas. ¡Toda una gesta heroica! 🏆✨", emoji: "🏆" },
        { text: "Ve guardando el bolígrafo de cuatro colores, ¡la libertad te espera! 🖊️🏃‍♀️", emoji: "🖊️" },
        { text: "Tu cama está llamándote y el despertador ya se apaga. 🛌😴", emoji: "🛌" },
        { text: "El último esfuerzo del turno de mañana. ¡Casi en casita! 🏠✨", emoji: "🏠" },
        { text: "¡Última hora! Pasa el relevo con alegría y a descansar. 👋🏥", emoji: "👋" },
        { text: "¡Se acabó el turno! Enhorabuena por otra guardia superada como una campeona. 🏆🎉🛌", emoji: "🏆" },
        { text: "¡El sol ya brilla con fuerza! Las 24 horas están a punto de culminar. 🌞🎈", emoji: "🌞" },
        { text: "Ordena los apósitos, cierra evolutivos y saborea este final de guardia. 📂🩺", emoji: "📂" },
        { text: "¡A solo un paso de la línea de meta! Has hecho un trabajo colosal hoy. 🏁🌟", emoji: "🏁" },
        { text: "El relevo de la mañana está llegando con sus caras descansadas. ¡Te toca salir! 🚪👋", emoji: "🚪" },
        { text: "Últimas analíticas entregadas y parte de guardia redactado. ¡Impecable! 📑💉", emoji: "📑" },
        { text: "Siente el alivio de haber cuidado tan bien a todos tus pacientes. ¡Gran trabajo! 💐🌟", emoji: "💐" },
        { text: "¡Cuestión de minutos! Guarda tus tijeras y tu esparadrapo en el bolsillo. ✂️🩹", emoji: "✂️" },
        { text: "La satisfacción del deber cumplido tras 24h intensas no te la quita nadie. 🥇✨", emoji: "🥇" },
        { text: "Vete despidiendo de los compañeros; tu merecido descanso comienza ya. 🤝😊", emoji: "🤝" },
        { text: "¡Últimos segundos de guardia! Gracias de corazón por darlo todo. ⏳👏", emoji: "⏳" },
        { text: "Más de veinte horas a tus espaldas. Se dice pronto y se hace a tu manera. 😮‍💨💪", emoji: "😮‍💨" },
        { text: "Lo que queda ya cabe en una sola mano. ✋✨", emoji: "✋" },
        { text: "Tus zuecos han pedido el finiquito, pero aguantan por ti. 👟😂", emoji: "👟" },
        { text: "Empieza a buscar los bolis que has prestado. Suerte con eso. 🖊️🕵️‍♀️", emoji: "🖊️" },
        { text: "Queda la última página de esta guardia, y la escribes tú. 📖✍️", emoji: "📖" },
        { text: "Al relevo le vas a dejar todo tan claro que solo le faltará un lazo. 🎀📋", emoji: "🎀" },
        { text: "A estas alturas funcionas con cariño y piloto automático. Y funciona. 🛩️🌿", emoji: "🛩️" },
        { text: "Menos de cuatro horas. Lo que dura una película larga con sus anuncios. 🎬🍿", emoji: "🎬" },
        { text: "Ya hueles a hospital y a victoria, a partes iguales. 🏥🏅", emoji: "🏥" },
        { text: "Las sábanas de casa están practicando su mejor abrazo. 🛏️🤗", emoji: "🛏️" },
        { text: "Estás en el tramo en el que cada paso cuenta doble. 👣⭐", emoji: "👣" },
        { text: "Aguanta un poquito, que esto ya tiene más de recuerdo que de guardia. 📸💪", emoji: "📸" },
        { text: "Da igual lo despeinada que vayas: el turno está casi hecho. 💁‍♀️✅", emoji: "✅" },
        { text: "Lo más pesado ya ha pasado. Ahora toca rematar con mimo. 🧵🙌", emoji: "🧵" },
        { text: "Hoy ha habido gente que se ha sentido segura porque estabas tú. 🫂", emoji: "🫂" },
        { text: "Llevas la cuenta atrás en el bolsillo, y cada vez pesa menos. 🎈😌", emoji: "🎈" },
        { text: "Quien coja tus camas después no sabe la suerte que tiene. 🍀🛏️", emoji: "🍀" },
        { text: "Se acerca ese ruido tan bonito: el de tu taquilla al cerrarse. 🔐🎶", emoji: "🔐" },
        { text: "Si te ríes sola, es normal. Es el efecto recta final. 🤭🏁", emoji: "🤭" },
        { text: "La ropa de calle te espera en la taquilla con muchas ganas de verte. 👖🥳", emoji: "👖" },
        { text: "Has llegado hasta aquí con las fuerzas justas y la ternura intacta. 🥹🌷", emoji: "🥹" },
        { text: "Últimos timbres, últimos registros y la misma buena mano de siempre. 🔔🤲", emoji: "🔔" },
        { text: "Vete soñando con unos calcetines limpios. Es un sueño muy alcanzable. 🧦😌", emoji: "🧦" },
        { text: "Hay maratones más cortos que esto, y a esos les dan plátano y medalla. 🍌🏅", emoji: "🍌" },
        { text: "No me lo digas, que ya lo sé: has vuelto a poder con todo. 😏🍀", emoji: "😏" }
    ],
    // Bloque 7: Guardia Terminada (Hora 24+)
    [
        { text: "¡MISIÓN CUMPLIDA! 24 horas salvando vidas. Ahora, directo a la cama a hibernar. 💤🛌🎉", emoji: "🎉" },
        { text: "¡Guardia terminada! Apaga el busca, olvida el hospital y vuela a descansar. 🏠😴✨", emoji: "🏠" },
        { text: "¡Eres una super heroína! Has completado las 24h. Tu cama te espera con ansias. 🛌💤✨", emoji: "🛌" },
        { text: "Fin del turno. Ahora toca dormir todo el día y recuperar energías. ¡Te lo has ganado! 💤🍕", emoji: "💤" },
        { text: "¡Se acabó! A descansar, a desconectar y a disfrutar del merecido descanso. 🛌🎈💤", emoji: "🎈" },
        { text: "¡Guardia superada con éxito! Eres increíble, ahora a soñar con los angelitos. 😴👼", emoji: "😴" },
        { text: "Desconexión total activada. Prohibido pensar en hospitales por hoy. ❌🏥", emoji: "❌" },
        { text: "Duerme todo lo que necesites, te mereces el descanso del siglo. 🛌😴🏆", emoji: "🛌" },
        { text: "¡A dormir a pierna suelta! Qué bien te has ganado este descanso. 🛌💤✨", emoji: "🛌" },
        { text: "Misión 24 horas: Completada. Modo hibernación: Activado. 🛌❄️", emoji: "🛌" },
        { text: "Ducha caliente, ropa cómoda, cama suave y a dormir. El plan perfecto. 🚿🛌", emoji: "🚿" },
        { text: "¡Libertad! Gracias por cuidar de todos, ahora te toca descansar a ti. 🌟🛌", emoji: "🌟" },
        { text: "El hospital queda atrás. ¡Por fin a casita a desconectar! 🏠💤", emoji: "🏠" },
        { text: "Tu cama te estaba esperando. ¡A descansar! 🛌💤", emoji: "🛌" },
        { text: "¡Bravo, campeona! Tu esfuerzo de 24 horas ha dejado huella. ¡A disfrutar del descanso! 🏆🎉🛌", emoji: "🏆" },
        { text: "¡Zuecos fuera, persianas bajadas y silencio absoluto! Dulces sueños. 👡🛏️", emoji: "🛏️" },
        { text: "Has cuidado de todos; ahora toca cuidarte a ti. 💆‍♀️🌿", emoji: "💆‍♀️" },
        { text: "Fin del servicio: modo avión activado para cuerpo y mente. ✈️📴", emoji: "📴" },
        { text: "Un desayuno de campeones y directita bajo el edredón. ¡Te lo has ganado con creces! ☕🥐", emoji: "🥐" },
        { text: "¡Objetivo 24h logrado! Trabajo de primera de principio a fin. 🌟🥇", emoji: "🌟" },
        { text: "Que sueñes bonito y descanses profundo; tu trabajo de hoy ha sido impecable. 🌙🧸", emoji: "🧸" },
        { text: "Ni timbres, ni alarmas de bombas de infusión: solo paz y descanso merecido. 🔕💤", emoji: "🔕" },
        { text: "¡Guardia histórica superada! Gracias por tu infinita entrega y ternura. 🕊️💐", emoji: "💐" },
        { text: "Dormir sin alarma es el mejor premio tras 24 horas cuidando vidas. ⏰❌", emoji: "😴" },
        { text: "Cierra los ojos y descansa todo lo que tu cuerpo pida. 👑🛌", emoji: "👑" },
        { text: "Pijama de hospital fuera, pijama de verdad dentro. Este no lleva bolis. 👚😴", emoji: "👚" },
        { text: "Hoy el único timbre que importa es el que no va a sonar. 🔕😌", emoji: "🔕" },
        { text: "Has cerrado la taquilla y, con ella, las 24 horas. Clic. 🔐✨", emoji: "🔐" },
        { text: "Si oyes pitidos al cerrar los ojos, tranquila: ya no son tuyos. 🎵😂", emoji: "🎵" },
        { text: "Revisa los bolsillos antes de la lavadora, que ahí vive medio almacén. 🧺✂️", emoji: "🧺" },
        { text: "Lo has hecho, de principio a fin y con el corazón entero. 👏🏁", emoji: "👏" },
        { text: "Hoy se permite desayunar, comer y cenar en el orden que te dé la gana. 🥞🍝", emoji: "🥞" },
        { text: "Tus pies acaban de presentar una carta de agradecimiento. 🦶💌", emoji: "🦶" },
        { text: "Contador a cero, orgullo al máximo. ⏱️🥹", emoji: "⏱️" },
        { text: "La almohada y tú tenéis mucho de lo que hablar. O nada. Mejor nada. 🤐💤", emoji: "🤐" },
        { text: "Ya no hay camas que contar, solo una en la que meterse. 🛏️😊", emoji: "🛏️" },
        { text: "Otra guardia para la colección. Esta, enmarcada. 🖼️🌟", emoji: "🖼️" },
        { text: "Que alguien le diga al sol que baje la voz, que duerme una enfermera. ☀️🤫", emoji: "☀️" },
        { text: "Ahora mismo, tu única responsabilidad es encontrar la postura. 😴👌", emoji: "😴" },
        { text: "Queda oficialmente autorizado babear la almohada. 🤤🛌", emoji: "🤤" },
        { text: "Has dado mucho a mucha gente. Lo que queda del día es para ti. 🎁🌿", emoji: "🎁" },
        { text: "El relevo ya está dado y el mundo puede girar un rato sin ti. 🌍😌", emoji: "🌍" },
        { text: "Se busca enfermera que ha salido de guardia. Vista por última vez bajo una manta. 🔎🧸", emoji: "🔎" },
        { text: "Persiana abajo, móvil lejos y que no te encuentre ni el cartero. 📵📬", emoji: "📵" },
        { text: "Gracias por volver a ser refugio para tanta gente. Ahora, sé tú la cuidada. 🙌🌷", emoji: "🙌" },
        { text: "No tienes que hacer nada, ni ser fuerte, ni contestar mensajes. Solo descansar. 🌿💤", emoji: "🌿" },
        { text: "Veinticuatro horas después: tarea hecha y agenda en blanco. 🗓️✨", emoji: "✨" },
        { text: "Las ojeras se irán; lo que has hecho por los demás se queda. 💫💪", emoji: "💫" },
        { text: "Siesta nivel experta: la que empieza por la mañana y no pide permiso. 😎🛌", emoji: "😎" },
        { text: "Ya puedes decirlo en voz alta: «qué guardia más tranquila». Ya no hay peligro. 🤭🍀", emoji: "🤭" }
    ]
];


// Botón «Necesito ánimos»: respuestas de broma
const CHEERS = [
    "Ánimo: peor lo tiene la impresora de planta, que lleva así desde 2009. 🖨️",
    "Respira. El busca huele el miedo. 📟👃",
    "Tú puedes con todo. Con la sábana bajera quizá no, pero con lo demás sí. 🛏️",
    "Piensa que cada minuto que pasa cobras. Poco, pero cobras. 💸",
    "Eres imprescindible. Sobre todo para encontrar las llaves del almacén. 🔑",
    "Nadie ha visto a nadie correr con zuecos con tanta dignidad. 👟💨",
    "Los ánimos están en camino. Los trae celador, así que dales un ratito. 🛗",
    "Tu petición de ánimos es importante. Eres la número 47 en la cola. ☎️🎶",
    "Ánimos pautados: uno cada ocho horas y de rescate si suena el timbre. 📋",
    "Si te escondes en el almacén, que sea en el de los sueros: hay más sitio. 📦",
    "Vas genial. Lo dice un botón, que no cobra por mentir. 🔘",
    "Has pulsado un botón pidiendo ayuda. Ahora ya sabes lo que sienten ellos. 🔔😏",
    "Fuerza: en algún lugar hay alguien montando un mueble sin instrucciones. 🪛",
    "Tranquila, que el pelo así también se lleva. En algún sitio. 💇‍♀️",
    "Informe de ánimos: constantes estables, ojeras en evolución. 📈",
    "Siéntate un minuto. Sonará algo en cuanto lo hagas, pero siéntate. 🪑",
    "Se ha avisado a los ánimos de guardia. No cogen el teléfono. 📞",
    "Lo tuyo no es cansancio, es modo ahorro de energía. 🔋",
    "Hoy has andado tanto que el podómetro ha pedido la baja. 👣",
    "Ánimo, que lo del turno tranquilo era mentira, pero lo de que acaba es verdad. ⏳",
    "Recuerda: si nadie lo ha visto caer al suelo, tampoco era tu boli bueno. 🖊️",
    "Aquí tienes un ánimo genérico. Mismo principio activo que el de marca. 💊",
    "Con esa cara de sueño también se salvan guardias. Demostrado. 😴✅",
    "Pide un deseo. Si es «que no entre ningún ingreso», no lo digas en voz alta. 🤫"
];

// Botón «Café»: un mensaje por cada taza de la guardia
const COFFEES = [
    "Primer café. Ya puedes hablar con personas. ☕",
    "Segundo café. Las constantes vuelven a la normalidad. ☕📈",
    "Tercer café. Oyes los timbres antes de que suenen. 🔔👂",
    "Cuarto café. Acabas de saludar a un perchero. 🧥👋",
    "Quinto café. El boli escribe solo. 🖊️💨",
    "Sexto café. La máquina ya te tutea. 🤝",
    "Séptimo café. Parpadeas por turnos. 👁️",
    "Octavo café. Ya no andas: vibras. 📳",
    "Noveno café. Hueles los colores. 🌈👃",
    "Décimo café. Has terminado la guardia de mañana. 🕰️"
];

// Elementos del DOM
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const countdownGridEl = document.getElementById('countdown-grid');
const finishedBadgeEl = document.getElementById('finished-badge');

const progressPercentEl = document.getElementById('progress-percent');
const progressTextEl = document.getElementById('progress-text');
const progressBarEl = document.getElementById('progress-bar');
const progressHeartEl = document.getElementById('progress-heart');

const motivationalMessageEl = document.getElementById('motivational-message');

const displayStartEl = document.getElementById('display-start');
const displayEndEl = document.getElementById('display-end');

const settingsToggleBtn = document.getElementById('settings-toggle');
const settingsPanel = document.getElementById('settings-panel');
const btnSave = document.getElementById('btn-save');
const btnClose = document.getElementById('btn-close');

const inputDate = document.getElementById('input-date');
const dayTodayEl = document.getElementById('day-today');
const dayTomorrowEl = document.getElementById('day-tomorrow');
const dayOtherEl = document.getElementById('day-other');
const dayOtherTextEl = document.getElementById('day-other-text');
const hoursWheelEl = document.getElementById('wheel-hours');
const minutesWheelEl = document.getElementById('wheel-minutes');
const settingsSummaryEl = document.getElementById('settings-summary');

const btnCheer = document.getElementById('btn-cheer');
const btnCoffee = document.getElementById('btn-coffee');
const coffeeLabelEl = document.getElementById('coffee-label');

// Variables de estado
let startTime, endTime;
let intervalId = null;
let lastRangeIndex = -1;
let currentPhraseIndex = 0;

/**
 * Inicializa las fechas según la prioridad:
 * 1. Parámetros URL (?end=...)
 * 2. LocalStorage (guardados desde el panel)
 * 3. Valores por defecto hardcodeados
 * El inicio de la guardia siempre se calcula como 24h antes del fin de la misma.
 */
function initDates() {
    const urlParams = new URLSearchParams(window.location.search);
    const urlEnd = urlParams.get('end');
    const storageEnd = localStorage.getItem('guardia_end');

    if (urlEnd) {
        endTime = new Date(urlEnd);
    } else if (storageEnd) {
        endTime = new Date(storageEnd);
    } else {
        endTime = new Date(DEFAULT_END);
    }

    // Si la fecha no es válida por algún motivo, reestablecer al default
    if (isNaN(endTime.getTime())) {
        endTime = new Date(DEFAULT_END);
    }

    // Calcular el inicio automáticamente 24 horas antes
    startTime = new Date(endTime.getTime() - 24 * 60 * 60 * 1000);

    // Actualizar visualización en el footer
    displayStartEl.textContent = formatDisplayDate(startTime);
    displayEndEl.textContent = formatDisplayDate(endTime);

    // Resetear el control de frases para que seleccione una nueva al reconfigurar
    lastRangeIndex = -1;
}

/**
 * Formatea un objeto Date para mostrarlo en pantalla (DD/MM HH:MM)
 */
function formatDisplayDate(date) {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${day}/${month} ${hours}:${minutes}`;
}

/**
 * Lógica principal del contador y la barra de progreso
 */
function updateCountdown() {
    const now = new Date();
    
    // Si la guardia no ha empezado aún
    if (now < startTime) {
        countdownGridEl.classList.remove('hidden');
        finishedBadgeEl.classList.add('hidden');

        hoursEl.textContent = "00";
        minutesEl.textContent = "00";
        secondsEl.textContent = "00";
        
        progressBarEl.style.width = "0%";
        progressHeartEl.style.left = "0%";
        progressPercentEl.textContent = "0% completado";
        progressTextEl.textContent = "Guardia futura";
        
        showPhrase(`¡Falta poco! Tu guardia comienza el ${formatDisplayDate(startTime)}.`);
        return;
    }

    // Si la guardia ya ha terminado
    if (now >= endTime) {
        countdownGridEl.classList.add('hidden');
        finishedBadgeEl.classList.remove('hidden');

        progressBarEl.style.width = "100%";
        progressHeartEl.style.left = "100%";
        progressPercentEl.textContent = "100% completado";
        progressTextEl.textContent = "Guardia finalizada";
        
        const finishedIndex = 6;
        if (lastRangeIndex !== finishedIndex) {
            lastRangeIndex = finishedIndex;
            currentPhraseIndex = Math.floor(Math.random() * PHRASES[finishedIndex].length);
        }
        
        const phraseObj = PHRASES[finishedIndex][currentPhraseIndex];
        showPhrase(phraseObj.text);
        
        if (intervalId) {
            clearInterval(intervalId);
            intervalId = null;
        }
        return;
    }

    // Guardia en progreso
    countdownGridEl.classList.remove('hidden');
    finishedBadgeEl.classList.add('hidden');

    const totalDuration = endTime - startTime;
    const elapsed = now - startTime;
    const progressPercent = Math.min((elapsed / totalDuration) * 100, 100);

    // Calcular tiempo restante
    const timeLeft = endTime - now;
    const totalSecondsLeft = Math.floor(timeLeft / 1000);
    
    const hours = Math.floor(totalSecondsLeft / 3600);
    const minutes = Math.floor((totalSecondsLeft % 3600) / 60);
    const seconds = totalSecondsLeft % 60;

    // Actualizar números en pantalla
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');

    // Actualizar barra de progreso y el corazón flotante
    progressBarEl.style.width = `${progressPercent}%`;
    progressHeartEl.style.left = `${progressPercent}%`;
    progressPercentEl.textContent = `${progressPercent.toFixed(1)}% completado`;
    progressTextEl.textContent = "Guardia activa";

    // Determinar el rango de la guardia (6 bloques de 4 horas en un turno de 24h)
    let rangeIndex = 0;
    if (progressPercent < 16.67) rangeIndex = 0;
    else if (progressPercent < 33.33) rangeIndex = 1;
    else if (progressPercent < 50.0) rangeIndex = 2;
    else if (progressPercent < 66.67) rangeIndex = 3;
    else if (progressPercent < 83.33) rangeIndex = 4;
    else rangeIndex = 5;

    // Si cambia de rango de hora, elegimos otra frase aleatoria de ese rango
    if (rangeIndex !== lastRangeIndex) {
        lastRangeIndex = rangeIndex;
        currentPhraseIndex = Math.floor(Math.random() * PHRASES[rangeIndex].length);
    }

    const phraseObj = PHRASES[rangeIndex][currentPhraseIndex];
    showPhrase(phraseObj.text);
}

// Mensajes de los botones: sustituyen un rato a la frase de la guardia
const JOKE_TIME = 30000;
let jokeUntil = 0;
let jokeTimer = null;

function showPhrase(text) {
    if (Date.now() >= jokeUntil) motivationalMessageEl.textContent = text;
}

function showJoke(text) {
    jokeUntil = Date.now() + JOKE_TIME;
    clearTimeout(jokeTimer);
    jokeTimer = setTimeout(updateCountdown, JOKE_TIME + 50);
    motivationalMessageEl.textContent = text;
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        motivationalMessageEl.animate(
            [{ transform: 'scale(0.92)', opacity: 0.3 }, { transform: 'scale(1.03)', opacity: 1, offset: 0.6 }, { transform: 'none' }],
            { duration: 280, easing: 'ease-out' }
        );
    }
}

// Los ánimos salen barajados: no se repite ninguno hasta haberlos visto todos
let cheerDeck = [];
btnCheer.addEventListener('click', () => {
    if (!cheerDeck.length) {
        cheerDeck = CHEERS.map(text => ({ text, order: Math.random() }))
            .sort((a, b) => a.order - b.order)
            .map(item => item.text);
    }
    showJoke(cheerDeck.pop());
});

// Los cafés se cuentan por guardia y se guardan en el móvil
function readCoffees() {
    try {
        const saved = JSON.parse(localStorage.getItem('guardia_cafes'));
        return saved && saved.end === endTime.getTime() ? saved.count : 0;
    } catch {
        return 0;
    }
}

function renderCoffees() {
    const count = readCoffees();
    coffeeLabelEl.textContent = count ? `Café (${count})` : 'Café';
}

btnCoffee.addEventListener('click', () => {
    const count = readCoffees() + 1;
    localStorage.setItem('guardia_cafes', JSON.stringify({ end: endTime.getTime(), count }));
    renderCoffees();
    showJoke(COFFEES[count - 1] || `Café número ${count}. La cafetera ha pedido el relevo. 🏳️`);
    rainCoffee(Math.min(10 + count * 2, 30));
});

function rainCoffee(cups) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Con muchos toques seguidos no se acumulan tazas sin fin
    cups = Math.min(cups, 60 - document.querySelectorAll('.taza-cae').length);
    for (let i = 0; i < cups; i++) {
        const cup = document.querySelector('#btn-coffee svg').cloneNode(true);
        const size = 34 + Math.random() * 38;
        const x = Math.random() * (window.innerWidth - size);
        const drift = (Math.random() - 0.5) * 120;
        const spin = (Math.random() - 0.5) * 540;
        cup.setAttribute('class', 'taza-cae');
        cup.style.width = cup.style.height = `${size}px`;
        document.body.append(cup);
        cup.animate([
            { transform: `translate(${x}px, ${-size * 1.5}px) rotate(0deg)` },
            { transform: `translate(${x + drift}px, ${window.innerHeight + size}px) rotate(${spin}deg)` }
        ], {
            duration: 1500 + Math.random() * 1300,
            delay: Math.random() * 700,
            easing: 'cubic-bezier(0.45, 0.05, 0.85, 0.6)',
            fill: 'both'
        }).onfinish = () => cup.remove();
    }
}

// Iniciar contador
function startApp() {
    initDates();
    renderCoffees();
    updateCountdown();
    
    if (intervalId) clearInterval(intervalId);
    intervalId = setInterval(updateCountdown, 1000);
}

// Selector de día y hora (panel de configuración)
const WHEEL_ROW = 56; // alto de cada número de la rueda, igual que en styles.css
let pick = new Date(); // fin de guardia que se está eligiendo

const pad = n => String(n).padStart(2, '0');
const sameDay = (a, b) => a.toDateString() === b.toDateString();
const addDays = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);
const describeDay = date => `${date.toLocaleDateString('es-ES', { weekday: 'short' }).replace('.', '')} ${date.getDate()}/${date.getMonth() + 1}`;

function createWheel(el, onChange) {
    let values = [];
    let index = 0;

    function mark(newIndex) {
        index = newIndex;
        [...el.children].forEach((row, i) => row.classList.toggle('selected', i === index));
        el.setAttribute('aria-valuenow', values[index]);
        el.setAttribute('aria-valuetext', pad(values[index]));
    }

    function goTo(newIndex, behavior = 'smooth') {
        el.scrollTo({ top: Math.max(0, Math.min(values.length - 1, newIndex)) * WHEEL_ROW, behavior });
    }

    el.addEventListener('scroll', () => {
        const newIndex = Math.max(0, Math.min(values.length - 1, Math.round(el.scrollTop / WHEEL_ROW)));
        if (newIndex === index || !values.length) return;
        mark(newIndex);
        onChange(values[index]);
    }, { passive: true });
    el.addEventListener('click', event => {
        const row = event.target.closest('.wheel-row');
        if (row) goTo([...el.children].indexOf(row));
    });
    el.addEventListener('keydown', event => {
        const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
        if (!step) return;
        event.preventDefault();
        goTo(index + step, 'instant');
    });

    return function set(newValues, value) {
        values = newValues;
        el.setAttribute('aria-valuemin', values[0]);
        el.setAttribute('aria-valuemax', values[values.length - 1]);
        el.replaceChildren(...values.map(v => {
            const row = document.createElement('span');
            row.className = 'wheel-row';
            row.textContent = pad(v);
            return row;
        }));
        mark(values.indexOf(value));
        goTo(index, 'instant');
    };
}

const setHoursWheel = createWheel(hoursWheelEl, hour => {
    pick.setHours(hour);
    renderPicker();
});
const setMinutesWheel = createWheel(minutesWheelEl, minute => {
    pick.setMinutes(minute);
    renderPicker();
});

function pickDay(day) {
    pick.setFullYear(day.getFullYear(), day.getMonth(), day.getDate());
    renderPicker();
}

function renderPicker() {
    const today = new Date();
    const isToday = sameDay(pick, today);
    const isTomorrow = sameDay(pick, addDays(today, 1));
    const isOther = !isToday && !isTomorrow;
    dayTodayEl.setAttribute('aria-pressed', isToday);
    dayTomorrowEl.setAttribute('aria-pressed', isTomorrow);
    dayOtherEl.classList.toggle('selected', isOther);
    dayOtherTextEl.textContent = isOther ? describeDay(pick) : 'Otro día';
    inputDate.value = `${pick.getFullYear()}-${pad(pick.getMonth() + 1)}-${pad(pick.getDate())}`;

    const start = new Date(pick.getTime() - 24 * 60 * 60 * 1000);
    settingsSummaryEl.textContent = pick <= today
        ? 'Esa hora ya ha pasado.'
        : `Empieza el ${describeDay(start)} a las ${pad(start.getHours())}:${pad(start.getMinutes())}`;
}

function openSettings() {
    // Si la última guardia ya terminó, propone mañana a la misma hora
    pick = new Date(endTime);
    if (pick <= new Date()) {
        const tomorrow = addDays(new Date(), 1);
        pick.setFullYear(tomorrow.getFullYear(), tomorrow.getMonth(), tomorrow.getDate());
    }
    pick.setSeconds(0, 0);

    // Minutos de 5 en 5, más el que ya hubiera puesto
    const minutes = Array.from({ length: 12 }, (_, i) => i * 5);
    if (!minutes.includes(pick.getMinutes())) {
        minutes.push(pick.getMinutes());
        minutes.sort((a, b) => a - b);
    }
    setHoursWheel(Array.from({ length: 24 }, (_, i) => i), pick.getHours());
    setMinutesWheel(minutes, pick.getMinutes());
    renderPicker();
    settingsPanel.classList.remove('hidden');
}

function closeSettings() {
    settingsPanel.classList.add('hidden');
    settingsToggleBtn.focus({ preventScroll: true });
}

settingsToggleBtn.addEventListener('click', openSettings);
btnClose.addEventListener('click', closeSettings);
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !settingsPanel.classList.contains('hidden')) closeSettings();
});

dayTodayEl.addEventListener('click', () => pickDay(new Date()));
dayTomorrowEl.addEventListener('click', () => pickDay(addDays(new Date(), 1)));
inputDate.addEventListener('click', () => {
    if (inputDate.showPicker) inputDate.showPicker();
});
inputDate.addEventListener('change', () => {
    if (!inputDate.value) return;
    const [year, month, day] = inputDate.value.split('-').map(Number);
    pickDay(new Date(year, month - 1, day));
});

btnSave.addEventListener('click', () => {
    const newEnd = new Date(pick);

    // Guardar en local storage
    localStorage.setItem('guardia_end', newEnd.toISOString());

    settingsPanel.classList.add('hidden');
    
    // Limpiar query params de la URL si los hubiera para priorizar el guardado local
    if (window.location.search) {
        window.history.replaceState({}, document.title, window.location.pathname);
    }

    startApp();
});

/**
 * Dibujos del fondo: cada uno vaga sin rumbo fijo y cambia de dirección poco a poco.
 * En el móvil no salen de la zona entre la cabecera y la barra de progreso, y se
 * desvanecen al acercarse a los números para no estorbar la lectura;
 * en pantallas grandes usan toda la ventana y rodean la tarjeta.
 */
function startBackground() {
    const cardEl = document.querySelector('.card');
    const headerEl = document.querySelector('.card-header');
    const pulseEl = document.querySelector('.pulse');
    const wide = window.matchMedia('(min-width: 600px)');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const random = (min, max) => min + Math.random() * (max - min);

    const items = [...document.querySelectorAll('.dibujo')].map(el => ({
        el,
        base: Number(el.dataset.ancho),
        speed: random(13, 24), // px por segundo
        heading: random(0, Math.PI * 2),
        turn: random(0.15, 0.35),
        phase: random(0, Math.PI * 2),
        tilt: random(-14, 14)
    }));
    let zone;
    let time = 0;
    let last = 0;

    function measure() {
        const top = wide.matches ? 0 : headerEl.getBoundingClientRect().bottom;
        const bottom = wide.matches ? window.innerHeight : pulseEl.getBoundingClientRect().top - 8;
        const numbersEl = countdownGridEl.classList.contains('hidden') ? finishedBadgeEl : countdownGridEl;
        zone = {
            top,
            bottom,
            width: window.innerWidth,
            card: wide.matches ? cardEl.getBoundingClientRect() : null,
            numbers: wide.matches ? null : numbersEl.getBoundingClientRect()
        };
        const scale = wide.matches ? 1.25 : Math.min(1, Math.max(0.4, (bottom - top) / 430));
        items.forEach(item => {
            item.size = item.base * scale;
            item.r = item.size * 0.62; // incluye el giro
            item.el.style.width = item.el.style.height = `${item.size}px`;
        });
    }

    const insideCard = (x, y, r) => zone.card && x > zone.card.left - r && x < zone.card.right + r
        && y > zone.card.top - r && y < zone.card.bottom + r;

    // Distancia del borde del dibujo a los números (negativa si los pisa)
    const numbersGap = (y, size) => zone.numbers
        ? Math.max(zone.numbers.top - y, y - zone.numbers.bottom) - size / 2
        : Infinity;

    // Reparto inicial al azar: de varios sitios posibles, el más alejado del resto
    function scatter() {
        items.forEach((item, i) => {
            let best = -Infinity;
            for (let n = 0; n < 24; n++) {
                const x = random(item.r, zone.width - item.r);
                const y = random(zone.top + item.r, zone.bottom - item.r);
                let score = Math.min(500, ...items.slice(0, i).map(o => Math.hypot(o.x - x, o.y - y) - o.r - item.r));
                if (insideCard(x, y, 0) || numbersGap(y, item.size) < 0) score -= 1000;
                if (score > best) {
                    best = score;
                    item.x = x;
                    item.y = y;
                }
            }
            item.vx = Math.cos(item.heading) * item.speed;
            item.vy = Math.sin(item.heading) * item.speed;
        });
    }

    function move(dt) {
        time += dt;
        items.forEach(item => {
            item.heading += Math.sin(time * item.turn + item.phase) * 0.5 * dt;
            let ax = Math.cos(item.heading) * item.speed - item.vx;
            let ay = Math.sin(item.heading) * item.speed - item.vy;
            // Se apartan unos de otros
            items.forEach(other => {
                if (other === item) return;
                const dx = item.x - other.x;
                const dy = item.y - other.y;
                const gap = Math.hypot(dx, dy) || 1;
                const push = Math.max(0, 1 - gap / (item.r + other.r + 24)) * 90;
                ax += dx / gap * push;
                ay += dy / gap * push;
            });
            // En pantallas grandes, la tarjeta los empuja hacia fuera
            if (insideCard(item.x, item.y, 0)) {
                const dx = item.x - (zone.card.left + zone.card.right) / 2;
                const dy = item.y - (zone.card.top + zone.card.bottom) / 2;
                const length = Math.hypot(dx, dy) || 1;
                ax += dx / length * 40;
                ay += dy / length * 40;
            }
            // En el móvil, los números los empujan hacia arriba o hacia abajo
            if (numbersGap(item.y, item.size) < 0) {
                const middle = (zone.numbers.top + zone.numbers.bottom) / 2;
                ay += item.y < middle ? -40 : 40;
            }
            item.vx += ax * dt;
            item.vy += ay * dt;
            item.x += item.vx * dt;
            item.y += item.vy * dt;
            keepInside(item);
        });
    }

    function keepInside(item) {
        const minX = item.r, maxX = zone.width - item.r;
        const minY = zone.top + item.r, maxY = zone.bottom - item.r;
        if ((item.x < minX && item.vx < 0) || (item.x > maxX && item.vx > 0)) {
            item.vx *= -1;
            item.heading = Math.atan2(item.vy, item.vx);
        }
        if ((item.y < minY && item.vy < 0) || (item.y > maxY && item.vy > 0)) {
            item.vy *= -1;
            item.heading = Math.atan2(item.vy, item.vx);
        }
        item.x = Math.max(minX, Math.min(maxX, item.x));
        item.y = Math.max(minY, Math.min(maxY, item.y));
    }

    function draw() {
        items.forEach(item => {
            const angle = item.tilt + Math.sin(time * 0.4 + item.phase) * 12;
            item.el.style.opacity = Math.max(0, Math.min(1, 1 + numbersGap(item.y, item.size) / 16));
            item.el.style.transform = `translate3d(${item.x - item.size / 2}px, ${item.y - item.size / 2}px, 0) rotate(${angle}deg)`;
        });
    }

    function frame(now) {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        if (!still.matches) {
            move(dt);
            draw();
        }
        requestAnimationFrame(frame);
    }

    function refresh() {
        const wasWide = zone && Boolean(zone.card);
        measure();
        if (wasWide !== wide.matches) scatter();
        items.forEach(keepInside);
        draw();
    }

    measure();
    scatter();
    draw();
    window.addEventListener('resize', refresh);
    window.addEventListener('scroll', refresh, { passive: true });
    const observer = new ResizeObserver(refresh);
    [cardEl, countdownGridEl, finishedBadgeEl].forEach(el => observer.observe(el));
    if (document.fonts) document.fonts.ready.then(refresh);
    requestAnimationFrame(now => {
        last = now;
        frame(now);
    });
}

// Arrancar la aplicación al cargar
window.addEventListener('DOMContentLoaded', startBackground);
window.addEventListener('DOMContentLoaded', startApp);
