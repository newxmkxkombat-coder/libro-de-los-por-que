// Para agregar una pregunta: añade un objeto aquí y su dibujo en animaciones.js con el mismo id.
// "pasos": frases cortas que se muestran y se leen una por una. "f" (1, 2 o 3) es la etapa de la animación
// que acompaña a esa frase. El paso 0 (la pregunta) se agrega solo.
const PREGUNTAS = [
  {
    id: "cielo", emoji: "🌤️", pregunta: "¿Por qué el cielo es azul?",
    pasos: [
      { f: 1, t: "La luz del sol parece blanca." },
      { f: 2, t: "Pero en realidad es una mezcla de muchos colores: rojo, naranja, amarillo, verde, azul y violeta." },
      { f: 2, t: "Los puedes ver todos juntos en el arcoíris." },
      { f: 2, t: "Cada color viaja en ondas, parecidas a las olas del mar. Las ondas del rojo son largas y las del azul son muy cortitas." },
      { f: 3, t: "El aire está lleno de partículas tan pequeñitas que no se ven. Se llaman moléculas." },
      { f: 3, t: "Cuando la luz del sol choca con ellas, el azul rebota para todos lados mucho más que los otros colores." },
      { f: 3, t: "Los demás colores casi siguen derecho." },
      { f: 3, t: "Así, la luz azul llega a tus ojos desde todas partes del cielo, y por eso lo ves azul." },
      { f: 3, t: "El violeta también rebota mucho, pero el sol manda poquito violeta y nuestros ojos lo ven menos que el azul." }
    ]
  },
  {
    id: "viento", emoji: "🌬️", pregunta: "¿De dónde sale el viento?",
    pasos: [
      { f: 1, t: "El viento es aire que se mueve." },
      { f: 1, t: "El aire fresco no llega de otro planeta: ya estaba ahí, cerquita de ti, en otro lugar." },
      { f: 1, t: "El sol no calienta todo por igual." },
      { f: 1, t: "La arena, la tierra y el pavimento se calientan rápido. El mar, los bosques y las sombras se calientan más despacio y se quedan más frescos." },
      { f: 2, t: "El aire que toca el suelo caliente también se calienta." },
      { f: 2, t: "Al calentarse se vuelve más liviano, como un globo, y sube." },
      { f: 2, t: "Donde estaba ese aire se forma un lugar con menos aire." },
      { f: 3, t: "El aire fresco que está cerca, por ejemplo el que está sobre el mar, es más pesado y se mueve a llenar ese lugar." },
      { f: 3, t: "Ese aire que corre es el viento." },
      { f: 3, t: "Por eso en la playa, durante el día, la brisa sopla del mar hacia la arena." }
    ]
  },
  {
    id: "luna", emoji: "🌙", pregunta: "¿Por qué la luna nos sigue cuando caminamos?",
    pasos: [
      { f: 1, t: "La luna en realidad no te sigue. Solo lo parece." },
      { f: 1, t: "Cuando caminas o vas en un carro, las cosas que están cerquita, como los árboles y los postes, pasan muy rápido a tu lado." },
      { f: 2, t: "Las cosas que están más lejos, como las montañas, pasan más despacio." },
      { f: 3, t: "La luna está lejísimos: a unos 384 mil kilómetros." },
      { f: 3, t: "Un carro que anduviera sin parar tardaría casi cinco meses en llegar hasta ella." },
      { f: 3, t: "Al lado de una distancia tan enorme, un paseo de unos cuantos pasos, o incluso de varios kilómetros, es casi nada." },
      { f: 3, t: "Por eso la luna casi no cambia de lugar en el cielo cuando tú te mueves." },
      { f: 3, t: "La ves siempre en la misma dirección, y parece que va contigo." }
    ]
  },
  {
    id: "mar", emoji: "🌊", pregunta: "¿Por qué el agua del mar es salada?",
    pasos: [
      { f: 1, t: "Cuando llueve, el agua baja por las montañas y las rocas." },
      { f: 1, t: "Poco a poco va disolviendo un poquito de las sales que hay en ellas, igual que el azúcar se deshace en el agua." },
      { f: 1, t: "Esa agua forma los ríos, y los ríos llevan esas sales hasta el mar." },
      { f: 1, t: "Además, en el fondo del mar hay volcanes y chimeneas de agua caliente que también sueltan sales y otros minerales." },
      { f: 2, t: "Cuando el sol calienta el mar, el agua sube al cielo convertida en vapor, que no se ve." },
      { f: 2, t: "Pero la sal no se va con ella: se queda en el mar." },
      { f: 2, t: "Ese vapor forma nubes, llueve otra vez, y todo vuelve a empezar." },
      { f: 3, t: "Esto ha pasado durante millones de años, y el mar fue juntando y guardando cada vez más sal." },
      { f: 3, t: "Hoy, un vaso de agua de mar tiene como una cucharadita y media de sal. Por eso el mar es salado." }
    ]
  },
  {
    id: "nubes", emoji: "☁️", pregunta: "¿A dónde van las nubes cuando llueve?",
    pasos: [
      { f: 1, t: "Las nubes están hechas de gotitas de agua tan pequeñitas que flotan en el aire." },
      { f: 1, t: "Si arriba hace mucho frío, también tienen cristalitos de hielo." },
      { f: 2, t: "Cuando llueve, la nube no se va a ningún lado." },
      { f: 2, t: "Sus gotitas se juntan unas con otras y se hacen gotas más grandes." },
      { f: 2, t: "Hacen falta como un millón de gotitas de nube para formar una sola gota de lluvia." },
      { f: 3, t: "Cuando la gota ya es muy pesada, el aire no puede sostenerla y cae. Esa es la lluvia." },
      { f: 3, t: "Así la nube se va quedando con menos agua, se hace más pequeña y poco a poco desaparece." },
      { f: 3, t: "El agua de la lluvia llega a la tierra, a los ríos y al mar." },
      { f: 3, t: "Después el sol la calienta, la convierte otra vez en vapor invisible y sube." },
      { f: 3, t: "Arriba se enfría y forma nubes nuevas. A esto se le llama el ciclo del agua." }
    ]
  },
  {
    id: "noche", emoji: "🌃", pregunta: "¿Por qué oscurece?",
    pasos: [
      { f: 1, t: "La Tierra es como una gran pelota que gira sobre sí misma, como un trompo." },
      { f: 1, t: "Da una vuelta completa cada 24 horas, es decir, cada día." },
      { f: 1, t: "El sol siempre está alumbrando, pero solo puede iluminar la mitad de la Tierra a la vez, como una linterna que alumbra una pelota." },
      { f: 1, t: "La mitad que recibe la luz tiene día." },
      { f: 2, t: "La otra mitad queda en sombra, y ahí es de noche." },
      { f: 2, t: "Como la Tierra gira, tu lugar va pasando poco a poco de la parte con luz a la parte en sombra." },
      { f: 2, t: "Por eso oscurece: tu lugar queda de espaldas al sol." },
      { f: 2, t: "Mientras aquí es de noche, al otro lado del mundo es de día." },
      { f: 3, t: "Y después de unas horas, tu lugar vuelve a mirar al sol y amanece." },
      { f: 3, t: "El sol no se esconde: lo que se mueve es la Tierra." }
    ]
  },
  {
    id: "ombligo", emoji: "🫶", pregunta: "¿Por qué tenemos ombligo?",
    pasos: [
      { f: 1, t: "Antes de nacer, vivías dentro de la barriga de tu mamá." },
      { f: 1, t: "Allí no podías comer ni respirar como lo haces ahora." },
      { f: 1, t: "Para eso tenías un tubito llamado cordón umbilical." },
      { f: 1, t: "Un extremo estaba en tu barriguita y el otro en la placenta, un órgano que se forma dentro de mamá." },
      { f: 1, t: "Por ese cordón te llegaban la comida y el oxígeno, que es la parte del aire que necesita tu cuerpo." },
      { f: 2, t: "Cuando naciste, ya podías respirar y tomar leche, y el cordón dejó de hacer falta." },
      { f: 2, t: "Un doctor lo cortó. No duele, porque el cordón no siente." },
      { f: 3, t: "Un pedacito se quedó pegado a tu barriguita, se secó y se cayó en una o dos semanas." },
      { f: 3, t: "Allí quedó una cicatriz: tu ombligo." },
      { f: 3, t: "Casi todas las personas tienen uno, y es la huella de que antes estuviste conectado a tu mamá." }
    ]
  },
  {
    id: "suenos", emoji: "💭", pregunta: "¿Por qué soñamos cuando dormimos?",
    pasos: [
      { f: 1, t: "Cuando duermes, tu cuerpo descansa, pero tu cerebro sigue trabajando." },
      { f: 2, t: "Nunca se apaga del todo." },
      { f: 2, t: "Durante la noche, tu cerebro guarda lo que aprendiste y lo que viviste en el día." },
      { f: 2, t: "Se queda con los recuerdos importantes y deja ir lo que no sirve." },
      { f: 2, t: "Es como ordenar tus juguetes antes de guardarlos." },
      { f: 3, t: "Mientras ordena, mezcla recuerdos, ideas y emociones, y los junta de maneras raras." },
      { f: 3, t: "A veces el sueño se parece a lo que viviste, y a veces es una locura, como un elefante volando." },
      { f: 3, t: "Los sueños más vivos ocurren en una etapa del sueño en la que tus ojos se mueven rápido aunque estés dormido." },
      { f: 3, t: "Los científicos todavía no saben con seguridad para qué sirven los sueños." },
      { f: 3, t: "Lo que sí saben es que todas las personas sueñan varias veces cada noche, aunque casi siempre se nos olvidan al despertar." }
    ]
  },
{
    id: "arcoiris", emoji: "🌈", pregunta: "¿Por qué sale el arcoíris?",
    pasos: [
      { f: 1, t: "Un arcoíris aparece cuando hay sol y lluvia al mismo tiempo." },
      { f: 1, t: "La luz del sol parece blanca, pero lleva muchos colores mezclados." },
      { f: 1, t: "Las gotas de lluvia son como pequeños cristales transparentes." },
      { f: 2, t: "Cuando la luz entra en una gota, se separa en sus colores." },
      { f: 2, t: "Dentro de la gota la luz rebota, y sale hacia tus ojos." },
      { f: 3, t: "Millones de gotas hacen lo mismo a la vez, y así se forma el arco de colores." },
      { f: 3, t: "Para verlo, el sol tiene que estar detrás de ti y la lluvia delante." },
      { f: 3, t: "Los colores siempre van en el mismo orden: rojo arriba y violeta abajo." }
    ]
  },
  {
    id: "estrellas", emoji: "⭐", pregunta: "¿Por qué vemos las estrellas solo de noche?",
    pasos: [
      { f: 1, t: "Las estrellas son enormes bolas de gas muy calientes, como nuestro sol." },
      { f: 1, t: "Están lejísimos. Su luz tarda años en llegar hasta nosotros." },
      { f: 2, t: "De día también están ahí, pero no las vemos." },
      { f: 2, t: "La luz del sol llena el cielo y brilla mucho más que ellas." },
      { f: 2, t: "Cuando llega la noche, tu lado de la Tierra queda de espaldas al sol." },
      { f: 3, t: "Entonces el cielo se oscurece y las estrellas por fin se pueden ver." },
      { f: 3, t: "Algunas parecen titilar porque su luz se mueve al atravesar el aire." },
      { f: 3, t: "Nuestro sol también es una estrella, solo que está mucho más cerca." }
    ]
  },
  {
    id: "solcaliente", emoji: "☀️", pregunta: "¿Por qué el sol es tan caliente?",
    pasos: [
      { f: 1, t: "El sol es una bola gigante de gas, muchísimo más grande que la Tierra." },
      { f: 1, t: "En su centro, el gas hidrógeno se junta y se transforma en energía." },
      { f: 1, t: "Esa energía sale como luz y calor. El sol lleva miles de millones de años haciéndolo." },
      { f: 2, t: "Su superficie está a unos cinco mil quinientos grados centígrados." },
      { f: 2, t: "La luz y el calor viajan por el espacio y llegan a la Tierra en unos ocho minutos." },
      { f: 2, t: "Por eso sientes calor en la piel cuando te da el sol." },
      { f: 3, t: "Estamos a unos ciento cincuenta millones de kilómetros, y por eso el calor llega suave." },
      { f: 3, t: "Gracias a ese calor crecen las plantas, se forman las nubes y se mueve el viento." }
    ]
  },
  {
    id: "fasesluna", emoji: "🌓", pregunta: "¿Por qué la luna cambia de forma?",
    pasos: [
      { f: 1, t: "La luna en realidad no cambia de forma. Siempre es una bola redonda." },
      { f: 1, t: "No tiene luz propia. Brilla porque el sol la ilumina." },
      { f: 1, t: "Siempre hay una mitad de la luna iluminada por el sol." },
      { f: 2, t: "La luna da una vuelta alrededor de la Tierra más o menos cada mes." },
      { f: 2, t: "Mientras se mueve, desde la Tierra vemos distintas partes de su lado iluminado." },
      { f: 3, t: "A veces vemos toda la parte iluminada, y es la luna llena." },
      { f: 3, t: "A veces vemos solo un pedacito, y es la luna creciente o menguante." },
      { f: 3, t: "Y cuando no vemos nada de la parte iluminada, es la luna nueva." }
    ]
  },
  {
    id: "truenos", emoji: "⛈️", pregunta: "¿Por qué hay relámpagos y truenos?",
    pasos: [
      { f: 1, t: "En una nube de tormenta hay gotitas y cristales de hielo que se mueven sin parar." },
      { f: 1, t: "Al chocar entre ellos, la nube va juntando electricidad." },
      { f: 1, t: "Cuando hay demasiada, la electricidad salta de golpe, como una enorme chispa." },
      { f: 2, t: "Esa chispa gigante es el relámpago. Calienta el aire a miles de grados." },
      { f: 2, t: "El aire se calienta tan rápido que se expande de golpe y hace un gran ruido: el trueno." },
      { f: 2, t: "La luz viaja muchísimo más rápido que el sonido." },
      { f: 3, t: "Por eso primero ves el relámpago y después escuchas el trueno." },
      { f: 3, t: "Mientras más lejos cae, más tarda en llegar el sonido." },
      { f: 3, t: "Si hay tormenta, lo más seguro es quedarse dentro de casa." }
    ]
  },
  {
    id: "estaciones", emoji: "🍂", pregunta: "¿Por qué hay verano e invierno?",
    pasos: [
      { f: 1, t: "La Tierra da una vuelta alrededor del sol cada año." },
      { f: 1, t: "Además, la Tierra está un poquito inclinada, como un trompo ladeado." },
      { f: 1, t: "Cuando tu lado de la Tierra se inclina hacia el sol, recibe más luz y más calor. Es verano." },
      { f: 2, t: "Cuando se inclina lejos del sol, la luz llega más débil y hace frío. Es invierno." },
      { f: 2, t: "En primavera y otoño estamos a medio camino, y el clima es más suave." },
      { f: 2, t: "Cuando aquí es verano, en la otra mitad del mundo es invierno." },
      { f: 3, t: "Por eso en primavera nacen las flores y en otoño caen las hojas." },
      { f: 3, t: "Cerca del ecuador casi no hay cambios, y casi siempre hace calor." }
    ]
  },
  {
    id: "nieva", emoji: "❄️", pregunta: "¿Por qué nieva?",
    pasos: [
      { f: 1, t: "La nieve se forma en las nubes cuando hace muchísimo frío." },
      { f: 1, t: "Allí arriba, el vapor de agua se convierte en diminutos cristales de hielo." },
      { f: 1, t: "Esos cristales se pegan unos con otros y forman copos de nieve." },
      { f: 2, t: "Cada copo es como una estrella de seis puntas, y es casi imposible encontrar dos iguales." },
      { f: 2, t: "Cuando los copos pesan demasiado, caen despacito hacia el suelo." },
      { f: 2, t: "Para que lleguen como nieve, el aire cerca del suelo también tiene que estar frío." },
      { f: 3, t: "Si el aire de abajo es tibio, los copos se derriten y llega lluvia." },
      { f: 3, t: "La nieve se ve blanca porque refleja toda la luz, aunque en realidad es hielo transparente." }
    ]
  },
{
    id: "pajaros", emoji: "🐦", pregunta: "¿Por qué pueden volar los pájaros?",
    pasos: [
      { f: 1, t: "Los pájaros tienen alas grandes y livianas que los ayudan a subir en el aire." },
      { f: 1, t: "Sus huesos son huecos por dentro, así que pesan muy poco." },
      { f: 1, t: "Su cuerpo está cubierto de plumas, que son ligeras y forman una superficie ancha." },
      { f: 2, t: "Al mover las alas hacia abajo, empujan el aire y así se elevan." },
      { f: 2, t: "Al subirlas, las pliegan un poco para que el aire no los frene." },
      { f: 2, t: "Con la cola se dirigen, como si fuera el timón de un barco." },
      { f: 3, t: "Algunos pájaros planean sin mover las alas, apoyados en el aire caliente que sube." },
      { f: 3, t: "Los pingüinos no vuelan, pero usan sus alas para nadar." }
    ]
  },
  {
    id: "aviones", emoji: "✈️", pregunta: "¿Por qué vuelan los aviones?",
    pasos: [
      { f: 1, t: "Un avión pesa muchísimo, pero sus alas lo sostienen en el aire." },
      { f: 1, t: "Sus motores lo empujan hacia adelante a gran velocidad." },
      { f: 1, t: "Al avanzar, el aire pasa por encima y por debajo de las alas." },
      { f: 2, t: "Las alas tienen una forma curva que desvía el aire hacia abajo." },
      { f: 2, t: "Cuando el ala empuja el aire hacia abajo, el aire la empuja a ella hacia arriba. Esa fuerza se llama sustentación." },
      { f: 2, t: "Si el avión va muy rápido, esa fuerza hacia arriba es mayor que su peso." },
      { f: 3, t: "Entonces el avión despega y se queda en el aire." },
      { f: 3, t: "Para subir, bajar o girar, el piloto mueve unas piezas de las alas y de la cola." }
    ]
  },
  {
    id: "barcos", emoji: "⛵", pregunta: "¿Por qué flotan los barcos?",
    pasos: [
      { f: 1, t: "Cuando algo se mete en el agua, empuja el agua hacia los lados." },
      { f: 1, t: "El agua responde empujando hacia arriba. Esa fuerza se llama empuje." },
      { f: 1, t: "Mientras más agua desplaza un objeto, más fuerte es el empuje." },
      { f: 2, t: "Un barco es muy grande y hueco, así que desplaza muchísima agua." },
      { f: 2, t: "Por dentro tiene mucho aire, y por eso pesa poco para su tamaño." },
      { f: 2, t: "Si el empuje del agua es igual al peso del barco, el barco flota." },
      { f: 3, t: "Una piedra pequeña es compacta, desplaza poca agua y se hunde." },
      { f: 3, t: "Un barco de hierro flota, pero si se llena de agua, ya no puede flotar." }
    ]
  },
  {
    id: "peces", emoji: "🐠", pregunta: "¿Cómo respiran los peces bajo el agua?",
    pasos: [
      { f: 1, t: "El agua tiene oxígeno disuelto, aunque no lo podamos ver." },
      { f: 1, t: "Los peces necesitan ese oxígeno para vivir, igual que nosotros necesitamos el del aire." },
      { f: 1, t: "El pez abre la boca y deja entrar el agua." },
      { f: 2, t: "El agua pasa por unas partes llamadas branquias, a los lados de su cabeza." },
      { f: 2, t: "Las branquias tienen muchísimos vasitos de sangre muy finitos." },
      { f: 2, t: "Allí el oxígeno pasa del agua a la sangre del pez." },
      { f: 3, t: "Después el agua sale por las aberturas que tiene a los lados." },
      { f: 3, t: "Por eso un pez fuera del agua no puede respirar bien: sus branquias necesitan agua." }
    ]
  },
  {
    id: "mariposas", emoji: "🦋", pregunta: "¿Por qué las mariposas tienen tantos colores?",
    pasos: [
      { f: 1, t: "Las alas de las mariposas están cubiertas por miles de escamitas diminutas, como pequeñas tejas." },
      { f: 1, t: "Cada escamita tiene su color, y juntas forman dibujos muy bonitos." },
      { f: 1, t: "Algunas tienen pigmentos, que son como pinturas naturales." },
      { f: 2, t: "Otras tienen formas tan pequeñitas que juegan con la luz y crean brillos azules y verdes." },
      { f: 2, t: "Los colores sirven para atraer a otras mariposas y reconocerse entre ellas." },
      { f: 2, t: "También sirven para protegerse: algunas parecen una hoja seca, y otras avisan que tienen mal sabor." },
      { f: 3, t: "Si tocas sus alas, te quedará un polvito en los dedos. Son sus escamas, así que mejor mirarlas sin tocar." },
      { f: 3, t: "Antes de ser mariposa fue oruga, y se encerró en una crisálida para transformarse." }
    ]
  },
  {
    id: "abejas", emoji: "🐝", pregunta: "¿Por qué las abejas hacen miel?",
    pasos: [
      { f: 1, t: "Las abejas hacen miel para tener comida guardada cuando no hay flores." },
      { f: 1, t: "Primero salen a buscar flores y chupan su néctar, un líquido dulce." },
      { f: 1, t: "Lo guardan en una bolsita especial que tienen en la pancita." },
      { f: 2, t: "Al volver a la colmena, se lo pasan a otras abejas obreras." },
      { f: 2, t: "Entre todas lo mezclan con sustancias de su cuerpo." },
      { f: 2, t: "Luego lo ponen en celditas de cera con forma de hexágono y lo abanican con las alas." },
      { f: 3, t: "Así pierde agua, se pone espesa y se vuelve miel. Después tapan la celdita con cera." },
      { f: 3, t: "Mientras van de flor en flor, también llevan polen, y así ayudan a que nazcan frutos y semillas." }
    ]
  },
  {
    id: "gatos", emoji: "🐱", pregunta: "¿Por qué ronronean los gatos?",
    pasos: [
      { f: 1, t: "El ronroneo es un sonido suave y vibrante que hacen los gatos con la garganta." },
      { f: 1, t: "El cerebro del gato manda señales a los músculos de su garganta." },
      { f: 1, t: "Esos músculos se mueven muy rápido y hacen vibrar el aire cuando el gato respira." },
      { f: 2, t: "Muchas veces ronronean cuando están contentos y relajados." },
      { f: 2, t: "Los gatitos ronronean desde muy pequeños para avisarle a su mamá que están bien." },
      { f: 2, t: "A veces también ronronean cuando están asustados o con dolor, para calmarse." },
      { f: 3, t: "Los científicos creen que esas vibraciones pueden ayudarles a sentirse mejor." },
      { f: 3, t: "El ronroneo puede significar varias cosas, así que lo mejor es observar cómo se comporta tu gato." }
    ]
  },
{
    id: "plantas", emoji: "🌱", pregunta: "¿Cómo crece una planta?",
    pasos: [
      { f: 1, t: "Todo empieza con una semilla, que guarda adentro una plantita diminuta." },
      { f: 1, t: "Cuando cae en la tierra y recibe agua, la semilla se hincha y se abre." },
      { f: 1, t: "De ella sale primero una raicita que se hunde en la tierra." },
      { f: 2, t: "Las raíces sujetan la planta y chupan agua y minerales del suelo." },
      { f: 2, t: "Después sale un tallo que crece hacia arriba, buscando la luz del sol." },
      { f: 2, t: "En el tallo aparecen hojas, que usan la luz para fabricar el alimento de la planta." },
      { f: 3, t: "Con agua, luz y tiempo, la planta se hace grande y puede tener flores y frutos." },
      { f: 3, t: "Dentro de los frutos hay nuevas semillas, y el ciclo vuelve a empezar." }
    ]
  },
  {
    id: "hojasverdes", emoji: "🍃", pregunta: "¿Por qué las hojas son verdes?",
    pasos: [
      { f: 1, t: "Las hojas tienen dentro una sustancia verde llamada clorofila." },
      { f: 1, t: "La clorofila atrapa la luz del sol, como si fuera un panel solar." },
      { f: 1, t: "Con esa luz, la hoja fabrica comida para la planta. Eso se llama fotosíntesis." },
      { f: 2, t: "Para hacerla usa agua, que llega por las raíces, y un gas del aire llamado dióxido de carbono." },
      { f: 2, t: "Al terminar, la hoja suelta oxígeno, el aire que respiramos." },
      { f: 2, t: "La luz del sol tiene todos los colores, y la clorofila usa sobre todo el rojo y el azul." },
      { f: 3, t: "Casi no usa el verde: lo rebota, y por eso llega a tus ojos." },
      { f: 3, t: "Por eso vemos las hojas verdes, y las plantas son grandes ayudantes del aire que respiramos." }
    ]
  },
  {
    id: "otono", emoji: "🍁", pregunta: "¿Por qué se caen las hojas en otoño?",
    pasos: [
      { f: 1, t: "En otoño los días son más cortos y llega menos luz del sol." },
      { f: 1, t: "Con menos luz, los árboles dejan de fabricar clorofila, la sustancia verde." },
      { f: 1, t: "Al desaparecer el verde, se ven otros colores que ya estaban escondidos: amarillo y naranja." },
      { f: 2, t: "Algunos árboles también fabrican color rojo, por eso hay hojas rojizas." },
      { f: 2, t: "Entre la hoja y la rama se forma una capa, como un tapón." },
      { f: 2, t: "Esa capa corta el paso del agua y de los nutrientes hacia la hoja." },
      { f: 3, t: "Entonces la hoja se seca y el viento la hace caer." },
      { f: 3, t: "Así el árbol descansa en invierno, y en primavera le brotan hojas nuevas." }
    ]
  },
  {
    id: "flores", emoji: "🌸", pregunta: "¿Por qué las flores tienen colores y huelen rico?",
    pasos: [
      { f: 1, t: "Los colores y el aroma de las flores sirven para invitar a visitas especiales." },
      { f: 1, t: "Esas visitas son abejas, mariposas, colibríes y otros animalitos." },
      { f: 1, t: "La flor tiene néctar, un líquido dulce que es su regalo para los visitantes." },
      { f: 2, t: "El aroma viaja por el aire y les avisa que hay comida cerca." },
      { f: 2, t: "Los colores les ayudan a encontrar la flor entre tantas hojas." },
      { f: 2, t: "Mientras el animal toma néctar, el polen de la flor se le pega al cuerpo." },
      { f: 3, t: "Al visitar otra flor, deja allí un poco de ese polen." },
      { f: 3, t: "Así las flores pueden formar frutos y semillas, y nacen nuevas plantas." }
    ]
  },
  {
    id: "volcanes", emoji: "🌋", pregunta: "¿Por qué los volcanes echan lava?",
    pasos: [
      { f: 1, t: "Debajo de la tierra hace tanto calor que algunas rocas se derriten." },
      { f: 1, t: "La roca derretida se llama magma, y se junta muy abajo, en lo profundo de la Tierra." },
      { f: 1, t: "El magma es más liviano que las rocas de alrededor, así que sube poco a poco." },
      { f: 2, t: "Cuando encuentra una salida, sale a la superficie por una abertura llamada cráter." },
      { f: 2, t: "Al salir, el magma recibe otro nombre: lava." },
      { f: 2, t: "La lava es muy caliente, pero con el tiempo se enfría y se endurece." },
      { f: 3, t: "Capa sobre capa, forma una montaña con forma de cono: el volcán." },
      { f: 3, t: "Hay volcanes dormidos y activos, y los científicos los vigilan para avisar a la gente." }
    ]
  },
  {
    id: "olas", emoji: "🌊", pregunta: "¿Por qué se mueven las olas del mar?",
    pasos: [
      { f: 1, t: "Casi todas las olas las hace el viento al soplar sobre el agua." },
      { f: 1, t: "Al rozar la superficie, el viento la empuja y forma pequeñas ondas." },
      { f: 1, t: "Mientras más fuerte y más tiempo sopla, más grandes se vuelven las olas." },
      { f: 2, t: "En una ola, el agua sube y baja, pero casi no avanza. Lo que viaja es la fuerza de la ola." },
      { f: 2, t: "Por eso un corcho que flota sube y baja, y casi no se mueve hacia adelante." },
      { f: 2, t: "Cuando la ola llega cerca de la playa, el fondo la frena." },
      { f: 3, t: "La parte de arriba sigue adelante, la ola se vuelve alta y se rompe en espuma." },
      { f: 3, t: "La espuma llega a la arena y luego se retira, hasta que llega otra ola." }
    ]
  },
  {
    id: "mareas", emoji: "🌖", pregunta: "¿Por qué sube y baja la marea?",
    pasos: [
      { f: 1, t: "La marea es cuando el mar sube y baja durante el día." },
      { f: 1, t: "La luna atrae al agua del mar con una fuerza llamada gravedad." },
      { f: 1, t: "Esa fuerza hace que el agua se junte un poco en el lado de la Tierra que mira a la luna." },
      { f: 2, t: "Cuando el agua se junta en tu playa, el mar sube. Es la marea alta." },
      { f: 2, t: "Mientras la Tierra gira, tu playa se aleja de ese abultamiento y el mar baja. Es la marea baja." },
      { f: 2, t: "En muchas playas esto pasa dos veces al día." },
      { f: 3, t: "El sol también atrae el agua, pero está tan lejos que su efecto es menor." },
      { f: 3, t: "Con marea baja se ven rocas y conchitas, y con marea alta el agua cubre la arena." }
    ]
  },
{
    id: "hambre", emoji: "🍎", pregunta: "¿Por qué tenemos hambre?",
    pasos: [
      { f: 1, t: "Tu cuerpo necesita energía para moverse, jugar, pensar y crecer." },
      { f: 1, t: "Esa energía viene de la comida que comes." },
      { f: 1, t: "Cuando comes, tu estómago y tu intestino digieren la comida y la convierten en nutrientes muy pequeñitos." },
      { f: 2, t: "Los nutrientes pasan a la sangre y viajan a todo el cuerpo." },
      { f: 2, t: "Con el paso de las horas, tu cuerpo va usando esa energía." },
      { f: 2, t: "Cuando el estómago está vacío, le manda un mensaje al cerebro." },
      { f: 3, t: "El cerebro recibe el mensaje y tú lo sientes como hambre." },
      { f: 3, t: "Entonces es momento de comer algo sano, para que tu cuerpo tenga más energía." }
    ]
  },
  {
    id: "hipo", emoji: "😮", pregunta: "¿Por qué nos da hipo?",
    pasos: [
      { f: 1, t: "Debajo de tus pulmones hay un músculo grande llamado diafragma." },
      { f: 1, t: "Cuando respiras, el diafragma sube y baja con suavidad." },
      { f: 1, t: "A veces el diafragma se mueve de golpe, sin que tú lo quieras." },
      { f: 2, t: "Entonces entra aire muy rápido, y unas cuerdas de la garganta se cierran de repente." },
      { f: 2, t: "Ese cierre rápido produce el sonido del hipo." },
      { f: 2, t: "Suele pasar si comes muy rápido, te ríes mucho o tomas algo con burbujas." },
      { f: 3, t: "El hipo casi siempre se va solo en unos minutos." },
      { f: 3, t: "Respirar despacito o tomar pequeños sorbos de agua puede ayudar." }
    ]
  },
  {
    id: "llorar", emoji: "😢", pregunta: "¿Por qué lloramos?",
    pasos: [
      { f: 1, t: "Las lágrimas se fabrican en unas glándulas pequeñitas que están encima de tus ojos." },
      { f: 1, t: "Siempre tienes un poquito de lágrimas, que limpian y cuidan tus ojos." },
      { f: 1, t: "Si te entra polvo o cortas una cebolla, salen más lágrimas para sacar lo que molesta." },
      { f: 2, t: "También lloramos cuando sentimos emociones fuertes, como tristeza, enojo o mucha alegría." },
      { f: 2, t: "Cuando lloras por una emoción, tu cuerpo se desahoga y muchas veces después te sientes mejor." },
      { f: 2, t: "Llorar también avisa a los demás que necesitas ayuda o un abrazo." },
      { f: 3, t: "Las lágrimas son un poquito saladas, por eso las sientes así cuando llegan a tu boca." },
      { f: 3, t: "Llorar es normal, y no tiene nada de malo." }
    ]
  },
  {
    id: "bostezo", emoji: "🥱", pregunta: "¿Por qué bostezamos?",
    pasos: [
      { f: 1, t: "Bostezar es abrir mucho la boca y respirar profundo, sin querer." },
      { f: 1, t: "Bostezamos cuando tenemos sueño o estamos cansados." },
      { f: 1, t: "También bostezamos cuando nos aburrimos." },
      { f: 2, t: "Los científicos todavía no están completamente seguros de por qué lo hacemos." },
      { f: 2, t: "Una idea es que el bostezo ayuda a que el cerebro esté más despierto." },
      { f: 2, t: "Otra idea es que el aire fresco que entra ayuda a enfriar un poquito el cerebro." },
      { f: 3, t: "Los bostezos son contagiosos: si ves bostezar a alguien, a ti también te dan ganas." },
      { f: 3, t: "Les pasa a las personas y también a perros, gatos y otros animales." }
    ]
  },
  {
    id: "dientes", emoji: "🦷", pregunta: "¿Por qué se nos caen los dientes de leche?",
    pasos: [
      { f: 1, t: "Los primeros dientes que salen se llaman dientes de leche." },
      { f: 1, t: "Son pequeños porque tu boca de bebé también es pequeña." },
      { f: 1, t: "Cuando creces, tu boca y tu mandíbula crecen, y hace falta más espacio." },
      { f: 2, t: "Debajo de los dientes de leche ya están esperando los dientes permanentes." },
      { f: 2, t: "Los dientes nuevos empujan hacia arriba, y la raíz del diente de leche se va deshaciendo." },
      { f: 2, t: "Por eso el diente de leche se va aflojando, hasta que se cae." },
      { f: 3, t: "En su lugar sale un diente permanente, más grande y más fuerte." },
      { f: 3, t: "Los dientes permanentes ya no se cambian, así que hay que cepillarlos todos los días." }
    ]
  },
  {
    id: "corazon", emoji: "❤️", pregunta: "¿Por qué late el corazón?",
    pasos: [
      { f: 1, t: "El corazón es un músculo más o menos del tamaño de tu puño." },
      { f: 1, t: "Su trabajo es bombear la sangre por todo tu cuerpo." },
      { f: 1, t: "Cuando se aprieta, empuja la sangre. Cuando se afloja, se llena otra vez." },
      { f: 2, t: "Ese apretar y aflojar es lo que sientes como latido." },
      { f: 2, t: "La sangre lleva oxígeno y alimento a todas las partes del cuerpo." },
      { f: 2, t: "Si corres o saltas, el corazón late más rápido porque tu cuerpo necesita más oxígeno." },
      { f: 3, t: "Cuando descansas, el corazón late más despacio." },
      { f: 3, t: "Tu corazón empieza a latir antes de que nazcas y trabaja toda la vida sin descansar." }
    ]
  },
  {
    id: "estornudo", emoji: "🤧", pregunta: "¿Por qué estornudamos?",
    pasos: [
      { f: 1, t: "Estornudar es una forma de limpiar tu nariz." },
      { f: 1, t: "Dentro de la nariz hay pelitos y moco que atrapan el polvo y los microbios." },
      { f: 1, t: "A veces entra algo que molesta, como polvo, polen o pimienta." },
      { f: 2, t: "Los nervios de la nariz le avisan al cerebro." },
      { f: 2, t: "El cerebro manda la orden: respirar hondo, cerrar los ojos y soplar con fuerza." },
      { f: 2, t: "El aire sale muy rápido, a más de cien kilómetros por hora, y se lleva lo que molestaba." },
      { f: 3, t: "Por eso es bueno taparte con el codo al estornudar, para no esparcir microbios." },
      { f: 3, t: "Después de estornudar, tu nariz queda más limpia." }
    ]
  },
{
    id: "huesos", emoji: "🦴", pregunta: "¿Para qué tenemos huesos?",
    pasos: [
      { f: 1, t: "Los huesos forman el esqueleto, la estructura que sostiene tu cuerpo." },
      { f: 1, t: "Sin huesos serías blandito, como un muñeco de gelatina." },
      { f: 1, t: "Los huesos duros protegen órganos delicados. El cráneo protege el cerebro, y las costillas, el corazón y los pulmones." },
      { f: 2, t: "Los huesos se unen en las articulaciones, como las rodillas y los codos." },
      { f: 2, t: "Los músculos se pegan a los huesos y tiran de ellos para que te puedas mover." },
      { f: 2, t: "Dentro de algunos huesos hay médula, que fabrica la sangre." },
      { f: 3, t: "Los huesos también guardan calcio, un mineral que tu cuerpo necesita." },
      { f: 3, t: "Los huesos están vivos: crecen contigo y, si se rompen, se pueden arreglar solos." }
    ]
  },
  {
    id: "arrugas", emoji: "🖐️", pregunta: "¿Por qué se arrugan los dedos en el agua?",
    pasos: [
      { f: 1, t: "Cuando estás mucho rato en el agua, la piel de tus dedos se arruga." },
      { f: 1, t: "Antes se pensaba que la piel se hinchaba al absorber agua." },
      { f: 1, t: "Hoy se sabe que los nervios hacen que unos vasitos de sangre de los dedos se aprieten." },
      { f: 2, t: "Al apretarse, la piel se hunde un poquito y se forman surcos." },
      { f: 2, t: "Los científicos creen que esos surcos funcionan como las ranuras de una llanta: ayudan a agarrar cosas mojadas." },
      { f: 2, t: "Así es más fácil sujetar objetos resbalosos debajo del agua." },
      { f: 3, t: "Pasa en las manos y en los pies, pero no en otras partes del cuerpo." },
      { f: 3, t: "Cuando sales del agua, la piel vuelve a su forma normal en un ratito." }
    ]
  },
  {
    id: "pelo", emoji: "💇", pregunta: "¿Por qué nos crecen el pelo y las uñas?",
    pasos: [
      { f: 1, t: "El pelo y las uñas están hechos de una proteína llamada queratina." },
      { f: 1, t: "Debajo de la piel hay células especiales que fabrican queratina nueva sin parar." },
      { f: 1, t: "La queratina nueva empuja a la vieja hacia afuera, y por eso crecen." },
      { f: 2, t: "Lo que ves del pelo y de las uñas ya no está vivo, por eso cortarlos no duele." },
      { f: 2, t: "Las uñas crecen unos tres milímetros por mes, y el pelo, más o menos un centímetro." },
      { f: 2, t: "Las uñas protegen la punta de tus dedos y te ayudan a agarrar cosas pequeñas." },
      { f: 3, t: "El pelo cuida tu cabeza del sol y del frío." },
      { f: 3, t: "Cada pelo vive unos años, se cae, y en su lugar sale uno nuevo." }
    ]
  },
  {
    id: "agua", emoji: "💧", pregunta: "¿Por qué necesitamos tomar agua?",
    pasos: [
      { f: 1, t: "Más de la mitad de tu cuerpo es agua." },
      { f: 1, t: "El agua ayuda a llevar el alimento y el oxígeno por la sangre a todo tu cuerpo." },
      { f: 1, t: "También ayuda a mantenerte fresco, porque el sudor es agua." },
      { f: 2, t: "Y ayuda a sacar lo que tu cuerpo ya no necesita." },
      { f: 2, t: "Durante el día vas perdiendo agua cuando sudas, respiras y vas al baño." },
      { f: 2, t: "Cuando a tu cuerpo le falta agua, el cerebro lo detecta y te da sed." },
      { f: 3, t: "La sed es una señal para que tomes agua." },
      { f: 3, t: "Toma agua a lo largo del día, sobre todo cuando juegas o hace calor." }
    ]
  },
  {
    id: "sombras", emoji: "🌓", pregunta: "¿Por qué hay sombras?",
    pasos: [
      { f: 1, t: "La luz viaja siempre en línea recta." },
      { f: 1, t: "Si algo opaco se pone en su camino, la luz no puede atravesarlo." },
      { f: 1, t: "Detrás del objeto queda un lugar donde la luz no llega. Esa zona oscura es la sombra." },
      { f: 2, t: "Cuando el sol está bajito, tu sombra es larga." },
      { f: 2, t: "Cuando el sol está bien arriba, tu sombra es cortita." },
      { f: 2, t: "Si te mueves, tu sombra se mueve contigo." },
      { f: 3, t: "Los objetos transparentes, como un vidrio, dejan pasar casi toda la luz y casi no hacen sombra." },
      { f: 3, t: "Con tus manos y una linterna puedes hacer sombras de animales en la pared." }
    ]
  },
  {
    id: "eco", emoji: "🗣️", pregunta: "¿Por qué existe el eco?",
    pasos: [
      { f: 1, t: "El sonido viaja por el aire en forma de ondas." },
      { f: 1, t: "Cuando gritas, esas ondas salen de tu boca en todas direcciones." },
      { f: 1, t: "Si chocan con una superficie dura y lejana, como una montaña, rebotan." },
      { f: 2, t: "Las ondas regresan hacia ti, como una pelota que rebota en la pared." },
      { f: 2, t: "Entonces escuchas tu propia voz otra vez. Eso es el eco." },
      { f: 2, t: "Tarda un poquito en volver, porque el sonido necesita tiempo para ir y regresar." },
      { f: 3, t: "Mientras más lejos esté la pared, más tarda en volver el eco." },
      { f: 3, t: "En un cuarto pequeño casi no se nota, porque el eco vuelve casi al instante." }
    ]
  },
  {
    id: "espejo", emoji: "🪞", pregunta: "¿Por qué nos vemos en el espejo?",
    pasos: [
      { f: 1, t: "Todo lo que ves, lo ves porque la luz rebota en ello y llega a tus ojos." },
      { f: 1, t: "Casi todos los objetos rebotan la luz en todas direcciones, de forma desordenada." },
      { f: 1, t: "El espejo es de vidrio muy liso, con una capa de metal brillante por detrás." },
      { f: 2, t: "Como es tan liso, rebota la luz de forma ordenada, en una sola dirección." },
      { f: 2, t: "La luz que sale de ti llega al espejo, rebota y vuelve a tus ojos." },
      { f: 2, t: "Tu cerebro cree que la luz viene de detrás del espejo, por eso ves tu imagen allí adentro." },
      { f: 3, t: "Tu reflejo hace todo lo que tú haces, al mismo tiempo." },
      { f: 3, t: "También se forman reflejos en el agua tranquila, porque su superficie también es lisa." }
    ]
  },
{
    id: "gravedad", emoji: "🍎", pregunta: "¿Por qué las cosas caen al suelo?",
    pasos: [
      { f: 1, t: "Todo lo que tiene materia atrae a las demás cosas con una fuerza llamada gravedad." },
      { f: 1, t: "Mientras más grande y pesado es algo, más fuerte atrae." },
      { f: 1, t: "La Tierra es enorme, así que su gravedad es muy fuerte." },
      { f: 2, t: "Por eso la Tierra nos atrae hacia su centro, y las cosas que sueltas caen al suelo." },
      { f: 2, t: "También por eso nosotros no salimos flotando." },
      { f: 2, t: "Si no hay aire que las frene, dos cosas de distinto peso caen igual de rápido." },
      { f: 3, t: "La luna también tiene gravedad, pero más débil, y por eso los astronautas saltan muy alto allí." },
      { f: 3, t: "La gravedad del sol mantiene a todos los planetas girando a su alrededor." }
    ]
  },
  {
    id: "imanes", emoji: "🧲", pregunta: "¿Por qué los imanes se pegan?",
    pasos: [
      { f: 1, t: "Los imanes tienen una fuerza invisible llamada magnetismo." },
      { f: 1, t: "Esa fuerza actúa alrededor del imán, en una zona llamada campo magnético." },
      { f: 1, t: "Todo imán tiene dos extremos, llamados polos: el norte y el sur." },
      { f: 2, t: "Polos distintos se atraen y se pegan." },
      { f: 2, t: "Polos iguales se rechazan y se empujan." },
      { f: 2, t: "Los imanes atraen cosas de hierro, como los clavos y los clips." },
      { f: 3, t: "No atraen todo: la madera, el plástico y el papel no se pegan." },
      { f: 3, t: "La Tierra también es como un gran imán, y por eso la brújula señala el norte." }
    ]
  },
  {
    id: "hielo", emoji: "🧊", pregunta: "¿Por qué se derrite el hielo?",
    pasos: [
      { f: 1, t: "El hielo es agua congelada: sus partículas están muy juntitas y casi quietas." },
      { f: 1, t: "Todo lo que está más caliente que el hielo le pasa su calor." },
      { f: 1, t: "Al recibir calor, las partículas del hielo se mueven cada vez más." },
      { f: 2, t: "Cuando se mueven tanto que ya no pueden quedarse en su lugar, el hielo se vuelve agua líquida." },
      { f: 2, t: "A eso se le llama derretirse." },
      { f: 2, t: "El hielo se derrite cuando llega a cero grados centígrados." },
      { f: 3, t: "Si lo vuelves a enfriar, el agua se congela otra vez." },
      { f: 3, t: "Por eso un cubito se derrite más rápido en un día de calor que dentro del congelador." }
    ]
  },
  {
    id: "hierve", emoji: "♨️", pregunta: "¿Por qué el agua hierve?",
    pasos: [
      { f: 1, t: "El agua está hecha de partículas diminutas que se mueven." },
      { f: 1, t: "Cuando la calientas, las partículas se mueven más rápido." },
      { f: 1, t: "El agua del fondo de la olla se calienta primero." },
      { f: 2, t: "Cuando el agua llega a cien grados centígrados, algunas partículas se convierten en vapor." },
      { f: 2, t: "El vapor forma burbujas que suben hasta la superficie." },
      { f: 2, t: "Allí las burbujas se rompen y sueltan el vapor al aire." },
      { f: 3, t: "Por eso el agua hirviendo burbujea y echa vapor." },
      { f: 3, t: "Cuidado: el agua hirviendo quema, y solo los adultos deben usar la estufa." }
    ]
  },
  {
    id: "burbujas", emoji: "🫧", pregunta: "¿Por qué el jabón hace burbujas?",
    pasos: [
      { f: 1, t: "El agua sola no hace buenas burbujas, porque sus partículas se agarran muy fuerte entre sí." },
      { f: 1, t: "El jabón debilita esa fuerza y deja que el agua se estire como una película delgada." },
      { f: 1, t: "Esa película tiene una capa de agua en medio, con jabón a los dos lados." },
      { f: 2, t: "Al soplar, el aire queda atrapado dentro de la película." },
      { f: 2, t: "La película se estira y forma una bola, porque la forma redonda usa la menor cantidad de superficie." },
      { f: 2, t: "Los colores que ves en la burbuja aparecen cuando la luz rebota en la película." },
      { f: 3, t: "Esos colores cambian porque la película se va haciendo más delgada." },
      { f: 3, t: "Al final la película se rompe, y la burbuja explota." }
    ]
  },
  {
    id: "osos", emoji: "🐻", pregunta: "¿Por qué los osos duermen en invierno?",
    pasos: [
      { f: 1, t: "En invierno hace mucho frío y casi no hay comida para los osos." },
      { f: 1, t: "Para prepararse, en otoño comen muchísimo y engordan." },
      { f: 1, t: "Esa grasa es su reserva de energía para todo el invierno." },
      { f: 2, t: "Después buscan una cueva o un hueco para refugiarse." },
      { f: 2, t: "Allí se echan a dormir mucho tiempo. Eso se llama hibernar." },
      { f: 2, t: "Mientras hibernan, su corazón late más despacio y su cuerpo gasta poquita energía." },
      { f: 3, t: "Pueden pasar muchas semanas sin comer ni beber." },
      { f: 3, t: "Cuando llega la primavera, despiertan y salen a buscar comida." }
    ]
  },
  {
    id: "jirafas", emoji: "🦒", pregunta: "¿Por qué las jirafas tienen el cuello tan largo?",
    pasos: [
      { f: 1, t: "Las jirafas viven en lugares donde hay árboles altos, como las acacias." },
      { f: 1, t: "Con su cuello largo alcanzan las hojas que otros animales no pueden alcanzar." },
      { f: 1, t: "Hace muchísimos años, algunas jirafas tenían el cuello un poquito más largo que otras." },
      { f: 2, t: "Las de cuello más largo encontraban más comida, y por eso vivían mejor." },
      { f: 2, t: "Tenían más crías, y esas crías también nacían con cuellos largos." },
      { f: 2, t: "Con el paso de miles de años, las jirafas fueron teniendo el cuello cada vez más largo." },
      { f: 3, t: "Aunque es tan largo, tiene solo siete huesos, igual que el tuyo, pero mucho más grandes." },
      { f: 3, t: "Con ese cuello también ven muy lejos y descubren si hay peligro." }
    ]
  }
];
