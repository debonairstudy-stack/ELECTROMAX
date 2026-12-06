/**
 * ==============================================================================
 * ElectroMax · Electricidad Industrial
 * Gestión 2027 · U.E. Max Fernández Rojas
 * Archivo principal de lógica e interactividad (JavaScript)
 * ==============================================================================
 */

'use strict';

// ==============================================================================
// 1. ICONOS Y UTILIDADES SVG
// ==============================================================================
const I={
  bolt:'<path d="M13 2 3 14h8l-1 8 11-13h-8z"/>',
  home:'<path d="m3 10 9-7 9 7v11H3z M9 21v-7h6v7"/>',
  book:'<path d="M3 4h7a2 2 0 0 1 2 2v15a3 3 0 0 0-3-3H3z M21 4h-7a2 2 0 0 0-2 2v15a3 3 0 0 1 3-3h6z"/>',
  flask:'<path d="M9 3h6M10 3v7L4 19a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3M7 15h10"/>',
  library:'<path d="M4 3h4v18H4z M10 3h4v18h-4z M16 4l4-1 4 17-4 1z"/>',
  folder:'<path d="M3 6h7l2 3h9v11H3z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-3a8 8 0 0 1 16 0v3"/>',
  chart:'<path d="M4 3v18h17M8 16v-5m5 5V6m5 10V9"/>',
  tool:'<path d="M14 6l4 4 3-3a7 7 0 0 1-8 9L6 23l-4-4 7-7a7 7 0 0 1 9-8z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
  moon:'<path d="M21 13A9 9 0 0 1 11 3 9 9 0 1 0 21 13z"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3"/>',
  arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
  upload:'<path d="M12 16V3m-5 5 5-5 5 5M4 16v5h16v-5"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  clipboard:'<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 12l2 2 4-4"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  gamepad:'<rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4M8 10v4m7-2h.01M17 10h.01"/>',
  award:'<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
  users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  layers:'<path d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>'
};
const icon=(k,size=21)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]||I.bolt}</svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// ==============================================================================
// 2. CONTENIDO PEDAGÓGICO - ACTIVIDADES DE APRENDIZAJE
// ==============================================================================
const COURSES={
  '4to':{label:'4° de Secundaria',short:'4° Sec.',desc:'Fundamentos de electricidad, seguridad eléctrica, magnitudes, empalmes y circuitos básicos.'},
  '5to':{label:'5° de Secundaria',short:'5° Sec.',desc:'Instalaciones domiciliarias, iluminación, conmutación, protecciones y motores monofásicos.'},
  '6to':{label:'6° de Secundaria',short:'6° Sec.',desc:'Circuitos de fuerza, domótica con sensores, protecciones avanzadas y proyecto ElectroHogar.'}
};

const ACTIVITIES_BY_COURSE={
  '4to':[
    {t:'Fundamentos de la electricidad',sub:'Naturaleza de la corriente y magnitudes básicas',date:'12–16 abril',color:'#51d8ed',challenge:'Comprende cómo se genera y circula la corriente eléctrica.',practice:['Observa fenómenos electrostáticos cotidianos y fuentes de alimentación.','¿Cuál es la diferencia entre corriente continua y corriente alterna?'],theory:['Estructura atómica, carga eléctrica y diferencia de potencial.','Corriente continua (CC) y corriente alterna (CA).','Unidades básicas: Voltio, Amperio y Ohmio.'],task:['Elabora un mapa conceptual de magnitudes eléctricas.','Identifica fuentes de CC y CA en el taller.'],reflect:'¿Por qué es importante conocer las magnitudes antes de conectar un equipo?',product:'Cuadro resumen de magnitudes y fuentes eléctricas.',tools:['Tinkercad'],quiz:[['¿En qué unidad se mide la tensión eléctrica?',['Amperio','Voltio','Ohmio'],1,'La tensión o diferencia de potencial se mide en voltios (V).'],['¿Qué tipo de corriente entrega una batería o pila?',['Corriente continua','Corriente alterna','Corriente trifásica'],0,'Las pilas y baterías entregan corriente continua (CC).'],['¿Qué magnitud representa la oposición al paso de la corriente?',['Tensión','Resistencia','Potencia'],1,'La resistencia eléctrica se opone al flujo de electrones.'],['¿Qué partículas del átomo se desplazan principalmente en un conductor metálico?',['Protones','Neutrones','Electrones'],2,'Los electrones libres son los portadores de carga en los metales.'],['¿En qué unidad se mide la intensidad de corriente eléctrica?',['Voltio (V)','Amperio (A)','Vatio (W)'],1,'La intensidad de corriente se mide en amperios (A).'],['¿Qué caracteriza a la corriente alterna (CA)?',['Cambia periódicamente de sentido y magnitud','Siempre tiene un solo polo fijo','Solo existe en pilas'],0,'La corriente alterna invierte su polaridad cíclicamente (por ejemplo, 50 Hz).'],['¿Qué elemento permite abrir o cerrar voluntariamente un circuito?',['Conductor','Interruptor','Resistencia fija'],1,'El interruptor controla el paso de la corriente eléctrica.'],['¿Qué ocurre si un material es un buen aislante eléctrico?',['Deja pasar corriente con facilidad','Impide el paso de corriente eléctrica','Genera voltaje propio'],1,'Los aislantes como el PVC o la cerámica bloquean la conducción eléctrica.'],['¿Cuál es la frecuencia habitual de la red eléctrica domiciliaria en Bolivia?',['50 Hz','12 Hz','400 Hz'],0,'La red domiciliaria opera a una frecuencia nominal de 50 Hz.'],['Para que exista circulación de corriente en un circuito básico se necesita…',['Solo un cable suelto','Una fuente, un camino cerrado y una carga','Únicamente un foco sin fuente'],1,'La corriente requiere diferencia de potencial y un circuito cerrado.']]},
    {t:'Seguridad y prevención eléctrica',sub:'Normas de taller y equipos de protección personal',date:'19–23 abril',color:'#ffb454',challenge:'Identifica riesgos eléctricos y aplica medidas preventivas.',practice:['Revisa las señales de seguridad del taller de Electricidad Industrial.','¿Qué ocurre cuando el cuerpo humano cierra un circuito?'],theory:['Efectos de la corriente eléctrica en el cuerpo humano.','Equipos de protección personal (EPP) y herramientas aisladas.','Reglas de oro para trabajar sin tensión.'],task:['Realiza una lista de verificación de seguridad en el taller.','Dibuja e identifica señales de advertencia eléctrica.'],reflect:'¿Por qué nunca se debe trabajar en circuitos energizados sin autorización?',product:'Guía ilustrada de seguridad eléctrica en taller.',tools:[],quiz:[['¿Qué herramienta es adecuada para trabajos eléctricos?',['Pinza sin aislación','Pinza con mango aislado certificado','Destornillador metálico'],1,'Las herramientas deben contar con mango aislante en buen estado.'],['¿Qué se debe verificar antes de intervenir un circuito?',['Ausencia de tensión','Color de la pared','Hora del día'],0,'Siempre se debe comprobar que el circuito esté desenergizado.'],['¿Cuál es un EPP básico en electricidad?',['Guantes dieléctricos y calzado aislante','Gorra de tela','Ninguno'],0,'El calzado aislante y guantes adecuados reducen el riesgo eléctrico.'],['¿Por qué el agua aumenta el peligro de choque eléctrico?',['Porque enfría los cables','Porque reduce la resistencia del cuerpo y facilita la conducción','Porque mejora el aislamiento'],1,'La humedad disminuye la resistencia eléctrica de la piel y el entorno.'],['¿Qué indica una señal triangular amarilla con un rayo negro?',['Salida de emergencia','Peligro de riesgo eléctrico','Zona de comedor'],1,'Es la señal normalizada internacional de advertencia por riesgo eléctrico.'],['¿Qué debes hacer si un compañero sufre una descarga y sigue en contacto con la fuente?',['Agarrarlo directamente con las manos','Cortar la alimentación eléctrica primero o usar un elemento aislante seco','Echarle agua'],1,'Nunca se debe tocar directamente a una persona energizada; primero se corta la energía.'],['¿Por qué no se deben usar anillos, relojes o cadenas metálicas en el taller eléctrico?',['Porque se ensucian','Porque son conductores y pueden provocar cortocircuitos o quemaduras','Porque pesan mucho'],1,'Los objetos metálicos pueden hacer contacto accidental con partes activas.'],['¿Cuál es la primera regla de oro para trabajar sin tensión?',['Desconectar o abrir todas las fuentes de alimentación','Pintar el tablero','Conectar más cargas'],0,'El corte efectivo de todas las fuentes es el primer paso obligatorio.'],['¿Qué significa bloquear y etiquetar un interruptor antes de dar mantenimiento?',['Dejarlo encendido','Impedir que alguien lo vuelva a energizar accidentalmente','Quitarle la tapa'],1,'El bloqueo y señalización evitan reconexiones inesperadas durante el trabajo.'],['En el taller educativo, las prácticas iniciales de estudiantes deben realizarse…',['Directamente en líneas de alta tensión','Con baja tensión aislada y supervisión docente','Sin revisar las conexiones'],1,'La supervisión docente y baja tensión protegen la integridad del estudiante.']]},
    {t:'Magnitudes y ley de Ohm',sub:'Cálculo y medición práctica con multímetro',date:'26–30 abril',color:'#b7a4ff',challenge:'Relaciona voltaje, corriente y resistencia en un circuito.',practice:['Observa el uso correcto del multímetro digital en escala de voltios y ohmios.','¿Cómo cambia la corriente si aumenta la resistencia?'],theory:['Ley de Ohm: V = I × R y despejes básicos.','Uso correcto del voltímetro, amperímetro y óhmetro.','Código de colores de resistencias.'],task:['Simula variaciones de tensión y resistencia en el laboratorio virtual.','Resuelve 5 ejercicios prácticos de ley de Ohm.'],reflect:'¿Cómo ayuda la ley de Ohm a prevenir sobrecargas en un circuito?',product:'Hoja de cálculos y lecturas simuladas.',tools:['Tinkercad','EduVolt'],quiz:[['Si V = 12 V y R = 6 Ω, ¿cuánto vale la corriente I?',['2 A','72 A','0.5 A'],0,'Por ley de Ohm: I = V / R = 12 / 6 = 2 A.'],['¿Cómo se conecta un voltímetro para medir tensión?',['En paralelo con la carga','En serie abriendo el cable','Sin puntas'],0,'El voltímetro siempre se conecta en paralelo.'],['Si la resistencia sube y el voltaje no cambia, la corriente…',['Aumenta','Disminuye','Se vuelve infinita'],1,'Corriente y resistencia son inversamente proporcionales.'],['¿Cómo se mide la resistencia eléctrica con un óhmetro?',['Con el circuito energizado a plena carga','Con el componente desconectado y sin tensión','En cortocircuito'],1,'El óhmetro debe usarse siempre sin tensión en el componente.'],['Si circula I = 3 A por una resistencia de R = 10 Ω, ¿qué tensión cae en ella?',['3.3 V','30 V','13 V'],1,'Por ley de Ohm: V = I × R = 3 × 10 = 30 V.'],['¿Cómo se conecta un amperímetro tradicional en un circuito?',['En serie con la carga','En paralelo directo a la fuente','Solo tocando un borne'],0,'El amperímetro se intercala en serie para que la corriente pase por él.'],['Si una resistencia marca V = 24 V e I = 2 A, ¿cuál es su valor óhmico?',['48 Ω','12 Ω','22 Ω'],1,'R = V / I = 24 / 2 = 12 Ω.'],['En el código de colores de 4 bandas, ¿qué indica la tercera banda?',['La tolerancia','El multiplicador (cantidad de ceros)','La tensión máxima'],1,'Las dos primeras bandas son dígitos y la tercera es el multiplicador.'],['¿Qué ocurre con la corriente si se duplica el voltaje manteniendo R constante?',['Se reduce a la mitad','Se duplica','No cambia'],1,'La corriente es directamente proporcional al voltaje aplicado.'],['¿Qué indica "OL" o "1." en la pantalla de un multímetro digital al medir resistencia?',['Cortocircuito perfecto','Circuito abierto o valor fuera de rango','Batería cargada al 100%'],1,'Indica sobrecarga o circuito abierto (resistencia infinita en esa escala).']]},
    {t:'Conductores y empalmes',sub:'Calibres, aislantes y técnicas de unión',date:'3–7 mayo',color:'#65a9ff',challenge:'Realiza empalmes firmes, seguros y bien aislados.',practice:['Compara cables unifilares y multifilares de distintos calibres.','¿Por qué un empalme flojo produce calentamiento?'],theory:['Tipos de conductores de cobre, calibres AWG y sección en mm².','Empalmes cola de rata, prolongación (Western Union) y derivación en T.','Aislación con cinta aislante y borneras de conexión.'],task:['Practica 3 tipos de empalmes con supervisión docente (sin energía).','Identifica aplicaciones según el calibre del conductor.'],reflect:'¿Qué consecuencias trae usar un cable demasiado delgado para una carga?',product:'Muestrario de empalmes básicos rotulados.',tools:[],quiz:[['¿Para qué sirve el empalme en derivación (T)?',['Unir dos cables en línea recta','Sacar una derivación desde una línea principal','Cortar el circuito'],1,'La derivación en T permite alimentar un ramal desde la línea principal.'],['¿Qué material es el más usado como conductor domiciliario?',['Plástico','Cobre','Madera'],1,'El cobre ofrece excelente conductividad eléctrica.'],['¿Qué debe hacerse después de realizar un empalme?',['Dejarlo descubierto','Aislarlo adecuadamente o usar bornera','Mojarlo'],1,'Todo empalme debe quedar correctamente aislado.'],['¿Qué ventaja tiene un cable multifilar (flexible) frente a un alambre rígido?',['Mayor flexibilidad para canalizaciones con curvas','No conduce electricidad','No necesita aislación'],0,'Al estar formado por varios hilos finos, se adapta mejor a curvas y vibraciones.'],['En el sistema americano AWG, a medida que el número del calibre es MAYOR (ej. 18 AWG vs 12 AWG), el cable es…',['Más grueso','Más delgado','Igual de grueso'],1,'En AWG, un número mayor indica menor diámetro y menor sección.'],['¿Para qué se utiliza el empalme tipo Western Union (prolongación)?',['Unir dos conductores en línea recta soportando tracción mecánica','Conectar un foco directamente','Medir resistencia'],0,'Brinda firmeza mecánica al prolongar dos conductores en línea.'],['¿Por qué es peligroso un empalme flojo o mal apretado?',['Ahorra energía','Genera resistencia de contacto, chispas y calentamiento','Mejora el voltaje'],1,'Los falsos contactos producen puntos calientes y riesgo de incendio.'],['¿Cuál es la función de la cubierta de PVC de un conductor eléctrico?',['Aislar el cobre y protegerlo mecánicamente','Aumentar la corriente','Enfriar el aire'],0,'El aislante evita contactos accidentales y cortocircuitos entre fases.'],['¿Qué herramienta permite retirar el aislante sin dañar los hilos de cobre?',['Sierra metálica','Pelacables calibrado','Martillo'],1,'El pelacables retira el PVC sin mellar ni cortar el conductor.'],['¿Dónde deben quedar alojados los empalmes en una instalación reglamentaria?',['Dentro de cajas de derivación accesibles','Enterrados directamente en el cemento sin caja','Colgando al aire'],0,'Los empalmes deben quedar protegidos dentro de cajas de registro o derivación.']]},
    {t:'Circuitos en serie y paralelo',sub:'Comportamiento de la tensión y la corriente',date:'10–21 mayo',color:'#e5a4ff',challenge:'Diferencia conexiones en serie, paralelo y mixtas.',practice:['Observa qué pasa con dos lámparas en serie si una se desconecta.','¿Cómo están conectadas las luces en una vivienda?'],theory:['Características de un circuito en serie (corriente única).','Características de un circuito en paralelo (tensión constante).','Cálculo de resistencia equivalente básica.'],task:['Arma y prueba circuitos serie y paralelo en el simulador.','Compara el brillo de lámparas en ambas configuraciones.'],reflect:'¿Por qué las instalaciones domiciliarias usan conexión en paralelo?',product:'Cuadro comparativo y esquemas serie vs. paralelo.',tools:['Tinkercad'],quiz:[['En un circuito en paralelo, si se quema una lámpara, las demás…',['Se apagan todas','Siguen encendidas','Explotan'],1,'Cada rama en paralelo es independiente y recibe la misma tensión.'],['En un circuito en serie, ¿qué magnitud es igual en todos los elementos?',['La corriente','La resistencia','La potencia siempre'],0,'En serie hay un solo camino, por lo que la corriente es la misma.'],['¿Cómo se conectan los tomacorrientes de una casa?',['En serie','En paralelo','En cortocircuito'],1,'Se conectan en paralelo para recibir el voltaje nominal.'],['Si conectas dos resistencias de 10 Ω en serie, la resistencia total equivalente es…',['5 Ω','20 Ω','100 Ω'],1,'En serie las resistencias se suman: Rt = R1 + R2 = 20 Ω.'],['Si conectas dos resistencias iguales de 10 Ω en paralelo, la resistencia total es…',['20 Ω','5 Ω','10 Ω'],1,'En paralelo con dos resistencias iguales, Rt = R / 2 = 5 Ω.'],['En un circuito en serie de dos focos conectados a 12 V, ¿qué ocurre con el voltaje?',['Cada foco recibe 12 V completos','El voltaje total se reparte entre ambos focos','El voltaje se vuelve cero'],1,'En serie, la tensión aplicada se divide entre las cargas según su resistencia.'],['¿Qué sucede en un circuito en paralelo cuando agregas una nueva rama con otra carga?',['La corriente total entregada por la fuente aumenta','La corriente total disminuye a cero','Se apagan las otras ramas'],0,'Cada nueva rama en paralelo demanda corriente adicional de la fuente.'],['¿Cuál de estos ejemplos funciona típicamente en serie?',['Las luces de una habitación','El interruptor de control y su lámpara','Los electrodomésticos de la cocina'],1,'El interruptor se conecta en serie con la lámpara para poder interrumpir su corriente.'],['En un circuito mixto existen…',['Solo resistencias en serie','Combinación de tramos en serie y tramos en paralelo','Ninguna fuente de energía'],1,'Un circuito mixto combina agrupaciones en serie y en paralelo.'],['En un circuito paralelo, la tensión en cada rama respecto a la fuente es…',['La misma en todas las ramas','Diferente siempre','Nula'],0,'Todos los elementos en paralelo comparten los mismos dos nodos de tensión.']]},
    {t:'Energía y potencia eléctrica',sub:'Efecto térmico y consumo básico',date:'24–28 mayo',color:'#52dfb1',challenge:'Calcula la potencia consumida por aparatos simples.',practice:['Lee las etiquetas de potencia (W) en cargadores y focos.','¿Por qué un calentador consume más que un foco LED?'],theory:['Potencia eléctrica P = V × I y unidad Watt (W).','Efecto Joule: transformación de energía eléctrica en calor.','Cálculo simple de energía en kWh.'],task:['Registra la potencia de 5 artefactos del hogar.','Experimenta con el modelo de efecto Joule en el laboratorio.'],reflect:'¿Cómo podemos reducir el consumo eléctrico innecesario en el hogar?',product:'Registro de potencias y cálculo de consumo semanal.',tools:[],quiz:[['¿En qué unidad se mide la potencia eléctrica?',['Voltio','Watt (Vatio)','Ohmio'],1,'La potencia eléctrica se expresa en Watts (W).'],['Si un foco trabaja a 12 V y 0.5 A, su potencia es…',['6 W','24 W','12.5 W'],0,'P = V × I = 12 × 0.5 = 6 W.'],['¿Qué magnitud usa la factura eléctrica para medir el consumo?',['kWh (kilovatio-hora)','Ohmios','Amperios'],0,'La energía consumida se factura en kilovatios-hora (kWh).'],['¿Cuántos Watts equivalen a 1 kilovatio (1 kW)?',['100 W','1000 W','10 W'],1,'El prefijo "kilo" equivale a mil (1 kW = 1000 W).'],['¿Qué fórmula permite calcular la potencia disipada en una resistencia conociendo corriente y resistencia?',['P = I² × R','P = R / I','P = V + R'],0,'Combinando P = V×I y V = I×R se obtiene P = I² × R.'],['Si una plancha de 1000 W funciona durante 2 horas, ¿cuánta energía consume?',['0.5 kWh','2 kWh','2000 kWh'],1,'E = P × t = 1 kW × 2 h = 2 kWh.'],['¿Qué fenómeno transforma la energía eléctrica en calor al circular corriente por una resistencia?',['Efecto fotoeléctrico','Efecto Joule','Efecto piezoeléctrico'],1,'El efecto Joule explica el calentamiento de conductores y resistencias.'],['Si un foco LED de 10 W ilumina parecido a uno incandescente de 60 W, ¿cuál es más eficiente?',['El incandescente de 60 W','El LED de 10 W','Consumen exactamente lo mismo'],1,'El LED entrega iluminación similar consumiendo seis veces menos energía.'],['¿En qué unidad del Sistema Internacional se mide la energía térmica o trabajo eléctrico?',['Joule (J)','Hertz (Hz)','Tesla (T)'],0,'La energía se mide en Joules (J = W × s).'],['¿Qué acción ayuda directamente a reducir el consumo eléctrico en el hogar?',['Dejar luces encendidas sin uso','Aprovechar iluminación natural y usar equipos eficientes LED','Usar cables más largos sin necesidad'],1,'Apagar cargas ociosas y elegir luminarias eficientes disminuye los kWh consumidos.']]},
    {t:'Simbología eléctrica básica',sub:'Lectura e interpretación de planos iniciales',date:'31 mayo–4 junio',color:'#ff926e',challenge:'Representa circuitos mediante símbolos normalizados.',practice:['Observa símbolos de interruptor, lámpara, fuente y fusible.','¿Por qué usamos símbolos universales en electricidad?'],theory:['Simbología normalizada básica (IEC / NB).','Diferencia entre esquema pictórico y esquema esquemático.','Trazado ordenado de líneas y nodos de conexión.'],task:['Traduce un dibujo pictórico a esquema simbólico.','Elabora una tabla con 10 símbolos eléctricos básicos.'],reflect:'¿Qué problemas surgirían si cada técnico inventara sus propios símbolos?',product:'Lámina de simbología y esquemas normalizados.',tools:['EduVolt'],quiz:[['¿Para qué sirve la simbología eléctrica?',['Decorar el plano','Comunicar diseños de forma clara y universal','Aumentar el voltaje'],1,'Permite que cualquier técnico interprete correctamente un circuito.'],['Un círculo con una X adentro suele representar…',['Una lámpara o punto de luz','Una batería','Un motor trifásico'],0,'Es el símbolo estándar de una lámpara.'],['¿Qué indica un punto relleno en el cruce de dos cables en un esquema?',['Que no se tocan','Que existe conexión o nodo eléctrico','Que está roto'],1,'Un nodo indica unión eléctrica entre conductores.'],['¿Qué diferencia un esquema pictórico de un esquema simbólico?',['El pictórico muestra dibujos reales; el simbólico usa símbolos normalizados','No hay diferencia','El simbólico no lleva líneas'],0,'Los esquemas técnicos usan símbolos estandarizados para mayor claridad.'],['¿Qué representa una línea corta y gruesa junto a una línea larga y delgada en CC?',['Un interruptor','Una pila o batería (fuente CC)','Un foco'],1,'Es el símbolo clásico de una celda o fuente de corriente continua.'],['Un rectángulo con una línea atravesándolo por el centro representa normalmente…',['Un fusible','Una antena','Un timbre'],0,'Es el símbolo normalizado IEC de un fusible de protección.'],['¿Por qué es importante el trazado ortogonal (líneas rectas horizontales y verticales) en un plano?',['Para que el plano sea ordenado, legible y sin confusiones','Porque la corriente solo viaja en ángulo recto','Para gastar más tinta'],0,'El orden gráfico facilita el seguimiento de cada rama del circuito.'],['¿Qué indica el símbolo de tres líneas paralelas decrecientes en forma de triángulo invertido?',['Puesta a tierra','Interruptor simple','Motor eléctrico'],0,'Representa la conexión a tierra de protección.'],['¿Qué símbolo representa un interruptor unipolar abierto?',['Una línea quebrada o brazo levantado entre dos contactos','Dos círculos pegados','Un triángulo relleno'],0,'Muestra el contacto móvil separado del punto fijo.'],['¿Qué entidad internacional estandariza gran parte de la simbología eléctrica moderna?',['IEC (Comisión Electrotécnica Internacional)','FIFA','OMS'],0,'La norma IEC 60617 regula los símbolos gráficos para esquemas eléctricos.']]},
    {t:'Tablero de prácticas inicial',sub:'Montaje básico de iluminación con interruptor',date:'7–11 junio',color:'#f8c94c',challenge:'Integra lo aprendido en un tablero didáctico seguro.',practice:['Revisa un tablero de práctica desenergizado de baja tensión.','¿En qué conductor debe conectarse el interruptor?'],theory:['Conexión de fuente de baja tensión, interruptor simple y lámpara.','Verificación de continuidad antes de energizar.','Orden, limpieza y sujeción de conductores.'],task:['Dibuja el esquema del tablero y verifica las conexiones.','Realiza la prueba funcional con baja tensión y supervisión docente.'],reflect:'¿Qué verificaciones de seguridad realizaste antes de encender el tablero?',product:'Tablero inicial funcionando a baja tensión y ficha técnica.',tools:['Tinkercad','EduVolt'],quiz:[['¿Cómo se conecta el interruptor respecto a la lámpara?',['En serie con la línea de alimentación','En paralelo haciendo cortocircuito','Desconectado'],0,'El interruptor va en serie para abrir o cerrar el paso de corriente.'],['¿Qué se hace antes de energizar el tablero armado?',['Energizar rápido','Revisar el esquema, polaridad y continuidad con el docente','Tocar los cables'],1,'La revisión previa evita cortocircuitos y fallas.'],['¿Con qué tensión se recomienda iniciar prácticas básicas?',['Red directa sin protección','Baja tensión aislada y supervisada','Alta tensión'],1,'La baja tensión aislada garantiza seguridad didáctica.'],['¿Qué ocurre si conectas el interruptor en paralelo con la lámpara y lo cierras?',['La lámpara brilla más','Se produce un cortocircuito directo en la fuente','No pasa nada'],1,'Cerrar un interruptor en paralelo con la fuente crea un camino sin resistencia (cortocircuito).'],['¿Por qué deben sujetarse los conductores con canaletas, grapas o borneras en el tablero?',['Para mantener orden, evitar tirones y prevenir contactos accidentales','Solo por lujo','Para calentar el tablero'],0,'La sujeción mecánica evita desconexiones y fallas de aislamiento.'],['¿Qué instrumento confirma que no existe cortocircuito antes de energizar?',['El probador de continuidad del multímetro','Un termómetro','Una regla'],0,'La prueba de continuidad permite detectar uniones indebidas sin energía.'],['¿Por qué no deben quedar hilos de cobre sobresaliendo fuera de los bornes?',['Porque pueden hacer contacto con otro borne o carcasa','Porque se oxidan más rápido solamente','No afecta en nada'],0,'Los "bigotes" de cobre sueltos causan cortocircuitos y fugas.'],['¿Cuál es el orden correcto de montaje de un tablero didáctico?',['Conectar a la red y luego armar','Interpretar esquema, cablear sin tensión, revisar y recién energizar','Armar sin esquema'],1,'Siempre se cablea sin energía y se verifica antes de energizar.'],['Si la lámpara no enciende al cerrar el interruptor en la prueba, ¿qué debes hacer primero?',['Desenergizar y revisar continuidad y alimentación','Golpear la lámpara','Subir el voltaje al doble'],0,'Toda revisión o ajuste debe realizarse con el circuito desenergizado.'],['¿Qué documento debe acompañar al tablero terminado?',['Solo una foto borrosa','El esquema eléctrico, lista de materiales y registro de pruebas','Ninguno'],1,'La documentación técnica respalda el funcionamiento y seguridad del montaje.']]}
  ],
  '5to':[
    {t:'Instalaciones domiciliarias I',sub:'Acometida, medidor y tablero de distribución',date:'12–16 abril',color:'#51d8ed',challenge:'Comprende la estructura general de una instalación residencial.',practice:['Identifica el medidor y el tablero principal en una vivienda.','¿Qué diferencia hay entre fase, neutro y tierra?'],theory:['Partes de la instalación: acometida, medidor, tablero general y circuitos.','Código de colores de conductores (Fase, Neutro, Tierra).','Criterios básicos de la norma eléctrica boliviana NB 777.'],task:['Elabora un esquema de bloques de la instalación de una vivienda.','Identifica circuitos independientes de iluminación y tomas.'],reflect:'¿Por qué es recomendable separar el circuito de luces del de tomacorrientes?',product:'Diagrama general de distribución domiciliaria.',tools:['EduVolt'],quiz:[['¿Qué conductores llevan tensión activa respecto a tierra en un sistema monofásico?',['El conductor de fase','Solo la tierra física','Ninguno'],0,'La fase transporta la tensión respecto al neutro y tierra.'],['¿Por qué separar iluminación y tomacorrientes?',['Para mantener luz si falla un tomacorriente','Para gastar más cable','No tiene utilidad'],0,'Aumenta la continuidad del servicio y facilita el mantenimiento.'],['¿Qué color suele identificarse para la puesta a tierra?',['Verde o verde/amarillo','Rojo vivo','Negro'],0,'El verde o verde-amarillo identifica al conductor de protección.'],['¿Qué equipo mide la energía eléctrica consumida por la vivienda para la empresa distribuidora?',['El medidor de energía (kWh)','El timbre','El conmutador'],0,'El medidor registra los kWh consumidos desde la acometida.'],['¿Qué es la acometida domiciliaria?',['El tramo que une la red de distribución pública con el medidor de la vivienda','Un foco del patio','El cable del televisor'],0,'Conecta el suministro externo con la entrada de la instalación interna.'],['¿Qué norma técnica rige las instalaciones eléctricas de baja tensión en Bolivia?',['NB 777','ISO 9001 únicamente','Código de tránsito'],0,'La Norma Boliviana NB 777 establece los requisitos de diseño y seguridad.'],['¿Qué color identifica convencionalmente al conductor Neutro?',['Azul claro o celeste','Amarillo fosforescente','Rojo'],0,'El azul claro/celeste es el color normalizado para el neutro.'],['¿Qué función cumple el tablero general de distribución?',['Alojar las protecciones principales y repartir los circuitos derivados','Decorar la sala','Guardar herramientas'],0,'Centraliza la maniobra y protección de todos los circuitos de la casa.'],['En una vivienda, ¿qué circuito suele requerir conductores de mayor sección?',['Iluminación LED','Tomacorrientes de fuerza / ducha eléctrica','Timbre de puerta'],1,'Las cargas de mayor potencia demandan conductores más gruesos.'],['¿Qué significa un esquema unifilar de tablero?',['Representa en una sola línea la estructura general y protecciones de cada circuito','Dibuja cada tornillo del tablero','No lleva datos'],0,'Simplifica la lectura de calibres, protecciones y derivaciones.']]},
    {t:'Circuitos de iluminación simple',sub:'Control de uno o varios puntos desde un interruptor',date:'19–23 abril',color:'#ffb454',challenge:'Diseña e instala puntos de luz simples de forma segura.',practice:['Analiza cómo se controla una lámpara desde un interruptor simple.','¿Por qué el interruptor debe cortar la fase y no el neutro?'],theory:['Conexión de interruptor simple, retorno y porta lámparas.','Control de dos lámparas en paralelo con un solo interruptor.','Cajas de derivación y entubado básico.'],task:['Dibuja el esquema unifilar y multifilar de 2 lámparas en paralelo.','Simula el circuito de iluminación antes del montaje.'],reflect:'¿Qué riesgo existe si el interruptor corta el neutro en lugar de la fase?',product:'Esquemas unifilar y multifilar de iluminación simple.',tools:['Tinkercad','EduVolt'],quiz:[['¿Qué cable va del interruptor hacia el centro del porta lámpara?',['El retorno (fase controlada)','La tierra','El neutro directo'],0,'El retorno lleva la fase controlada desde el interruptor.'],['¿Por qué el interruptor debe cortar la fase?',['Para que el portalámparas quede sin tensión al apagar','Para que brille más','Para ahorrar foco'],0,'Evita descargas al cambiar el foco con el interruptor apagado.'],['Si un interruptor controla 2 focos, los focos se conectan…',['En paralelo entre sí','En serie entre sí','Sin neutro'],0,'Los focos van en paralelo para recibir la tensión nominal.'],['¿Cuál es el calibre mínimo habitual para circuitos de iluminación domiciliaria?',['1.5 mm² (o 14 AWG según criterio)','10 mm²','0.25 mm²'],0,'La sección de 1.5 mm² es estándar para circuitos de iluminación residencial.'],['¿A qué parte del porta lámpara (rosca Edison) se recomienda conectar el Neutro?',['Al casquillo roscado lateral','Al contacto central del fondo','A la carcasa plástica'],0,'Conectar el neutro a la rosca reduce el riesgo de contacto accidental al enroscar el foco.'],['¿Qué función cumple la caja de derivación octogonal en el techo?',['Soportar la luminaria y alojar las conexiones de fase, neutro y retorno','Aumentar el voltaje','Enfriar el techo'],0,'Protege las uniones eléctricas y sirve de punto de fijación.'],['Si un interruptor simple tiene dos bornes, ¿qué cables se conectan en él?',['Fase de llegada y retorno hacia la lámpara','Fase y neutro juntos','Neutro y tierra'],0,'Nunca debe llegar neutro a un interruptor simple (haría cortocircuito al cerrar).'],['¿Qué ocurre si conectas Fase y Neutro a los dos bornes de un interruptor simple?',['El foco brilla el doble','Se produce un cortocircuito al accionar el interruptor','El interruptor mide corriente'],1,'Unir fase y neutro mediante un interruptor provoca un cortocircuito franco.'],['¿Qué ventaja ofrece un interruptor doble en una misma caja?',['Controlar dos circuitos o puntos de luz independientes desde un solo lugar','Duplicar el voltaje a 440 V','Sustituir a la llave térmica'],0,'Permite encender dos luminarias por separado desde la misma placa.'],['¿Qué ducto protege habitualmente a los conductores empotrados en pared?',['Tubo conduit o corrugado aislante','Tubería metálica sin aislamiento interno ni puesta a tierra','Ninguno'],0,'Las canalizaciones protegen los cables frente a golpes y humedad.']]},
    {t:'Conmutación y puntos de luz',sub:'Control de luminarias desde dos o más ubicaciones',date:'26–30 abril',color:'#b7a4ff',challenge:'Implementa circuitos conmutados para pasillos y gradas.',practice:['Observa el funcionamiento de un foco controlado desde dos extremos de un pasillo.','¿Qué diferencia física tiene un conmutador frente a un interruptor simple?'],theory:['Conmutador simple (3 bornes: común y dos viajeros).','Circuito escalera (dos conmutadores).','Esquema de cruzamiento para tres puntos de control.'],task:['Traza el esquema multifilar del circuito escalera.','Comprueba las 4 combinaciones posibles en el simulador.'],reflect:'¿En qué espacios de una vivienda o escuela es más útil la conmutación?',product:'Esquema y tabla de estados del circuito conmutado.',tools:['Tinkercad'],quiz:[['¿Cuántos bornes tiene un conmutador simple?',['2 bornes','3 bornes (común y dos viajeros)','1 borne'],1,'Tiene un borne común y dos terminales viajeros.'],['¿Cómo se llaman los dos cables que unen un conmutador con el otro?',['Cables viajeros o puentes','Cables de tierra','Cables de alta tensión'],0,'Se denominan viajeros y permiten alternar el camino de corriente.'],['¿Para qué sirve el circuito conmutado?',['Encender y apagar una luz desde dos lugares distintos','Aumentar la potencia del foco','Proteger contra rayos'],0,'Es ideal para pasillos, gradas y dormitorios amplios.'],['En un circuito escalera de 2 conmutadores, ¿qué se conecta al borne común del primer conmutador?',['La fase de alimentación','El neutro','La puesta a tierra'],0,'El primer común recibe la fase y el segundo común envía el retorno al foco.'],['¿Qué se conecta al borne común del segundo conmutador?',['El retorno hacia la lámpara','La tierra física','Nada'],0,'Desde el segundo común sale el retorno hacia la luminaria.'],['¿Qué dispositivo se intercala entre dos conmutadores si queremos controlar la luz desde TRES puntos?',['Una llave de cruzamiento (4 bornes)','Otro foco en serie','Un fusible'],0,'La llave de cruzamiento invierte los dos viajeros para añadir puntos intermedios.'],['En un circuito conmutado, ¿cuántas combinaciones de posición existen entre los dos conmutadores?',['2 combinaciones','4 combinaciones (2 encendidas y 2 apagadas)','8 combinaciones'],1,'Con 2 conmutadores hay 4 estados posibles; cambiar cualquiera de ellos invierte la luz.'],['¿Qué sucede si por error intercambias un cable viajero con el borne común de un conmutador?',['El circuito no conmutará correctamente en todas las posiciones','El foco cambia de color','Se duplica la frecuencia'],0,'Si el común está mal conectado, uno de los puntos dejará de controlar la luz.'],['¿En qué lugares de una vivienda es más recomendable instalar conmutación?',['Escaleras, pasillos largos y dormitorios (entrada y cabecera)','Dentro de un tomacorriente','En el medidor externo'],0,'Aporta comodidad y seguridad al evitar caminar a oscuras.'],['¿Cuántos conductores viajan entre las cajas de dos conmutadores simples en la ruta de los puentes?',['2 conductores viajeros','1 solo conductor','5 conductores'],0,'Se tienden dos cables viajeros dedicados entre ambos conmutadores.']]},
    {t:'Instalación de tomacorrientes',sub:'Tomas polarizadas, derivaciones y puesta a tierra',date:'3–7 mayo',color:'#65a9ff',challenge:'Dimensiona y conecta tomacorrientes domiciliarios seguros.',practice:['Identifica las ranuras de fase, neutro y tierra en un tomacorriente.','¿Qué pasa si se conectan muchos aparatos de alto consumo en un solo toma?'],theory:['Tomacorrientes bipolares con toma de tierra.','Calibre mínimo recomendado para circuitos de fuerza/tomas.','Polaridad correcta y conexión en guirnalda segura.'],task:['Elabora el plano de ubicación de tomacorrientes de una habitación.','Verifica las fallas comunes en el simulador de detectives eléctricos.'],reflect:'¿Por qué los adaptadores triples sobrecargados son un peligro en casa?',product:'Diagrama de circuito de tomacorrientes con tierra.',tools:['EduVolt'],quiz:[['¿Cuántos conductores llegan a un tomacorriente con protección?',['Solo 1','3 (Fase, Neutro y Tierra)','5'],1,'Debe contar con fase, neutro y puesta a tierra.'],['¿Por qué es importante respetar la polaridad en el tomacorriente?',['Por seguridad de los equipos y sus interruptores internos','Solo por estética','No importa'],0,'Muchos equipos interrumpen la fase internamente esperando la polaridad correcta.'],['¿Qué falla produce chispas y recalentamiento en un enchufe?',['Conexión floja o mal ajustada','Tener puesta a tierra','Usar cable adecuado'],0,'Un contacto flojo eleva la resistencia de contacto y genera calor.'],['¿Cuál es el calibre mínimo habitual recomendado para circuitos de tomacorrientes generales?',['2.5 mm² (o 12 AWG)','0.5 mm²','1.0 mm²'],0,'Los tomacorrientes soportan mayor carga que la iluminación y requieren al menos 2.5 mm².'],['¿A qué borne del tomacorriente se conecta el cable verde/amarillo?',['Al borne central o contacto de puesta a tierra','Al borne de fase','Al neutro'],0,'El borne de tierra se conecta al chasis de los equipos clase I para seguridad.'],['¿Qué riesgo genera conectar estufas, microondas y hervidores juntos en un mismo adaptador triple?',['Sobrecarga del tomacorriente y riesgo de incendio','Ahorro de energía','Enfriamiento del cable'],0,'Supera la corriente nominal del toma (generalmente 10 A o 16 A).'],['En zonas húmedas (baños y cocinas), ¿qué protección adicional es fundamental para tomacorrientes?',['Interruptor diferencial de alta sensibilidad (30 mA)','Cinta de papel','Ninguna'],0,'Protege a las personas ante contactos indirectos o fugas en presencia de humedad.'],['¿A qué altura mínima aproximada suelen instalarse los tomacorrientes generales respecto al piso terminado?',['30 cm (0.30 m)','2.50 m','Al ras del suelo sin caja'],0,'Ubicarlos a unos 30–40 cm evita daños por agua al limpiar el piso.'],['¿Cómo se conectan múltiples tomacorrientes dentro de un mismo circuito?',['En paralelo','En serie','En estrella sin neutro'],0,'Cada toma debe recibir la tensión nominal completa de la red.'],['¿Qué equipo requiere un circuito dedicado independiente desde el tablero en lugar de compartir tomas comunes?',['Una ducha eléctrica o aire acondicionado de alta potencia','Un cargador de celular','Una lámpara de escritorio'],0,'Las cargas de muy alta potencia deben tener su propio circuito y llave térmica.']]},
    {t:'Protecciones termomagnéticas',sub:'Interruptores térmicos y disyuntores diferenciales',date:'10–21 mayo',color:'#e5a4ff',challenge:'Comprende cómo actúan las protecciones en un tablero.',practice:['Observa un interruptor termomagnético (térmica) y un diferencial.','¿En qué se diferencia una sobrecarga de un cortocircuito?'],theory:['Principio térmico (sobrecarga) y magnético (cortocircuito).','Interruptor diferencial (30 mA) para protección de personas.','Curvas de disparo básicas (B, C) y capacidad nominal.'],task:['Analiza casos de falla en el simulador de protecciones.','Dibuja la secuencia correcta de conexión en un tablero domiciliario.'],reflect:'¿Por qué una llave térmica no sustituye a un interruptor diferencial?',product:'Cuadro comparativo entre termomagnético y diferencial.',tools:['EduVolt'],quiz:[['¿Qué protege principalmente el interruptor diferencial de 30 mA?',['La vida de las personas ante fugas a tierra','Solo los focos','El medidor externo'],0,'Detecta fugas de corriente a tierra y desconecta rápidamente.'],['¿Qué fenómeno activa la parte magnética de una llave térmica?',['Un cortocircuito (corriente muy alta instantánea)','Una lámpara apagada','Un reloj horario'],0,'La bobina magnética actúa de forma instantánea ante cortocircuitos.'],['¿Dónde se instala el interruptor general?',['En el tablero principal de distribución','Dentro del foco','En el enchufe del televisor'],0,'Va en la cabecera del tablero de distribución.'],['¿Qué fenómeno activa la lámina bimetálica (parte térmica) de un interruptor termomagnético?',['Una sobrecarga sostenida en el tiempo','Un apagón externo','La luz solar'],0,'El exceso moderado pero prolongado de corriente calienta y curva el bimetal.'],['¿Qué mide la corriente nominal (In) grabada en una térmica (ej. C16)?',['La corriente máxima de trabajo continuo (16 A) sin disparar','El voltaje en voltios','La longitud del cable'],0,'Indica 16 A nominales con curva de disparo tipo C.'],['¿Qué debe protegerse primero al dimensionar una llave termomagnética?',['La capacidad máxima de corriente del conductor (cable) del circuito','El color de la caja','El precio del foco'],0,'La térmica debe disparar antes de que el cable se sobrecaliente y dañe su aislación.'],['¿Qué ocurre si instalas una térmica de 40 A para proteger un cable delgado de 1.5 mm²?',['El cable puede quemarse antes de que la térmica dispare','Funciona más rápido','No consume energía'],0,'Es un error grave de dimensionamiento: la protección queda sobredimensionada.'],['¿Para qué sirve el botón "T" (Test) que trae todo interruptor diferencial?',['Para comprobar periódicamente que el mecanismo de disparo funciona','Para subir el voltaje','Para apagar la luz del baño'],0,'Simula una pequeña fuga interna y debe hacer saltar el diferencial al presionarlo.'],['¿Qué característica define a una curva de disparo tipo C frente a la tipo B?',['Tolera picos de arranque ligeramente mayores (5 a 10 veces In)','No protege cortocircuitos','Solo sirve para pilas'],0,'La curva C es la más usada en viviendas y pequeñas cargas inductivas.'],['¿Por qué una llave termomagnética NO reemplaza al interruptor diferencial?',['Porque la térmica no detecta fugas pequeñas de 30 mA hacia una persona','Porque son del mismo tamaño','Sí lo reemplaza siempre'],0,'Cada dispositivo protege ante riesgos distintos: la térmica protege cables/equipos y el diferencial protege vidas.']]},
    {t:'Señalización y timbres',sub:'Circuitos de llamada y mando a baja tensión',date:'24–28 mayo',color:'#52dfb1',challenge:'Diseña sistemas de aviso acústico para viviendas.',practice:['Explora un timbre eléctrico con pulsador y transformador.','¿Por qué muchos timbres usan transformador a 12 V o 24 V?'],theory:['Pulsadores normalmente abiertos (NA) y zumbadores.','Transformadores reductores para circuitos de mando.','Señalización luminosa y acústica combinada.'],task:['Diseña el esquema de timbre con pulsador en puerta y señal en interior.','Prueba el modelo acústico en el laboratorio virtual.'],reflect:'¿Qué ventajas ofrece trabajar los pulsadores de timbre con baja tensión?',product:'Esquema eléctrico de circuito de timbre residencial.',tools:['Tinkercad'],quiz:[['¿Qué contacto utiliza un pulsador de timbre?',['Normalmente Abierto (NA)','Normalmente Cerrado (NC)','Interruptor fijo'],0,'El contacto NA solo cierra el circuito mientras se presiona.'],['¿Qué función cumple el transformador en un timbre de 12 V?',['Reducir la tensión de red a baja tensión segura','Aumentar a 1000 V','Generar sonido directo'],0,'Reduce el voltaje para mayor seguridad en el pulsador exterior.'],['¿Qué dispositivo convierte la corriente en señal sonora?',['Zumbador o timbre','Tomacorriente','Llave térmica'],0,'El zumbador o timbre genera la señal acústica.'],['¿Qué ventaja ofrece usar 12 V o 24 V en el pulsador ubicado en la puerta exterior?',['Evita riesgos de descarga peligrosa si el pulsador se moja por lluvia','Hace más ruido solamente','No necesita cables'],0,'La muy baja tensión de seguridad protege a quien toca el pulsador a la intemperie.'],['En un timbre electromagnético clásico (campanilla), ¿qué componente atrae al martillo?',['Un electroimán (bobina con núcleo)','Un foco LED','Una resistencia de carbón'],0,'La bobina magnetizada atrae la armadura móvil para golpear la campana.'],['¿Qué ocurre si instalas un interruptor común en lugar de un pulsador para un timbre?',['El timbre quedaría sonando continuamente hasta volver a apagarlo','No sonaría nunca','Se convertiría en lámpara'],0,'El pulsador tiene retorno automático por resorte.'],['¿Qué símbolo se usa en planos para un pulsador normalmente abierto?',['Dos contactos abiertos con un puente móvil accionado por resorte','Un círculo con X','Una onda senoidal'],0,'Diferencia el accionamiento momentáneo de un interruptor fijo.'],['¿Es posible controlar un mismo timbre desde dos puertas distintas?',['Sí, conectando los dos pulsadores en paralelo','Sí, conectándolos en serie únicamente','No es posible'],0,'Al conectar dos pulsadores en paralelo, cualquiera de ellos cierra el circuito.'],['¿Qué ocurre si conectas dos pulsadores de timbre en serie?',['Ambos tendrían que presionarse al mismo tiempo para que suene','Sonaría todo el día','Explotaría el timbre'],0,'En serie, la corriente solo pasa si los dos contactos están cerrados simultáneamente.'],['¿Qué calibre de cable es suficiente para un timbre de baja tensión (12 V)?',['Cable delgado de señalización (ej. 0.5 mm² a 1.0 mm²)','Cable grueso de 16 mm²','Barra de cobre'],0,'La corriente de un timbre de baja tensión es muy pequeña.']]},
    {t:'Introducción a motores monofásicos',sub:'Principio de funcionamiento y control básico',date:'31 mayo–4 junio',color:'#ff926e',challenge:'Identifica las partes y bornera de un motor monofásico.',practice:['Observa la placa de características de un motor monofásico pequeño.','¿Qué función cumple el capacitor de arranque en un motor?'],theory:['Estator, rotor, bobina de trabajo y bobina de arranque.','Capacitor de arranque y sentido de giro.','Lectura de placa de datos (tensión, corriente, RPM, potencia).'],task:['Interpreta los datos de placa de un motor asignado.','Dibuja el esquema de conexión básica de un motor monofásico.'],reflect:'¿Por qué es clave respetar la tensión y corriente nominal de un motor?',product:'Ficha técnica interpretada de un motor monofásico.',tools:['EduVolt'],quiz:[['¿Qué dato indica la velocidad de giro de un motor?',['RPM (Revoluciones por minuto)','Ohmios','Lúmenes'],0,'Las RPM indican las vueltas por minuto del eje del motor.'],['¿Para qué sirve el capacitor en muchos motores monofásicos?',['Ayudar al desfase para el arranque del motor','Medir la temperatura','Pintar el rotor'],0,'Crea un desfase eléctrico que permite generar el par de arranque.'],['¿Dónde se consultan los valores nominales de un motor?',['En su placa de características','En el color del cable','En la caja de cartón únicamente'],0,'La placa metálica contiene todos los parámetros nominales.'],['¿Qué dos partes principales conforman un motor eléctrico rotativo?',['Estator (parte fija) y rotor (parte móvil)','Interruptor y fusible','Solo una bobina'],0,'El campo magnético del estator hace girar al rotor.'],['¿Qué nombre reciben los dos devanados internos de un motor monofásico de fase partida?',['Bobina de trabajo (principal) y bobina de arranque (auxiliar)','Bobina fría y tibia','Bobina de tierra y neutro'],0,'La interacción de ambas bobinas desfasadas produce el giro inicial.'],['¿Qué componente desconecta la bobina de arranque cuando el motor alcanza ~75% de su velocidad?',['El interruptor centrífugo','El tomacorriente','Un foco piloto'],0,'En motores con capacitor de arranque, el centrífugo abre el devanado auxiliar tras arrancar.'],['¿Cómo se invierte el sentido de giro en un motor monofásico de fase partida?',['Invirtiendo las conexiones de la bobina de arranque respecto a la de trabajo','Cambiando el enchufe de lugar','Bajando la térmica'],0,'Invertir la polaridad relativa de una sola bobina invierte el campo giratorio.'],['¿Qué significa "1 HP" aproximado en la placa de un motor?',['Un caballo de fuerza (~746 W de potencia mecánica)','1 voltio','100 amperios'],0,'1 HP equivale aproximadamente a 746 Watts.'],['¿Qué indica la letra "F" o "B" en "Clase de Aislamiento" de la placa?',['La temperatura máxima admisible que soporta el barniz aislante de las bobinas','El color de la pintura exterior','El país de fabricación'],0,'Indica el límite térmico del aislamiento del devanado.'],['¿Por qué debe conectarse la carcasa metálica del motor a puesta a tierra?',['Para proteger al operador si falla el aislamiento interno','Para que gire más rápido','Para enfriar el capacitor'],0,'Deriva corrientes de falla a tierra evitando descargas al tocar el motor.']]},
    {t:'Proyecto de instalación residencial',sub:'Plano multifilar y maqueta de vivienda básica',date:'7–11 junio',color:'#f8c94c',challenge:'Integra iluminación, tomas, conmutación y protección.',practice:['Revisa un plano arquitectónico simple de una vivienda de 2 ambientes.','¿Cómo ubicarías el tablero y los puntos de luz?'],theory:['Elaboración de plano eléctrico residencial básico.','Cómputo métrico aproximado de materiales.','Pruebas de continuidad y aislamiento en maqueta de baja tensión.'],task:['Diseña el plano eléctrico de una vivienda básica en equipo.','Arma la maqueta funcional a baja tensión y documenta en ElectroMax.'],reflect:'¿Qué aprendiste al pasar del plano teórico al montaje en maqueta?',product:'Plano eléctrico y maqueta residencial básica funcionando.',tools:['Tinkercad','EduVolt'],quiz:[['¿Qué debe incluir el tablero de la maqueta didáctica?',['Protección general y separación de circuitos','Cables sueltos sin orden','Conexión directa sin interruptor'],0,'Debe representar orden y protección de circuitos.'],['¿Qué se verifica antes de energizar la maqueta?',['Que no existan cortocircuitos entre líneas','Solo el color de la madera','Nada'],0,'La prueba de continuidad y revisión evita cortocircuitos.'],['¿Con qué alimentación se prueba la maqueta estudiantil?',['Baja tensión aislada y con supervisión docente','Red pública sin protecciones','Cualquier cable'],0,'La seguridad didáctica es prioritaria en toda práctica.'],['¿Qué es el cómputo métrico de materiales?',['El listado detallado y cuantificado de cables, cajas, llaves y luminarias necesarias','El peso del plano en papel','El número de estudiantes'],0,'Permite presupuestar y adquirir los insumos exactos para la obra.'],['¿En qué documento se plasma la ubicación física de llaves, tomas y luminarias sobre la vivienda?',['En el plano eléctrico en planta','En la factura de luz','En un diccionario'],0,'El plano en planta muestra la distribución espacial de la instalación.'],['¿Qué instrumento sirve para verificar continuidad punto a punto en la maqueta desenergizada?',['Multímetro en escala de continuidad / ohmios','Termómetro infrarrojo','Tacómetro'],0,'Confirma que cada cable va exactamente al borne correcto sin cortos.'],['¿Por qué es importante etiquetar cada circuito en el tablero de la vivienda?',['Para identificar rápidamente qué llave corta cada área en caso de falla o mantenimiento','Solo para que se vea lleno','No tiene importancia'],0,'El rotulado facilita maniobras rápidas y seguras.'],['Si un circuito de la maqueta no funciona en la prueba, ¿cuál es el procedimiento seguro?',['Desconectar la fuente, revisar el esquema y medir continuidad','Forzar la fuente con más voltaje','Desarmar toda la maqueta sin revisar'],0,'Siempre se diagnostica sin tensión siguiendo el plano.'],['¿Qué debe contener el informe técnico final del proyecto residencial?',['Planos, lista de materiales, procedimiento, pruebas y conclusiones','Solo la carátula','Únicamente el precio'],0,'Documenta todo el proceso técnico y formativo realizado en equipo.'],['¿Qué valor tiene construir una maqueta antes de realizar instalaciones reales?',['Permite practicar distribución, empalmes y pruebas sin riesgos de red directa','Ninguno','Solo decorar el aula'],0,'Consolida las habilidades prácticas en un entorno seguro y controlado.']]}
  ],
  '6to':[
    {t:'La ruta de la energía',sub:'Diseño y simulación de circuitos de fuerza',date:'12–16 abril',color:'#51d8ed',challenge:'Interpreta, representa y comprueba un circuito.',practice:['¿Cómo llega la energía eléctrica hasta una vivienda?','¿En qué se diferencian un esquema unifilar y uno multifilar?','Observa fotografías y ejemplos de instalaciones.'],theory:['Distribución de energía eléctrica y magnitudes eléctricas.','Simbología, esquemas unifilares y multifilares.','Caída de tensión y función de las protecciones.'],task:['Contrasta información técnica y respuestas de IA.','Simula un circuito y dibuja manualmente sus esquemas.','Monta y comprueba un circuito didáctico con orientación docente.'],reflect:'¿Cómo contribuye un esquema correcto a la seguridad de una instalación?',product:'Esquemas eléctricos y evidencia del montaje.',tools:['Tinkercad','EduVolt'],quiz:[['¿Qué representa un esquema unifilar?',['Cada conductor de manera individual','Un circuito de manera simplificada','Solo la potencia de una lámpara'],1,'El unifilar simplifica la representación de los circuitos.'],['¿Qué relación expresa la ley de Ohm en una resistencia?',['V = I × R','V = I / R','V = R / I'],0,'La tensión es el producto de corriente y resistencia.'],['¿Qué se debe hacer antes de un montaje?',['Energizar inmediatamente','Verificar esquema, componentes y seguridad','Omitir la revisión'],1,'La revisión previa ayuda a prevenir errores.'],['¿En qué etapas principales llega la energía desde la central hasta la vivienda?',['Generación, transmisión, distribución y acometida','Solo por cables subterráneos directos','Directo de la batería'],0,'El sistema eléctrico se divide en generación, transporte en alta tensión y distribución.'],['¿Qué función cumple una subestación transformadora en la distribución?',['Reducir o elevar niveles de tensión según la etapa de transporte o consumo','Generar música','Almacenar agua'],0,'Permite transportar energía a alta tensión con bajas pérdidas y distribuirla a baja tensión.'],['¿Qué muestra un esquema multifilar a diferencia del unifilar?',['Representa cada conductor e hilo de conexión de forma individual','No usa símbolos','Solo muestra la fachada de la casa'],0,'El multifilar detalla todas las conexiones físicas para el montaje.'],['¿Qué es la caída de tensión en un conductor?',['La pérdida de voltaje a lo largo del cable debido a su resistencia e intensidad','Cuando se cae un poste','El corte de luz total'],0,'Un cable largo o delgado provoca caída de tensión que afecta el rendimiento de las cargas.'],['¿Cuál es la función principal de las protecciones en un circuito de fuerza?',['Desconectar ante fallas (sobrecarga o cortocircuito) para proteger conductores y equipos','Aumentar el consumo','Encender las luces automáticamente'],0,'Evitan daños térmicos, incendios y accidentes.'],['¿Por qué es importante contrastar con fuentes técnicas las respuestas obtenidas con IA?',['Porque la IA puede cometer errores técnicos o no considerar la normativa local','No hace falta revisar nunca','Porque la IA siempre falla'],0,'El criterio técnico del estudiante valida siempre la normativa y los cálculos.'],['¿Qué dato permite calcular la caída de tensión aproximada en un tramo?',['Corriente de carga, longitud, sección y material del conductor','El color del techo','La marca del interruptor'],0,'Depende de la resistencia del tramo y la corriente que circula por él.']]},
{t:'Más allá de la luz',sub:'Experimentando con el efecto Joule',date:'19–23 abril',color:'#ffb454',challenge:'Comprende por qué la corriente eléctrica produce calor.',practice:['¿Por qué se calienta un conductor cuando circula corriente?','Observa la demostración con minas de grafito bajo supervisión.'],theory:['Efecto Joule y transformación de energía eléctrica en térmica.','Relación P = I²R para una resistencia.','Filamento de una lámpara incandescente.'],task:['Registra variaciones observadas durante la experiencia.','Analiza animaciones educativas y el montaje de iluminación.','Elabora una hoja de respuestas y conclusiones.'],reflect:'¿Cuándo es útil el calentamiento y cuándo representa un riesgo?',product:'Registro de la experimentación y conclusiones.',tools:[],quiz:[['¿Qué energía aparece por el efecto Joule?',['Térmica','Química exclusivamente','Nuclear'],0,'La resistencia disipa energía en forma de calor.'],['Con R constante, si I se duplica, ¿qué pasa con I²R?',['Se duplica','Se cuadruplica','No cambia'],1,'La potencia depende del cuadrado de la corriente.'],['¿Cómo debe hacerse la práctica con grafito?',['Directamente a la red','Con alimentación limitada y supervisión','Tocando el elemento caliente'],1,'Se requiere limitar la energía y evitar quemaduras.'],['¿Qué fórmula expresa la energía térmica total disipada por efecto Joule en un tiempo t?',['Q = I² × R × t','Q = I / R','Q = V + t'],0,'La energía disipada en Joules es el producto de la potencia I²R por el tiempo en segundos.'],['¿Qué material constituye el filamento tradicional de una lámpara incandescente?',['Tungsteno (wolframio)','Plástico PVC','Aluminio blando'],0,'El tungsteno soporta altísimas temperaturas sin fundirse rápidamente.'],['¿Por qué en una lámpara incandescente se encapsula el filamento en vidrio con gas inerte o vacío?',['Para evitar que el filamento se oxide y se queme al instante con el oxígeno','Para que pese más','Para cambiar el voltaje'],0,'Sin oxígeno el filamento incandescente dura cientos de horas.'],['¿En qué electrodomésticos se aprovecha útilmente el efecto Joule?',['Plancha, ducha eléctrica, estufa y tostadora','Motor de licuadora exclusivamente','Antena Wi-Fi'],0,'Todos ellos transforman energía eléctrica en calor útil mediante resistencias.'],['¿Cuándo representa el efecto Joule un riesgo grave en una instalación?',['En cables subdimensionados o empalmes flojos que se recalientan','Dentro de una estufa diseñada para ello','Cuando el circuito está apagado'],0,'El calentamiento no deseado deteriora aislamientos y provoca incendios.'],['¿Por qué los cables de transporte de energía se operan a muy alta tensión?',['Para reducir la corriente y minimizar las pérdidas por efecto Joule (I²R)','Para calentar el aire','Para usar cables de plástico'],0,'Al subir V para una misma potencia, baja I y las pérdidas I²R caen drásticamente.'],['¿Qué precaución física debe tomarse tras cortar la energía en la experiencia con grafito?',['Esperar a que se enfríe antes de tocarlo','Tocarlo inmediatamente','Sumergirlo en aceite caliente'],0,'La energía térmica residual tarda un tiempo en disiparse y puede causar quemaduras.']]},
{t:'Revolución lumínica',sub:'De la descarga en gases a la tecnología LED',date:'26–30 abril',color:'#b7a4ff',challenge:'Compara tecnologías de iluminación y fundamenta tu elección.',practice:['Observa lámparas incandescentes, fluorescentes y LED.','¿Por qué dos lámparas que iluminan de forma similar consumen diferente energía?'],theory:['Incandescencia, descarga en gases y electroluminiscencia.','Potencia, flujo luminoso y consumo energético.','Ventajas, limitaciones y manejo responsable.'],task:['Investiga en parejas y contrasta la información de IA con fuentes técnicas.','Interpreta esquemas y explora las simulaciones.','Elabora una tabla comparativa con una conclusión fundamentada.'],reflect:'¿Qué tecnología escogerías para tu vivienda y por qué?',product:'Tabla comparativa de tecnologías de iluminación.',tools:[],quiz:[['¿Qué unidad expresa el flujo luminoso?',['Watt','Lumen','Ohm'],1,'El lumen mide el flujo luminoso.'],['Para comparar consumo de dos lámparas, conviene considerar…',['Solo el precio','Un flujo luminoso similar','Solo el color exterior'],1,'Comparar luz equivalente permite evaluar mejor la eficiencia.'],['¿Qué ocurre en una lámpara incandescente?',['Un filamento caliente emite luz','Una antena produce luz','No se transforma energía'],0,'El filamento emite luz al alcanzar una temperatura elevada.'],['¿Qué principio físico utilizan los diodos emisores de luz (LED)?',['Electroluminiscencia en un semiconductor','Combustión de gas','Calentamiento de un filamento de carbón'],0,'Los LED emiten luz al circular corriente por una unión semiconductora.'],['¿Qué significa la eficiencia luminosa (lm/W)?',['Cantidad de lúmenes emitidos por cada Watt eléctrico consumido','El tamaño de la rosca','El precio en bolivianos'],0,'A mayor lm/W, más luz produce la lámpara con menor gasto energético.'],['¿Qué precaución ambiental requiere el descarte de tubos fluorescentes o focos ahorradores (CFL)?',['Contienen pequeñas cantidades de mercurio y deben gestionarse como residuo especial','Pueden romperse y tirarse al agua','Son abono orgánico'],0,'El mercurio es tóxico y exige manejo responsable al finalizar su vida útil.'],['¿Qué indica la temperatura de color medida en Kelvin (ej. 3000 K vs 6500 K)?',['El tono de luz: cálida (~3000 K) o fría (~6500 K)','La temperatura física del vidrio','El consumo en amperios'],0,'Describe el matiz cromático de la luz emitida.'],['¿Por qué una lámpara LED se calienta mucho menos que una incandescente?',['Porque convierte mayor porcentaje de energía en luz visible y menos en calor infrarrojo','Porque no usa electricidad','Porque tiene hielo dentro'],0,'Su alta eficiencia reduce las pérdidas térmicas.'],['¿Qué componente interno adapta la tensión de red alterna para alimentar los chips LED de CC?',['El driver o fuente electrónica interna','Un filamento de tungsteno','Un timbre'],0,'El driver rectifica y regula la corriente para los LED.'],['¿Qué criterio técnico respalda elegir iluminación LED en una vivienda o escuela?',['Menor consumo eléctrico, mayor vida útil y menor emisión de calor','Solo porque son blancos','Porque no necesitan interruptor'],0,'Combina ahorro económico, durabilidad y seguridad térmica.']]},
{t:'Energía a tu alcance',sub:'Instalación segura de tomacorrientes',date:'3–7 mayo',color:'#65a9ff',challenge:'Detectives eléctricos: identifica fallas y plantea soluciones.',practice:['Observa ejemplos de instalaciones domiciliarias.','¿Qué riesgos genera una conexión defectuosa?'],theory:['Función de los tomacorrientes y conductores.','Puesta a tierra, protecciones y criterios de seguridad.','Interpretación de esquemas y especificaciones.'],task:['Identifica fallas en casos simulados.','Elabora un diagrama y comprueba la propuesta virtualmente.','Monta un tablero didáctico desenergizado o de baja tensión según indicación docente.'],reflect:'¿Por qué una instalación debe ser segura además de funcional?',product:'Tablero didáctico y diagrama eléctrico.',tools:['EduVolt'],quiz:[['¿Qué finalidad tiene la puesta a tierra de protección?',['Aumentar el consumo','Contribuir a proteger ante fallas','Sustituir todas las protecciones'],1,'Forma parte de las medidas de protección eléctrica.'],['¿Cómo se estudia un cortocircuito de forma segura?',['Provocándolo en la red','Con un modelo o simulador','Tocando conductores'],1,'La simulación evita reproducir fallas peligrosas.'],['¿Qué se consulta antes de seleccionar conductores?',['Solo el color','Criterios técnicos y normativa aplicable','Solo el tamaño del enchufe'],1,'La selección depende de las condiciones del circuito.'],['¿Qué ocurre si una carcasa metálica tiene una fuga de fase y NO posee puesta a tierra?',['Queda energizada y puede electrocutar a quien la toque','Se vuelve más brillante','Se repara sola'],0,'Sin puesta a tierra ni diferencial, la persona cierra el circuito a tierra al tocarla.'],['¿Qué elementos componen un sistema básico de puesta a tierra?',['Electrodo (jabalina) enterrado, conductor de tierra y barra/bornes de tierra','Un foco y una pila','Solo cinta aislante'],0,'Conecta las masas metálicas hacia el terreno mediante baja resistencia.'],['¿Qué falla detecta el laboratorio "Detectives eléctricos" cuando un enchufe presenta holgura?',['Conexión floja o falso contacto','Exceso de puesta a tierra','Voltaje nulo'],0,'Las conexiones flojas producen calentamiento localizado y arcos eléctricos.'],['¿Por qué no debe conectarse un tomacorriente de 10 A a cargas de 25 A?',['Sobrepasa su capacidad nominal y puede fundirse','Aumenta la eficiencia','No entra el enchufe'],0,'Cada toma tiene un límite de corriente segura marcado por el fabricante.'],['¿Qué significa que un tablero didáctico esté desenergizado?',['Que está completamente aislado de toda fuente de tensión','Que está conectado pero apagado con cinta','Que funciona a 220 V'],0,'Permite trabajar con seguridad antes de la verificación docente.'],['¿Qué función cumple la polarización en tomacorrientes con clavijas diferenciadas?',['Mantener siempre identificada la fase respecto al neutro','Cambiar la frecuencia','Decorar la pared'],0,'Evita invertir fase y neutro en equipos sensibles.'],['¿Por qué una instalación debe ser segura además de funcional?',['Porque un circuito puede funcionar temporalmente pero poner en peligro vidas y bienes','Porque la seguridad no importa si enciende','Solo para pasar una inspección estética'],0,'La funcionalidad sin seguridad es inaceptable en electricidad industrial y domiciliaria.']]},
{t:'El sonido de la electricidad',sub:'Circuitos de señalización acústica',date:'10–21 mayo',color:'#e5a4ff',challenge:'Diseña tu propia alarma.',practice:['Explora zumbadores, timbres y electroimanes.','¿Cómo podemos transformar energía eléctrica en sonido?'],theory:['Electromagnetismo y señalización acústica.','Timbres, zumbadores y pulsadores.','Circuitos de mando y aplicaciones.'],task:['Investiga una necesidad de señalización.','Diseña y simula una alarma individual; monta un prototipo de baja tensión si es posible.','Documenta componentes, esquema, funcionamiento y mejoras.'],reflect:'¿Qué necesidad de tu comunidad podría atender un sistema de alarma?',product:'Propuesta individual de señalización acústica.',tools:['Tinkercad'],quiz:[['¿Qué hace un pulsador normalmente abierto al presionarlo?',['Cierra el contacto','Abre siempre el contacto','Aumenta el voltaje'],0,'Un contacto NA se cierra mientras se acciona.'],['¿Qué dispositivo puede producir una señal sonora?',['LDR','Zumbador','Fusible'],1,'El zumbador transforma una señal eléctrica en sonido.'],['¿Qué debe incluir tu propuesta?',['Solo el nombre','Necesidad, esquema y funcionamiento','Solo una foto'],1,'La documentación permite comprender y revisar el diseño.'],['¿Qué principio físico explica que una bobina con corriente atraiga una pieza metálica en un timbre?',['Electromagnetismo','Evaporación','Refracción óptica'],0,'La corriente crea un campo magnético en el electroimán.'],['¿En qué se diferencia un zumbador activo de un parlante pasivo simple?',['El zumbador activo genera tono al recibir tensión continua; el pasivo requiere señal oscilante','No se diferencian','El zumbador solo emite luz'],0,'El zumbador activo incorpora un oscilador interno.'],['¿Para qué sirven los circuitos de mando o señalización en entornos industriales o comunitarios?',['Para alertar eventos, emergencias o avisos de proceso de forma rápida','Para calentar agua','Para sustituir los tomacorrientes'],0,'Comunican estados críticos acústica o visualmente.'],['¿Qué ocurre si un pulsador normalmente cerrado (NC) es presionado?',['Abre el circuito interrumpiendo el paso de corriente','Cierra el circuito','Aumenta la resistencia a cero'],0,'Un contacto NC permanece cerrado en reposo y se abre al accionarlo (como en paradas de emergencia).'],['¿Cómo se puede hacer que una alarma siga sonando tras soltar un pulsador NA?',['Mediante un circuito de enclavamiento o retención (relé/contactor)','Usando cable más largo','Quitando la fuente'],0,'El enclavamiento mantiene energizada la señal hasta presionar un pulsador de paro.'],['¿Qué mejora práctica se puede incorporar a una alarma acústica para personas con discapacidad auditiva?',['Una señal luminosa intermitente (baliza LED) en paralelo','Subir la resistencia al máximo','Quitar el zumbador sin poner nada'],0,'La señalización visual complementa la acústica para mayor accesibilidad.'],['¿Con qué fuente es más seguro probar un prototipo estudiantil de alarma?',['Batería o fuente regulada de baja tensión (ej. 5 V – 12 V CC)','Conexión directa a 220 V CA','Red trifásica'],0,'Permite ensayar el diseño sin riesgo eléctrico para el estudiante.']]},
{t:'Hogares del futuro',sub:'Domótica, sensores e Internet de las Cosas',date:'24–28 mayo',color:'#52dfb1',challenge:'El desafío del sensor: investiga y experimenta individualmente.',practice:['Interactúa con la maqueta ESP32, sensores PIR y LDR, página web local y Telegram.','¿Cómo automatizarías las luces? ¿Qué sucede si se pierde Internet?'],theory:['Domótica: sensores, controladores y actuadores.','Controladores horarios analógicos y digitales.','Microcontroladores, conectividad y diferencias entre automatización local e IoT.'],task:['Investiga el sensor asignado por sorteo: terminales, características y aplicaciones.','Interpreta y simula el esquema cuando sea posible; verifica compatibilidad y monta a baja tensión.','Modifica condiciones del entorno, explica el fenómeno y documenta el circuito.'],reflect:'¿Cómo puede la domótica mejorar accesibilidad, seguridad y ahorro? ¿Qué limitaciones existen?',product:'Circuito individual con sensor y explicación técnica.',tools:['Tinkercad','Wokwi'],quiz:[['¿Qué detecta una LDR?',['Movimiento','Cambios de luminosidad','Sonido'],1,'Su resistencia varía con la luz incidente.'],['¿Cuál es la función de un actuador?',['Ejecutar una acción','Medir todas las variables','Almacenar fotos'],0,'El actuador ejecuta una acción física o eléctrica.'],['¿Puede una automatización local seguir funcionando sin Internet?',['Nunca','Sí, si está diseñada para ello','Solo mediante Telegram'],1,'El control local puede funcionar sin acceso a servicios externos.'],['¿Qué detecta un sensor PIR (infrarrojo pasivo)?',['Movimiento de cuerpos que emiten radiación infrarroja (calor)','Humedad del suelo','Nivel de voltaje de la red'],0,'Es muy usado en automatización de luces y alarmas de presencia.'],['En un sistema domótico, ¿qué rol cumple un microcontrolador como el ESP32?',['Leer sensores, procesar la lógica programada y comandar actuadores','Reemplazar los cables de potencia directamente','Generar electricidad solar'],0,'Actúa como el controlador inteligente del sistema.'],['¿Qué elemento permite que un microcontrolador de 3.3 V / 5 V controle una lámpara de mayor potencia de forma aislada?',['Un módulo relé (o optoacoplador/transistor)','Un pulsador manual sin bobina','Un fusible de vidrio'],0,'El relé aísla galvánicamente el circuito de control del circuito de potencia.'],['¿Qué diferencia la automatización local del IoT (Internet de las Cosas)?',['La local funciona en red interna sin depender de la nube; el IoT conecta dispositivos a Internet','El IoT no usa electricidad','Son exactamente lo mismo siempre'],0,'El control local garantiza autonomía aunque falle el proveedor de Internet.'],['¿Qué hace un controlador horario digital o analógico?',['Programa el encendido y apagado de cargas según franjas de hora','Mide la resistencia del aire','Multiplica los voltios'],0,'Automatiza rutinas repetitivas como alumbrado exterior o riego.'],['¿Cómo mejora la domótica el ahorro energético en una vivienda o escuela?',['Apagando luces automáticamente cuando hay suficiente luz natural o no hay presencia','Dejando todo encendido 24 horas','Aumentando la potencia de los focos'],0,'Evita consumos ociosos mediante sensores y horarios.'],['¿Qué limitación técnica o de seguridad debe considerarse al usar dispositivos IoT?',['Dependencia de red/energía, ciberseguridad y compatibilidad eléctrica','Que no usan código','Que funcionan sin mantenimiento eterno'],0,'La seguridad digital y la protección eléctrica deben diseñarse en conjunto.']]},
{t:'Potencia bajo control',sub:'Circuitos de fuerza y protecciones eléctricas',date:'31 mayo–4 junio',color:'#ff926e',challenge:'Dimensiona y protege: fundamenta decisiones técnicas.',practice:['Interpreta placas de características de equipos.','¿Por qué un dispositivo de protección puede dispararse?'],theory:['Magnitudes eléctricas y cálculo de cargas.','Sobrecarga, cortocircuito y fuga de corriente.','Función de interruptores termomagnéticos, diferenciales y contactores.'],task:['Resuelve casos en equipos y contrasta cálculos con fuentes técnicas e IA.','Diseña y simula esquemas antes del montaje.','Explica la selección técnica y registra evidencias.'],reflect:'¿Qué responsabilidad implica seleccionar una protección eléctrica?',product:'Cálculos, esquemas y propuesta de circuito de fuerza.',tools:['EduVolt'],quiz:[['¿Qué detecta un interruptor diferencial?',['Diferencia de corriente entre conductores activos','Color del cable','Solo potencia nominal'],0,'El diferencial detecta un desequilibrio de corrientes.'],['¿Para qué se usa un contactor?',['Medir temperatura','Maniobrar cargas eléctricas','Reemplazar toda protección'],1,'Un contactor permite controlar la conexión de una carga.'],['¿Basta conocer la corriente para elegir un conductor real?',['Sí','No, también importan instalación y criterios normativos','Solo si es cobre'],1,'Deben considerarse diversas condiciones técnicas y normativas.'],['¿Qué diferencia hay entre una sobrecarga y un cortocircuito?',['La sobrecarga es un exceso moderado y prolongado; el cortocircuito es una falla brusca de muy alta corriente','Son iguales','El cortocircuito consume menos corriente'],0,'Sus magnitudes y tiempos de actuación requeridos son distintos.'],['¿Qué parte de un contactor electromagnético recibe la señal de mando para cerrar sus contactos principales?',['La bobina (terminales A1 y A2)','Los bornes de tierra','La carcasa plástica'],0,'Al energizar A1–A2 se crea un campo magnético que cierra los contactos de fuerza.'],['¿Qué dispositivo suele acoplarse a un contactor para proteger un motor contra sobrecargas?',['Relé térmico de sobrecarga','Un foco incandescente','Un timbre'],0,'El relé térmico abre el circuito de mando si el motor supera su corriente nominal prolongadamente.'],['¿Qué información aporta la placa de características de una máquina eléctrica?',['Tensión nominal, corriente, potencia, frecuencia y factor de potencia/RPM','El nombre del dueño','El precio en tienda'],0,'Es la referencia oficial para dimensionar conductores y protecciones.'],['¿Por qué en tableros de fuerza se separa el circuito de mando del circuito de potencia?',['Para maniobrar cargas elevadas usando pulsadores y protecciones seguras de baja corriente','Para gastar el doble de dinero','No se separan nunca'],0,'Brinda seguridad al operador y flexibilidad de automatización.'],['¿Qué ocurre si un interruptor termomagnético se dispara repetidamente al conectar una carga?',['Indica una falla o sobrecarga real que debe investigarse antes de rearmar','Debe trabarse la palanca con alambre','Se debe cambiar por uno gigante sin revisar'],0,'Nunca se debe anular una protección; el disparo advierte una condición peligrosa.'],['¿Qué criterio influye además de la corriente al elegir un cable en un circuito largo?',['La caída de tensión y el método de instalación (temperatura, agrupamiento)','El día de la semana','El color del tablero'],0,'La temperatura ambiente, agrupamiento en ducto y caída de tensión reducen o condicionan la capacidad admisible.']]},
{t:'ElectroHogar',sub:'Diseño e integración de una vivienda electrificada',date:'7–11 junio',color:'#f8c94c',challenge:'Construye la vivienda del futuro.',practice:['Recupera los aprendizajes de las siete actividades anteriores.','¿Cómo diseñar una vivienda segura, funcional y eficiente?'],theory:['Integración de iluminación, tomacorrientes, señalización y protección.','Automatización mediante sensores y selección de componentes.','Planos, simulaciones y contrastación de información con IA.'],task:['Diseña en equipo una maqueta con materiales accesibles.','Integra iluminación, representación de tomas, señalización, protección y al menos un sensor; usa alimentación aislada de baja tensión.','Realiza pruebas, correcciones, exposición y documentación completa.'],reflect:'¿Cómo justificas tus decisiones de diseño, seguridad y eficiencia?',product:'Maqueta funcional y portafolio digital de ElectroHogar.',tools:['Tinkercad','EduVolt','Wokwi'],quiz:[['¿Qué debe integrar el proyecto?',['Solo luces','Circuitos, protección y al menos una automatización con sensor','Solo una carcasa'],1,'El proyecto integra los aprendizajes técnicos anteriores.'],['¿Qué alimentación se utiliza en las maquetas?',['Red eléctrica directa','Baja tensión aislada, bajo supervisión','Cualquier fuente disponible'],1,'Se prioriza la seguridad del montaje didáctico.'],['¿Qué debe registrarse en ElectroMax?',['Solo el resultado final','Diseño, procedimiento, evidencias, dificultades y conclusiones','Solo el nombre del equipo'],1,'La sistematización incluye el proceso y su reflexión.'],['¿Por qué es obligatorio simular y trazar planos antes de construir la maqueta de ElectroHogar?',['Para detectar errores de conexión y optimizar componentes antes del montaje físico','Solo para rellenar hojas','No sirve de nada'],0,'La planificación previa reduce fallas, retrabajos y desperdicio de material.'],['¿Qué sistemas mínimos articula la vivienda inteligente ElectroHogar?',['Iluminación, representación de tomacorrientes, señalización acústica, protección y automatización con sensor','Únicamente un foco con pila','Solo una maqueta de cartón sin circuitos'],0,'Integra todas las experiencias trabajadas en el ciclo formativo.'],['¿Qué ventaja ofrece incluir un sensor (LDR o PIR) en la maqueta ElectroHogar?',['Demuestra eficiencia energética y confort automatizado en la vivienda','Consume más batería sin razón','Elimina la necesidad de cables'],0,'Aplica la domótica vista en la actividad anterior a un caso real.'],['¿Cómo se valida la seguridad de la maqueta antes de su exposición?',['Verificando polaridad, aislamiento, continuidad y alimentación aislada con el docente','Conectándola directo al tomacorriente de la pared sin revisar','Ocultando los cables con cinta'],0,'Garantiza una exposición segura para estudiantes y visitantes.'],['¿Qué criterio permite justificar las decisiones de diseño en la defensa del proyecto?',['Seguridad eléctrica, funcionalidad, eficiencia energética y sustento técnico','Solo porque quedó bonito','Que se hizo rápido'],0,'La argumentación técnica respalda la competencia adquirida.'],['¿Por qué es valioso documentar también las dificultades encontradas durante el montaje?',['Porque muestra cómo se diagnosticaron y resolvieron problemas reales de ingeniería','Para bajar la nota','No debe documentarse'],0,'El aprendizaje técnico se fortalece al analizar y corregir fallas.'],['¿Qué papel cumple el portafolio digital de ElectroMax al cierre del proyecto?',['Sistematizar evidencias, esquemas, fotos y conclusiones de todo el proceso','Borrar las actividades anteriores','Sustituir el trabajo en equipo'],0,'Conserva la memoria técnica y formativa del proyecto innovador.']]}
  ]
};

const CAPACITIES={
  critico:{
    id:'critico',
    label:'Análisis crítico y diseño de soluciones eléctricas',
    short:'Análisis crítico y diseño',
    badgeClass:'cap-critico'
  },
  montaje:{
    id:'montaje',
    label:'Interpretación y montaje de circuitos eléctricos',
    short:'Interpretación y montaje',
    badgeClass:'cap-montaje'
  },
  formulacion:{
    id:'formulacion',
    label:'Formulación de preguntas y desarrollo de soluciones técnicas',
    short:'Formulación y soluciones técnicas',
    badgeClass:'cap-formulacion'
  }
};

// Asignación pedagógica por contenido: capacidad priorizada + simulador específico por tema
const ACTIVITY_PEDAGOGY={
  '4to':[
    {capacity:'formulacion',simType:'ohm',example:'Compara la corriente continua de una batería de 12 V con la corriente alterna de 220 V / 50 Hz en el taller.'},
    {capacity:'critico',simType:'detectives',example:'Antes de intervenir cualquier tablero, aplica las 5 reglas de oro y verifica ausencia de tensión.'},
    {capacity:'formulacion',simType:'ohm',example:'Mide tensión en paralelo y resistencia sin energía para calcular la intensidad con I = V / R.'},
    {capacity:'montaje',simType:'conductors',example:'Selecciona calibre AWG adecuado y realiza empalmes firmes dentro de cajas de derivación.'},
    {capacity:'montaje',simType:'series_parallel',example:'Observa por qué las luminarias de una vivienda van en paralelo y el interruptor en serie con su carga.'},
    {capacity:'critico',simType:'joule',example:'Calcula por qué una plancha o calentador transforma mayor energía en calor que una luminaria LED.'},
    {capacity:'montaje',simType:'symbology',example:'Traduce un esquema pictórico a símbolos normalizados IEC / NB para comunicar diseños con precisión.'},
    {capacity:'montaje',simType:'house',example:'Verifica continuidad y polaridad en baja tensión antes de energizar tu primer tablero didáctico.'}
  ],
  '5to':[
    {capacity:'critico',simType:'protections',example:'Analiza cómo se distribuye la energía desde la acometida y el medidor hacia circuitos independientes.'},
    {capacity:'montaje',simType:'lighting',example:'Conecta el interruptor sobre la fase para que el portalámparas quede desenergizado al apagar.'},
    {capacity:'montaje',simType:'conmutation',example:'Controla un punto de luz desde dos extremos de una grada o pasillo mediante cables viajeros.'},
    {capacity:'montaje',simType:'detectives',example:'Identifica fase, neutro y puesta a tierra en tomacorrientes polarizados para prevenir fallas.'},
    {capacity:'critico',simType:'protections',example:'Distingue la función del termomagnético (cables y cargas) frente al diferencial de 30 mA (personas).'},
    {capacity:'formulacion',simType:'alarm',example:'Diseña circuitos de llamada con pulsador normalmente abierto (NA) y baja tensión segura.'},
    {capacity:'formulacion',simType:'motor',example:'Interpreta la placa de características (HP, RPM, A) y el rol del capacitor de arranque.'},
    {capacity:'critico',simType:'house',example:'Integra plano multifilar, cómputo métrico y pruebas de continuidad en maqueta de baja tensión.'}
  ],
  '6to':[
    {capacity:'montaje',simType:'conductors',example:'Evalúa caída de tensión, calibre y esquemas unifilares/multifilares en circuitos de fuerza.'},
    {capacity:'formulacion',simType:'joule',example:'Analiza en qué casos la disipación térmica P = I²R es útil y cuándo genera riesgo de incendio.'},
    {capacity:'critico',simType:'lighting',example:'Contrasta flujo luminoso (lm), potencia (W) y eficiencia energética entre incandescente, CFL y LED.'},
    {capacity:'formulacion',simType:'detectives',example:'Diagnostica falsos contactos y ausencia de puesta a tierra en casos simulados sin riesgo.'},
    {capacity:'montaje',simType:'alarm',example:'Diseña e implementa señalización acústica/luminosa en baja tensión para una necesidad comunitaria.'},
    {capacity:'formulacion',simType:'arduino',example:'Experimenta control lógico en microcontroladores y distingue automatización local de IoT.'},
    {capacity:'critico',simType:'protections',example:'Dimensiona conceptualmente protecciones termomagnéticas, diferenciales y contactores.'},
    {capacity:'critico',simType:'house',example:'Integra iluminación, tomas, señalización, protecciones y sensores en ElectroHogar a baja tensión.'}
  ]
};

Object.entries(ACTIVITIES_BY_COURSE).forEach(([courseKey,list])=>{
  const meta=ACTIVITY_PEDAGOGY[courseKey]||[];
  list.forEach((act,idx)=>{
    const m=meta[idx]||{capacity:'critico',simType:'ohm',example:act.sub};
    act.id=`${courseKey}-a${idx+1}`;
    act.artIdx=idx;
    act.capacity=m.capacity;
    act.simType=m.simType;
    act.example=m.example;
    act.published=true;
    act.archived=false;
  });
});

const PARALLELS=['A','B','C','D'];
let activeAdminCourse='6to';
let activeAdminParallel='A';
let A=ACTIVITIES_BY_COURSE['6to'];

// ==============================================================================
// 3. ESTADO GLOBAL, ALMACENAMIENTO LOCAL, MIGRACIÓN Y PROGRAMACIÓN
// ==============================================================================
const links={
  Tinkercad:'https://www.tinkercad.com/circuits',
  Wokwi:'https://wokwi.com/',
  ESP32Labs:'https://esp-labs-web.vercel.app/#/?lang=en',
  ESP32Repo:'https://github.com/agharsallah/esp-labs-web',
  RoboticsLab:'https://robotics-lab-app.vercel.app/#uno'
};
const ATTENDANCE_STATES={
  P:{code:'P',label:'Presente',cls:'att-p'},
  R:{code:'R',label:'Retraso',cls:'att-r'},
  F:{code:'F',label:'Falta',cls:'att-f'},
  L:{code:'L',label:'Licencia',cls:'att-l'}
};
const KEY='electromax-pei-v1';
const SESSION_KEY='electromax-session-v1';
const defaultBranding={
  escuelaLogo:'img/escuela.jpeg',
  escuelaLogoLight:'',
  escuelaLogoDark:'',
  appLogo:'img/logo.jpeg',
  appLogoLight:'',
  appLogoDark:'',
  logoSize:46,
  logoUnmasked:false,
  logoTrimAlpha:true,
  bannerTitle:'ESFM',
  bannerScript:'“Mariscal Sucre”',
  appNameMain:'Electro',
  appNameAccent:'Max',
  appSubtitle:'Electricidad industrial',
  footerLine1:'PEI · Gestión 2027',
  footerLine2:'U.E. Max Fernández Rojas'
};
const defaultUsers={
  'cristian medina':{passHash:'sha256k:930f2fedd30ac34fd863cc1cf71c5978:10000:2a87bc981951415fdc448afa978a3b0f588e6197940485cb5179314f25e1c755',name:'CRISTIAN MEDINA',role:'teacher',course:'6to',parallel:'A',profileId:'teacher',active:true},
  'estudiante':{passHash:'sha256k:7ee9635d430408ea3a00d78e95f624ac:10000:e90ecb2716a54e34d8fee893fcfcb855499e07d31430901a6e2701b240e4fd69',name:'ESTUDIANTE',role:'student',course:'6to',parallel:'A',profileId:'demo',active:true}
};
const cloneDefaultActivities=()=>{
  const out={};
  ['4to','5to','6to'].forEach(c=>{
    out[c]=(ACTIVITIES_BY_COURSE[c]||[]).map(a=>JSON.parse(JSON.stringify(a)));
  });
  return out;
};
const freshSchedulesMap=(actsMap=cloneDefaultActivities())=>{
  const m={};
  ['4to','5to','6to'].forEach(c=>PARALLELS.forEach(p=>{
    const grp={};
    (actsMap[c]||[]).forEach((act,i)=>{
      grp[act.id]={enabled:i===0,startDate:'',endDate:''};
    });
    m[c+'-'+p]=grp;
  }));
  return m;
};
const fresh=()=>{
  const actsMap=cloneDefaultActivities();
  return {
    schemaVersion:4,
    theme:'dark',
    active:'demo',
    activitiesByCourse:actsMap,
    schedulesByCourse:freshSchedulesMap(actsMap),
    submissionsByCourse:{},
    libraryItems:[],
    externalLabs:[],
    customModules:[],
    questionBanks:{},
    crosswordsByAct:{},
    challengeConfig:{},
    disabledChallenges:{},
    glossaryTerms:(typeof GLOSSARY_TERMS!=='undefined'?GLOSSARY_TERMS.map(g=>({imageMediaId:'',...g})):[]),
    productions:[],
    productionMembers:[],
    productionFiles:[],
    productionAudit:[],
    wrongTagReports:[],
    messages:[],
    attendance:{},
    branding:{...defaultBranding},
    users:{...defaultUsers},
    profiles:[
      {id:'demo',name:'ESTUDIANTE',explored:{},reflections:{},xp:0,badges:[],favCalcs:[],favLibrary:[],seenNotifs:[],clockFormat:'24h',projects:[],rewardedClaims:{},personalRecords:{}},
      {id:'teacher',name:'CRISTIAN MEDINA',explored:{},reflections:{},xp:0,badges:[],favCalcs:[],favLibrary:[],seenNotifs:[],clockFormat:'24h',projects:[],rewardedClaims:{},personalRecords:{}}
    ]
  };
};

function migrateDB(raw){
  const base=fresh();
  if(!raw||typeof raw!=='object')return base;
  if(!raw.schemaVersion||raw.schemaVersion<3){
    try{localStorage.setItem('electromax-backup-pre-v3',JSON.stringify(raw));}catch{}
  }
  if(!raw.schemaVersion||raw.schemaVersion<4){
    try{localStorage.setItem('electromax-backup-pre-v4',JSON.stringify(raw));}catch{}
  }
  const out={...base,...raw,schemaVersion:4};
  delete out.threshold;

  // Preservar o inicializar actividades con IDs permanentes
  const actsMap=cloneDefaultActivities();
  if(raw.activitiesByCourse&&typeof raw.activitiesByCourse==='object'){
    ['4to','5to','6to'].forEach(c=>{
      if(Array.isArray(raw.activitiesByCourse[c])&&raw.activitiesByCourse[c].length){
        actsMap[c]=raw.activitiesByCourse[c].map((a,idx)=>({
          id:a.id||`${c}-a${idx+1}`,
          artIdx:Number.isFinite(a.artIdx)?a.artIdx:(idx%8),
          t:a.t||`Actividad ${idx+1}`,
          sub:a.sub||'',
          date:a.date||'',
          color:a.color||'#51d8ed',
          capacity:CAPACITIES[a.capacity]?a.capacity:'critico',
          simType:a.simType||'ohm',
          example:a.example||'',
          challenge:a.challenge||'',
          reflect:a.reflect||'',
          product:a.product||'',
          coverMediaId:a.coverMediaId||'',
          coverUrl:a.coverUrl||'',
          published:a.published!==false,
          archived:Boolean(a.archived),
          quizRandom:Boolean(a.quizRandom),
          theory:Array.isArray(a.theory)?a.theory:[],
          practice:Array.isArray(a.practice)?a.practice:[],
          task:Array.isArray(a.task)?a.task:[],
          tools:Array.isArray(a.tools)?a.tools:[],
          quiz:Array.isArray(a.quiz)?a.quiz:[],
          blocks:(a.blocks&&typeof a.blocks==='object')?a.blocks:null
        }));
      }
    });
  }
  out.activitiesByCourse=actsMap;
  if(!Array.isArray(out.libraryItems))out.libraryItems=[];
  if(!Array.isArray(out.externalLabs))out.externalLabs=[];
  if(!Array.isArray(out.customModules))out.customModules=[];
  if(!out.questionBanks||typeof out.questionBanks!=='object')out.questionBanks={};
  if(!out.crosswordsByAct||typeof out.crosswordsByAct!=='object')out.crosswordsByAct={};
  if(!out.challengeConfig||typeof out.challengeConfig!=='object')out.challengeConfig={};
  if(!out.disabledChallenges||typeof out.disabledChallenges!=='object')out.disabledChallenges={};
  if(!Array.isArray(out.glossaryTerms)||!out.glossaryTerms.length){
    out.glossaryTerms=(typeof GLOSSARY_TERMS!=='undefined'?GLOSSARY_TERMS.map(g=>({imageMediaId:'',...g})):[]);
  }
  if(!Array.isArray(out.productions))out.productions=[];
  if(!Array.isArray(out.productionMembers))out.productionMembers=[];
  if(!Array.isArray(out.productionFiles))out.productionFiles=[];
  if(!Array.isArray(out.productionAudit))out.productionAudit=[];
  if(!Array.isArray(out.wrongTagReports))out.wrongTagReports=[];
  if(!out.submissionsByCourse||typeof out.submissionsByCourse!=='object')out.submissionsByCourse={};
  if(!Array.isArray(out.messages))out.messages=[];

  if(!out.users||typeof out.users!=='object'||!Object.keys(out.users).length){
    out.users={...defaultUsers};
  }else if(!out.users['cristian medina']&&out.users.docente&&!out.users.docente.passHash){
    out.users={...defaultUsers};
  }
  Object.values(out.users).forEach(u=>{
    if(!u.course||!COURSES[u.course])u.course='6to';
    if(!u.parallel||!PARALLELS.includes(u.parallel))u.parallel='A';
  });

  // Migrar programación de entregas hacia mapa por ID permanente
  const sched=freshSchedulesMap(actsMap);
  ['4to','5to','6to'].forEach(c=>{
    const cList=actsMap[c]||[];
    PARALLELS.forEach(p=>{
      const k=c+'-'+p;
      const existingSched=raw.schedulesByCourse?.[k];
      const legacyEnabled=raw.enabledByCourse?.[k]||(p==='A'&&Array.isArray(raw.enabledByCourse?.[c])?raw.enabledByCourse[c]:null)||(k==='6to-A'&&Array.isArray(raw.enabledActivities)?raw.enabledActivities:null);
      if(Array.isArray(existingSched)){
        const grp={};
        cList.forEach((act,idx)=>{
          const s=existingSched[idx];
          grp[act.id]={
            enabled:Boolean(s?.enabled),
            startDate:typeof s?.startDate==='string'?s.startDate:'',
            endDate:typeof s?.endDate==='string'?s.endDate:''
          };
        });
        sched[k]=grp;
      }else if(existingSched&&typeof existingSched==='object'){
        const grp={};
        cList.forEach((act,idx)=>{
          const s=existingSched[act.id]||existingSched[String(idx)];
          grp[act.id]={
            enabled:s!==undefined?Boolean(s?.enabled):(idx===0),
            startDate:typeof s?.startDate==='string'?s.startDate:'',
            endDate:typeof s?.endDate==='string'?s.endDate:''
          };
        });
        sched[k]=grp;
      }else if(Array.isArray(legacyEnabled)){
        const grp={};
        cList.forEach((act,idx)=>{
          grp[act.id]={enabled:legacyEnabled.includes(idx),startDate:'',endDate:''};
        });
        sched[k]=grp;
      }
    });
  });
  out.schedulesByCourse=sched;
  delete out.enabledByCourse;
  delete out.enabledActivities;

  // Migrar perfiles conservando progreso, reflexiones y proyectos asociados por ID permanente
  if(!Array.isArray(out.profiles)||!out.profiles.length)out.profiles=[...base.profiles];
  out.profiles=out.profiles.map(pr=>{
    const userMatch=Object.values(out.users).find(u=>u.profileId===pr.id);
    const cKey=userMatch?.course||'6to';
    const pKey=userMatch?.parallel||'A';
    const explored=(pr.explored&&typeof pr.explored==='object')?pr.explored:{};
    if(pr.attempts&&typeof pr.attempts==='object'){
      explored[cKey]=explored[cKey]||{};
      Object.entries(pr.attempts).forEach(([idx,arr])=>{
        if(Array.isArray(arr)&&arr.length){
          const actId=actsMap[cKey]?.[Number(idx)]?.id||idx;
          explored[cKey][actId]={
            learn:true,
            sim:true,
            challenge:true,
            attempts:arr.length,
            ...(explored[cKey][actId]||{})
          };
        }
      });
    }
    const projects=Array.isArray(pr.projects)?pr.projects.map(pj=>{
      const pc=pj.course||cKey;
      const pActObj=actsMap[pc]?.[Number(pj.activity)];
      return {
        ...pj,
        course:pc,
        parallel:pj.parallel||pKey,
        activityId:pj.activityId||pActObj?.id||`${pc}-a${Number(pj.activity||0)+1}`,
        pubStatus:pj.pubStatus||(pj.status==='Autorizado'?'autorizado':'privado'),
        status:pj.status||'En desarrollo'
      };
    }):[];
    return {
      id:pr.id,
      name:pr.name||'Usuario',
      photo:pr.photo,
      explored,
      reflections:(pr.reflections&&typeof pr.reflections==='object')?pr.reflections:{},
      xp:Number.isFinite(pr.xp)?pr.xp:Object.values(explored[cKey]||{}).length*25+projects.length*30,
      badges:Array.isArray(pr.badges)?pr.badges:[],
      favCalcs:Array.isArray(pr.favCalcs)?pr.favCalcs:[],
      favLibrary:Array.isArray(pr.favLibrary)?pr.favLibrary:[],
      seenNotifs:Array.isArray(pr.seenNotifs)?pr.seenNotifs:[],
      clockFormat:pr.clockFormat==='12h'?'12h':'24h',
      projects,
      rewardedClaims:(pr.rewardedClaims&&typeof pr.rewardedClaims==='object')?pr.rewardedClaims:{},
      personalRecords:(pr.personalRecords&&typeof pr.personalRecords==='object')?pr.personalRecords:{}
    };
  });

  if(!out.profiles.some(p=>p.id==='teacher')){
    out.profiles.push({id:'teacher',name:'Docente Max',explored:{},reflections:{},xp:0,badges:[],favCalcs:[],favLibrary:[],seenNotifs:[],clockFormat:'24h',projects:[],rewardedClaims:{},personalRecords:{}});
  }
  if(!out.attendance||typeof out.attendance!=='object')out.attendance={};
  out.branding={...defaultBranding,...(raw.branding||{})};
  if(typeof migrateLegacyProductions==='function')migrateLegacyProductions(out);
  return out;
}

let db=fresh();
try{
  const d=JSON.parse(localStorage.getItem(KEY));
  if(d&&Array.isArray(d.profiles)&&d.profiles.length){
    db=migrateDB(d);
  }
}catch{}
if(typeof migrateLegacyProductions==='function')migrateLegacyProductions(db);
let currentSession=null;
try{currentSession=JSON.parse(localStorage.getItem(SESSION_KEY))}catch{}

const getBrand=()=>({...defaultBranding,...(db.branding||{})});

function applyBranding(){
  const b=getBrand();
  document.title=`${b.appNameMain}${b.appNameAccent} · ${b.appSubtitle}`;
  const escSrc=typeof resolveThemeLogo==='function'?resolveThemeLogo('escuela',db.theme):b.escuelaLogo;
  const appSrc=typeof resolveThemeLogo==='function'?resolveThemeLogo('app',db.theme):b.appLogo;
  const setSrc=(id,src)=>{const el=$(id);if(el&&src)el.src=src;};
  const setTxt=(id,txt)=>{const el=$(id);if(el)el.textContent=txt;};
  const setTitle=(id)=>{const el=$(id);if(el)el.innerHTML=`${esc(b.appNameMain)}<span>${esc(b.appNameAccent)}</span>`;};
  setSrc('escuelaLogoImg',escSrc);
  setSrc('loginLogoImg',appSrc);
  setSrc('sideLogoImg',appSrc);
  setSrc('topMiniLogo',appSrc);
  const fav=$('appFavicon');
  if(fav&&appSrc)fav.href=appSrc;
  if(document.documentElement?.style){
    document.documentElement.style.setProperty('--logo-size',`${Number(b.logoSize||46)}px`);
  }
  document.body?.classList?.toggle('logo-unmasked',Boolean(b.logoUnmasked));
  setTxt('bannerTitle',b.bannerTitle);
  setTxt('bannerScript',b.bannerScript);
  setTitle('loginBrandTitle');
  setTitle('sideBrandTitle');
  setTxt('loginBrandSub',b.appSubtitle);
  setTxt('sideBrandSub',b.appSubtitle);
  const sf=$('sideFooterInst');
  if(sf)sf.innerHTML=`${esc(b.footerLine1)}<br>${esc(b.footerLine2)}`;
}

// Control estricto de rol y permisos (en producción deberá reforzarse en servidor)
function getSessionUser(){
  return (currentSession&&currentSession.username&&db.users)?db.users[currentSession.username]:null;
}

function isTeacherSession(){
  const u=getSessionUser();
  return Boolean(u&&u.role==='teacher');
}

let studentPreview=false;
let sideCollapsed=false;
try{sideCollapsed=localStorage.getItem('electromax-side-collapsed')==='1';}catch{}
let projectorMode=false;
const isTeacherUI=()=>isTeacherSession()&&!studentPreview;

function getActiveCourse(){
  if(isTeacherSession())return activeAdminCourse||'6to';
  return getSessionUser()?.course||'6to';
}

function getActiveParallel(){
  if(isTeacherSession())return activeAdminParallel||'A';
  return getSessionUser()?.parallel||'A';
}

function getGroupKey(c=getActiveCourse(),p=getActiveParallel()){
  return `${c}-${p}`;
}

function getCourseActivities(c=getActiveCourse(),includeArchived=false){
  const list=db.activitiesByCourse?.[c]||ACTIVITIES_BY_COURSE[c]||[];
  return includeArchived?list:list.filter(a=>!a.archived);
}

function getVisibleActivities(c=getActiveCourse()){
  const list=getCourseActivities(c,false);
  return isTeacherUI()?list:list.filter(a=>a.published!==false);
}

function resolveActivityByRef(ref,c=getActiveCourse()){
  const list=getCourseActivities(c,true);
  if(typeof ref==='number'||/^\d+$/.test(String(ref))){
    return list[Number(ref)]||list[0];
  }
  return list.find(a=>a.id===ref)||list[0];
}

function syncCourse(){
  const c=getActiveCourse();
  A=getVisibleActivities(c);
  if(!A.length)A=getCourseActivities(c,false);
  if(moduleId>=A.length)moduleId=0;
}

let neonStatus={checked:false,configured:false,initialized:true};
window.setNeonStatus=(st)=>{
  neonStatus={checked:true,configured:Boolean(st?.configured),initialized:Boolean(st?.initialized)};
  if(typeof render==='function')render();
};
window.clearLocalSessionOnly=()=>{
  currentSession=null;
  try{localStorage.removeItem(SESSION_KEY);}catch{}
  if(typeof render==='function')render();
};

function needsInitialSetup(){
  return false;
}

function updateAuthScreenMode(){}

function checkAuth(){
  applyBranding();
  const s=$('shell'),l=$('loginScreen');
  if(!s||!l)return false;
  const u=getSessionUser();
  if(u){
    role=u.role||'student';
    if(!isTeacherSession())studentPreview=false;
    db.active=u.profileId||'demo';
    syncCourse();
    l.classList.add('hidden');
    s.classList.remove('hidden');
    return true;
  }else{
    studentPreview=false;
    s.classList.add('hidden');
    l.classList.remove('hidden');
    return false;
  }
}

// ==============================================================================
// CIFRADO DE CONTRASEÑAS (SHA-256 CON SAL) Y NOMBRES COMPLETOS (Sección 2)
// ==============================================================================
function sha256Hex(ascii){
  const rightRotate=(v,a)=>(v>>>a)|(v<<(32-a));
  const maxWord=Math.pow(2,32);
  let i,j,result='';
  const words=[], asciiBitLength=ascii.length*8;
  const hash=[], k=[];
  let primeCounter=0, isComposite={};
  for(let candidate=2;primeCounter<64;candidate++){
    if(!isComposite[candidate]){
      for(i=0;i<313;i+=candidate)isComposite[i]=candidate;
      hash[primeCounter]=(Math.pow(candidate,.5)*maxWord)|0;
      k[primeCounter++]=(Math.pow(candidate,1/3)*maxWord)|0;
    }
  }
  const utf8=unescape(encodeURIComponent(String(ascii||'')));
  const msg=utf8+'\x80';
  let pad=msg;
  while(pad.length%64-56)pad+='\x00';
  for(i=0;i<pad.length;i++){
    j=pad.charCodeAt(i);
    words[i>>2]|=j<<((3-i)%4)*8;
  }
  const bitLen=utf8.length*8;
  words[words.length]=((bitLen/maxWord)|0);
  words[words.length]=(bitLen|0);
  for(j=0;j<words.length;){
    const w=words.slice(j,j+=16);
    const oldHash=hash.slice(0);
    for(i=0;i<64;i++){
      const w15=w[i-15], w2=w[i-2];
      const a=hash[0], e=hash[4];
      const temp1=hash[7]
        +(rightRotate(e,6)^rightRotate(e,11)^rightRotate(e,25))
        +((e&hash[5])^((~e)&hash[6]))
        +k[i]
        +(w[i]=(i<16)?w[i]:(
          w[i-16]
          +(rightRotate(w15,7)^rightRotate(w15,18)^(w15>>>3))
          +w[i-7]
          +(rightRotate(w2,17)^rightRotate(w2,19)^(w2>>>10))
        )|0);
      const temp2=(rightRotate(a,2)^rightRotate(a,13)^rightRotate(a,22))
        +((a&hash[1])^(a&hash[2])^(hash[1]&hash[2]));
      hash.unshift((temp1+temp2)|0);
      hash[4]=(hash[4]+temp1)|0;
      hash.pop();
    }
    for(i=0;i<8;i++)hash[i]=(hash[i]+oldHash[i])|0;
  }
  for(i=0;i<8;i++){
    for(j=3;j+1;j--){
      const b=(hash[i]>>(j*8))&255;
      result+=((b<16)?'0':'')+b.toString(16);
    }
  }
  return result;
}

function makePassSalt(){
  if(typeof crypto!=='undefined'&&crypto.getRandomValues){
    const arr=new Uint8Array(16);
    crypto.getRandomValues(arr);
    return Array.from(arr,b=>b.toString(16).padStart(2,'0')).join('');
  }
  return Array.from({length:32},()=>Math.floor(Math.random()*16).toString(16)).join('');
}

function sha256IteratedClient(salt,plain,iterations){
  let h=sha256Hex(salt+':'+String(plain||''));
  for(let i=1;i<iterations;i++)h=sha256Hex(salt+':'+h);
  return h;
}

function hashPassword(plain){
  const salt=makePassSalt();
  const iterations=10000;
  return `sha256k:${salt}:${iterations}:${sha256IteratedClient(salt,plain,iterations)}`;
}

function verifyUserPassword(plain,uRec){
  if(!uRec)return false;
  const raw=String(plain||'');
  const stored=String(uRec.passHash||'');
  if(stored.startsWith('sha256k:')){
    const parts=stored.split(':');
    if(parts.length===4){
      const iters=Math.min(100000,Math.max(1,Number(parts[2])||10000));
      return sha256IteratedClient(parts[1],raw,iters)===parts[3];
    }
    return false;
  }
  if(stored.startsWith('sha256:')){
    const parts=stored.split(':');
    if(parts.length===3){
      return sha256Hex(parts[1]+':'+raw)===parts[2];
    }
    return false;
  }
  if(typeof uRec.pass==='string'&&uRec.pass===raw){
    // Actualización automática transparente a hash con sal sin perder acceso
    uRec.passHash=hashPassword(raw);
    delete uRec.pass;
    return true;
  }
  return false;
}

function normalizeUsernameLocalPart(raw){
  let base=String(raw||'').trim().toLowerCase();
  const atIdx=base.indexOf('@');
  if(atIdx>=0)base=base.slice(0,atIdx);
  base=base
    .normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .replace(/\s+/g,'.')
    .replace(/[^a-z0-9._-]/g,'')
    .replace(/\.{2,}/g,'.')
    .replace(/^[._-]+|[._-]+$/g,'');
  return base||'usuario';
}

function generateUniqueElectromaxUsername(raw,excludeKey=''){
  const local=normalizeUsernameLocalPart(raw);
  const existingKeys=new Set(
    Object.keys(db?.users||{})
      .map(k=>k.toLowerCase())
      .filter(k=>k!==String(excludeKey||'').toLowerCase())
  );
  let candidate=`${local}@electromax.com`;
  let counter=2;
  while(existingKeys.has(candidate)){
    candidate=`${local}${counter}@electromax.com`;
    counter++;
  }
  return candidate;
}

function composeUserFullName(firstName,paternalSurname,maternalSurname,fallback=''){
  const parts=[firstName,paternalSurname,maternalSurname].map(s=>String(s||'').trim()).filter(Boolean);
  return parts.length?parts.join(' '):String(fallback||'').trim();
}

function getUserFullName(u){
  if(!u)return 'Usuario';
  return composeUserFullName(u.firstName,u.paternalSurname,u.maternalSurname,u.name)||'Usuario';
}

function getUserFullNameByProfileId(profId){
  if(!profId)return 'Estudiante';
  const found=Object.values(db?.users||{}).find(u=>u.profileId===profId);
  if(found)return getUserFullName(found);
  const pr=(db?.profiles||[]).find(p=>p.id===profId);
  return pr?.name||'Estudiante';
}

function getUserSurnameSortKey(u){
  if(!u)return '';
  const parts=[u.paternalSurname,u.maternalSurname,u.firstName,u.name].map(s=>String(s||'').trim()).filter(Boolean);
  return parts.join(' ').toLowerCase();
}

const loginLockMap=new Map();

function finishLoginSession(matchedKey,userRec){
  const fullName=getUserFullName(userRec);
  userRec.name=fullName;
  currentSession={username:matchedKey,role:userRec.role,name:fullName};
  try{localStorage.setItem(SESSION_KEY,JSON.stringify(currentSession))}catch{}
  role=userRec.role;
  studentPreview=false;
  db.active=userRec.profileId;
  save();
  $('loginScreen').classList.add('hidden');
  $('shell').classList.remove('hidden');
  if($('loginPass'))$('loginPass').value='';
  moduleId=0;
  selectedSim='ohm';
  quiz=null;
  if(typeof electroTimer!=='undefined')electroTimer.stop();
  if(typeof editorState!=='undefined'){editorState.activityEditMode=false;editorState.organizeActivities=false;}
  syncCourse();
  view='class';
  toast(isTeacherSession() ? '¡Bienvenido docente administrador, '+fullName+'!' : '¡Bienvenido/a a '+COURSES[getActiveCourse()].label+' “'+getActiveParallel()+'”, '+fullName+'!');
  render();
}

async function login(username,password){
  const u=(username||'').trim().toLowerCase();
  const p=password||'';
  const err=$('loginError');
  if(err){err.textContent='';err.classList.add('hidden')}
  if(!u||!p){
    if(err){err.textContent='Por favor ingresa usuario y contraseña.';err.classList.remove('hidden')}
    return false;
  }

  const rl=loginLockMap.get(u);
  if(rl&&rl.until>Date.now()){
    const secs=Math.ceil((rl.until-Date.now())/1000);
    if(err){err.textContent=`Demasiados intentos fallidos. Espera ${secs}s para volver a intentar.`;err.classList.remove('hidden')}
    return false;
  }

  if(typeof window.neonLogin==='function'){
    const remote=await window.neonLogin(u,p);
    if(remote&&!remote.localFallback){
      if(!remote.ok){
        const nextCount=(rl?.count||0)+1;
        loginLockMap.set(u,{count:nextCount,until:nextCount>=5?Date.now()+30000:0});
        if(err){err.textContent=remote.error||'Credenciales incorrectas.';err.classList.remove('hidden')}
        return false;
      }
      loginLockMap.delete(u);
      if(remote.state&&typeof window.applyRemoteState==='function'){
        window.applyRemoteState(remote.state);
      }
      const matchedKey=remote.user?.username||u;
      const userRec=db.users?.[matchedKey]||{role:remote.user?.role||'student',name:remote.user?.name||matchedKey,profileId:'teacher'};
      finishLoginSession(matchedKey,userRec);
      return true;
    }
  }

  if(!db.users||!Object.keys(db.users).length)db.users={...defaultUsers};
  let userRec=db.users[u];
  let matchedKey=u;
  if(!userRec&&!u.includes('@')&&db.users[`${u}@electromax.com`]){
    matchedKey=`${u}@electromax.com`;
    userRec=db.users[matchedKey];
  }
  if(!userRec){
    const found=Object.entries(db.users).find(([_,rec])=>getUserFullName(rec).trim().toLowerCase()===u||(rec.name||'').trim().toLowerCase()===u);
    if(found){matchedKey=found[0];userRec=found[1];}
  }
  if(!userRec||!verifyUserPassword(p,userRec)){
    const nextCount=(rl?.count||0)+1;
    loginLockMap.set(u,{count:nextCount,until:nextCount>=5?Date.now()+30000:0});
    if(err){
      err.textContent='Usuario o contraseña incorrectos.';
      err.classList.remove('hidden');
    }
    return false;
  }
  if(userRec.active===false){
    if(err){
      err.textContent='Esta cuenta fue desactivada temporalmente por el docente administrador.';
      err.classList.remove('hidden');
    }
    return false;
  }
  loginLockMap.delete(u);
  finishLoginSession(matchedKey,userRec);
  return true;
}

async function completeInitialSetup(username,fullName,password,confirmPass){
  const err=$('setupError');
  if(err){err.textContent='';err.classList.add('hidden');}
  const cleanUser=(username||'').trim().toLowerCase().replace(/[^a-z0-9._-]/g,'');
  const cleanName=(fullName||'').trim();
  const pw=String(password||'');
  const pw2=String(confirmPass||'');
  if(!cleanUser||cleanUser.length<3){
    if(err){err.textContent='El usuario debe tener al menos 3 caracteres válidos (letras, números, . _ -).';err.classList.remove('hidden');}
    return false;
  }
  if(!cleanName){
    if(err){err.textContent='Ingresa el nombre completo del docente administrador.';err.classList.remove('hidden');}
    return false;
  }
  if(pw.length<8){
    if(err){err.textContent='La contraseña debe tener al menos 8 caracteres.';err.classList.remove('hidden');}
    return false;
  }
  if(pw!==pw2){
    if(err){err.textContent='Las contraseñas no coinciden.';err.classList.remove('hidden');}
    return false;
  }

  if(typeof window.neonSetup==='function'){
    const remote=await window.neonSetup({
      username:cleanUser,
      name:cleanName,
      password:pw,
      initialState:fresh()
    });
    if(remote&&!remote.localFallback){
      if(!remote.ok){
        if(err){err.textContent=remote.error||'No se pudo crear la cuenta inicial.';err.classList.remove('hidden');}
        return false;
      }
      neonStatus.initialized=true;
      if(remote.state&&typeof window.applyRemoteState==='function'){
        window.applyRemoteState(remote.state);
      }
      const userRec=db.users?.[cleanUser]||{role:'teacher',name:cleanName,profileId:'teacher'};
      finishLoginSession(cleanUser,userRec);
      return true;
    }
  }

  db.users=db.users||{};
  db.users[cleanUser]={
    passHash:hashPassword(pw),
    name:cleanName,
    role:'teacher',
    course:'6to',
    parallel:'A',
    profileId:'teacher',
    active:true
  };
  if(!Array.isArray(db.profiles))db.profiles=[];
  if(!db.profiles.some(pr=>pr.id==='teacher')){
    db.profiles.push({id:'teacher',name:cleanName,explored:{},reflections:{},xp:0,badges:[],favCalcs:[],favLibrary:[],seenNotifs:[],clockFormat:'24h',projects:[],rewardedClaims:{},personalRecords:{}});
  }else{
    const tp=db.profiles.find(pr=>pr.id==='teacher');
    if(tp)tp.name=cleanName;
  }
  ensureStudentProfiles();
  save();
  finishLoginSession(cleanUser,db.users[cleanUser]);
  return true;
}

function logout(){
  if(typeof window.neonLogout==='function')window.neonLogout();
  ardStop();
  if(typeof electroTimer!=='undefined')electroTimer.stop();
  if(typeof gameState!=='undefined')gameState.desafiateActiveId='';
  closeUserMenu();
  studentPreview=false;
  sideCollapsed=false;
  projectorMode=false;
  if(typeof editorState!=='undefined'){editorState.activityEditMode=false;editorState.organizeActivities=false;}
  currentSession=null;
  try{localStorage.removeItem(SESSION_KEY)}catch{}
  $('shell').classList.add('hidden');
  $('loginScreen').classList.remove('hidden');
  if($('loginUser'))$('loginUser').value='';
  if($('loginPass')){$('loginPass').value='';$('loginPass').type='password';}
  const err=$('loginError');
  if(err){err.textContent='';err.classList.add('hidden')}
  toast('Sesión cerrada correctamente.');
}

let role='student',view='class',moduleId=0,tab='aprende',quiz=null,search='',selectedSim='ohm',projectFilter='all',projectTab='mine',reviewStudentProfileId=null;
let teacherStudentTab='groups',studentFilterCourse='all',studentFilterParallel='all',studentSearch='',studentSortBySurname=true;
let attCourse='6to',attParallel='A',attDate='';
let projectAdminCourse='all',projectAdminParallel='all',projectAdminStatus='all';
let toolsCalcTab='ohm';
const openTeacherCats={principal:true,gestion:true,contenidos:false,laboratorios:false,proyectos:false,gamificacion:false,administracion:false};

const $=id=>document.getElementById(id);
const profile=()=>db.profiles.find(p=>p.id===db.active)||db.profiles[0];

function localISODate(d=new Date()){
  const y=d.getFullYear();
  const m=String(d.getMonth()+1).padStart(2,'0');
  const day=String(d.getDate()).padStart(2,'0');
  return `${y}-${m}-${day}`;
}
attDate=localISODate();

function getActivitySchedule(ref,c=getActiveCourse(),p=getActiveParallel()){
  const g=c+'-'+p;
  if(!db.schedulesByCourse)db.schedulesByCourse=freshSchedulesMap();
  const list=getCourseActivities(c,true);
  const actObj=resolveActivityByRef(ref,c);
  const actId=actObj?.id||String(ref);
  if(!db.schedulesByCourse[g]||Array.isArray(db.schedulesByCourse[g])){
    const grp={};
    list.forEach((a,idx)=>{
      const old=Array.isArray(db.schedulesByCourse[g])?db.schedulesByCourse[g][idx]:null;
      grp[a.id]=old||{enabled:idx===0,startDate:'',endDate:''};
    });
    db.schedulesByCourse[g]=grp;
  }
  return db.schedulesByCourse[g][actId]||{enabled:false,startDate:'',endDate:''};
}

// Las guías, contenidos y simuladores son siempre libres; el docente habilita y fecha la subida de tareas
function getActivityStatus(ref,c=getActiveCourse(),p=getActiveParallel()){
  const s=getActivitySchedule(ref,c,p);
  const today=localISODate();
  if(!s.enabled){
    return {code:'disabled',label:'No habilitada',shortLabel:'No habilitada',cls:'lock',accessible:true,canUpload:false,schedule:s,detail:'El docente aún no habilitó la subida de tareas para esta actividad. Las guías y simuladores siguen libres.'};
  }
  if(s.startDate && today<s.startDate){
    return {code:'upcoming',label:'Próximamente',shortLabel:'Próximamente',cls:'soon',accessible:true,canUpload:false,schedule:s,detail:`La subida de tareas se habilitará el ${formatDateShort(s.startDate)}. Puedes explorar las guías desde ahora.`};
  }
  if(s.endDate && today>s.endDate){
    return {code:'finished',label:'Finalizada',shortLabel:'Finalizada',cls:'done',accessible:true,canUpload:false,schedule:s,detail:`El plazo para subir tareas cerró el ${formatDateShort(s.endDate)}. Las guías siguen libres para repaso.`};
  }
  const rangeTxt=s.startDate||s.endDate
    ? `Disponible${s.startDate?' desde '+formatDateShort(s.startDate):''}${s.endDate?' hasta '+formatDateShort(s.endDate):''}`
    : 'Disponible · Subida de tareas habilitada';
  return {code:'available',label:'Disponible',shortLabel:'Disponible',cls:'ok',accessible:true,canUpload:true,schedule:s,detail:rangeTxt};
}

function formatDateShort(iso){
  if(!iso)return '—';
  const [y,m,d]=iso.split('-');
  return (y&&m&&d)?`${d}/${m}/${y}`:iso;
}

function formatScheduleSpan(s){
  if(!s.startDate&&!s.endDate)return 'Entrega sin límite de fecha';
  if(s.startDate&&s.endDate)return `Fecha: ${formatDateShort(s.startDate)} – ${formatDateShort(s.endDate)}`;
  if(s.startDate)return `Desde ${formatDateShort(s.startDate)}`;
  return `Hasta ${formatDateShort(s.endDate)}`;
}

const isActivityAccessible=()=>true;

// Solicitudes configurables de entrega («Mi producción») independientes del acceso al contenido
function syncSubmissionRequestsWithSchedule(actId,c,pKey,sched){
  const gKey=c+'-'+pKey;
  const list=db.submissionsByCourse?.[gKey]?.[actId];
  if(!Array.isArray(list)||!list.length)return;
  list.forEach((req,idx)=>{
    if(!req)return;
    if(idx===0||req.id==='sub_'+actId+'_1'){
      req.enabled=Boolean(sched.enabled);
      req.startDate=sched.startDate||'';
      req.endDate=sched.endDate||'';
    }
  });
}

function getActivitySubmissions(actRef,c=getActiveCourse(),p=getActiveParallel()){
  const g=c+'-'+p;
  const actObj=resolveActivityByRef(actRef,c);
  const actId=actObj?.id||String(actRef);
  db.submissionsByCourse=db.submissionsByCourse||{};
  db.submissionsByCourse[g]=db.submissionsByCourse[g]||{};
  const sched=getActivitySchedule(actId,c,p);
  const existing=db.submissionsByCourse[g][actId];
  if(Array.isArray(existing)&&existing.length){
    if(sched.enabled&&existing[0]&&!existing[0].enabled){
      existing[0].enabled=true;
      existing[0].startDate=sched.startDate||existing[0].startDate||'';
      existing[0].endDate=sched.endDate||existing[0].endDate||'';
    }
    return existing;
  }
  const defaultReq={
    id:'sub_'+actId+'_1',
    title:'Mi producción · '+(actObj?.product||'Experiencia técnica'),
    instructions:(actObj?.task||[]).join(' · ')||'Documenta tu procedimiento, materiales, esquemas y resultados.',
    acceptedTypes:'Fotografía, Esquema, Documento PDF, Video o Enlace',
    startDate:sched.startDate||'',
    endDate:sched.endDate||'',
    enabled:Boolean(sched.enabled),
    allowEdit:true,
    modalityMode:'both',
    maxMembers:0
  };
  db.submissionsByCourse[g][actId]=[defaultReq];
  return db.submissionsByCourse[g][actId];
}

function evaluateSubmissionStatus(req){
  const today=localISODate();
  if(!req||!req.enabled){
    return {code:'disabled',label:'Cerrada / No habilitada',cls:'lock',canUpload:false,detail:'El envío se encuentra cerrado. Los materiales de la actividad y tus entregas anteriores siguen disponibles.'};
  }
  if(req.startDate&&today<req.startDate){
    return {code:'upcoming',label:'Próximamente',cls:'soon',canUpload:false,detail:`Apertura programada para el ${formatDateShort(req.startDate)}.`};
  }
  if(req.endDate&&today>req.endDate){
    return {code:'finished',label:'Plazo finalizado',cls:'done',canUpload:false,detail:`Cerró el ${formatDateShort(req.endDate)}. Conservas acceso a tus entregas previas y a toda la actividad.`};
  }
  const span=req.startDate||req.endDate?`${req.startDate?'Desde '+formatDateShort(req.startDate)+' ':''}${req.endDate?'hasta '+formatDateShort(req.endDate):''}`:'Abierta';
  return {code:'available',label:'Entrega abierta',cls:'ok',canUpload:true,detail:span};
}

function getExploredActivity(p,ref,c=getActiveCourse()){
  const actObj=resolveActivityByRef(ref,c);
  const actId=actObj?.id;
  const idx=getCourseActivities(c,true).findIndex(a=>a.id===actId);
  return p.explored?.[c]?.[actId]||(idx>=0?p.explored?.[c]?.[idx]:null)||{learn:false,sim:false,challenge:false,attempts:0};
}

function isActivityExplored(p,ref,c=getActiveCourse()){
  const ex=getExploredActivity(p,ref,c);
  return Boolean(ex.learn||ex.sim||ex.challenge);
}

function getExploredCount(p,c=getActiveCourse()){
  return getVisibleActivities(c).filter((a)=>isActivityExplored(p,a.id,c)).length;
}

function markExplored(section,actRef=moduleId,c=getActiveCourse()){
  const p=profile();
  if(!p)return;
  const actObj=resolveActivityByRef(actRef,c);
  const actId=actObj?.id||String(actRef);
  p.explored=p.explored||{};
  p.explored[c]=p.explored[c]||{};
  const cur=p.explored[c][actId]||{learn:false,sim:false,challenge:false,attempts:0};
  if(section==='learn'&&!cur.learn){cur.learn=true;}
  if(section==='sim'&&!cur.sim){cur.sim=true;}
  if(section==='challenge'){
    cur.challenge=true;
    cur.attempts=(cur.attempts||0)+1;
  }
  cur.lastDate=new Date().toISOString();
  p.explored[c][actId]=cur;
  // Anti-abuso: no otorgar XP por simplemente abrir apartados o simuladores;
  // el XP se acredita únicamente al completar retos verificables mediante awardRewardOnce().
  save();
}

const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db));if(typeof window.syncStateToNeon==='function')window.syncStateToNeon(db);return true}catch{toast('No se pudo guardar: almacenamiento local no disponible o lleno. Exporta tus datos.');return false}};
window.getLocalStateSnapshot=()=>{try{return JSON.stringify(db)}catch{return ''}};
window.applyRemoteState=(remoteDb)=>{try{if(!remoteDb||!Array.isArray(remoteDb.profiles)||!remoteDb.profiles.length)return;db=migrateDB(remoteDb);const sessU=getSessionUser();if(sessU&&sessU.profileId)db.active=sessU.profileId;try{localStorage.setItem(KEY,JSON.stringify(db))}catch{}if(typeof mediaUiState!=='undefined')mediaUiState.loaded=false;if(typeof applyBranding==='function')applyBranding();if(typeof updateLoginBranding==='function')updateLoginBranding();if(currentSession&&typeof render==='function')render();}catch{}};
let timer;
function toast(t){$('toast').textContent=t;$('toast').classList.remove('hidden');clearTimeout(timer);timer=setTimeout(()=>$('toast').classList.add('hidden'),3500)}

// ==============================================================================
// 4. COMPONENTES VISUALES Y RECURSOS GRÁFICOS
// ==============================================================================
function btn(t,act,cls='',attrs=''){return `<button type="button" class="btn ${cls}" data-act="${act}" ${attrs}>${t}</button>`}
function head(k,t,d,extra=''){return `<div class="pagehead"><div><div class="eyebrow">${k}</div><h1>${t}</h1><p>${d}</p></div>${extra}</div>`}
function footer(){const b=getBrand();return `<footer class="footer"><span>${esc(b.appNameMain+b.appNameAccent)} · Aprende · Experimenta · Desafíate · ${esc(b.footerLine1)}</span><span>${esc(b.bannerTitle+' '+b.bannerScript)} · ${esc(b.appSubtitle)}</span></footer>`}
function progress(v){const pct=Math.max(0,Math.min(100,Math.round(v)));return `<div class="progress" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>`}
function stat(k,n,t){return `<div class="card stat"><div class="iconbox">${icon(k)}</div><div><div class="num">${n}</div><small>${t}</small></div></div>`}
function capacityBadge(capId,full=false){
  const cap=CAPACITIES[capId]||CAPACITIES.critico;
  return `<span class="cap-badge ${cap.badgeClass}" title="${esc(cap.label)}">${esc(full?cap.label:cap.short)}</span>`;
}
function art(i,hero=false){
  const a=A[i]||{t:'Actividad',color:'#51d8ed',artIdx:i};
  const c=a.color||'#51d8ed';
  const shapeIdx=(Number.isFinite(a.artIdx)?a.artIdx:i)%8;
  const shapes=[`<path d="M45 105H95V65H160V105H213V55H282"/><circle cx="95" cy="65" r="5"/><circle cx="213" cy="55" r="5"/><rect x="130" y="49" width="60" height="31" rx="5"/><path d="m154 55-9 13h12l-5 9 17-14h-12z"/>`,`<circle cx="165" cy="68" r="38"/><path d="M150 102v12h30v-12M153 120h24M147 65l12 19 12-19 12 19M165 12v12M110 25l9 10M220 25l-9 10"/>`,`<path d="M48 86h55m0-26v52m12-26h36l-15-18v36l15-18h30M188 64l25-22m-10 36 25-22M246 48h30v65h-30z"/><circle cx="85" cy="86" r="25"/>`,`<rect x="120" y="24" width="90" height="100" rx="15"/><path d="M145 47v27m40-27v27m-20 16v10"/><circle cx="165" cy="76" r="38" stroke-opacity=".25"/><path d="M58 75h38m138 0h38"/>`,`<path d="M134 89h62l-8-15V53a23 23 0 0 0-46 0v21zM156 104h18M105 48q-20 25 0 50M225 48q20 25 0 50M88 38q-28 35 0 70M242 38q28 35 0 70"/>`,`<rect x="124" y="32" width="82" height="82" rx="7"/><rect x="144" y="52" width="42" height="42" rx="4"/><path d="M124 48H95m29 18H95m29 18H95m29 18H95m111-54h29m-29 18h29m-29 18h29m-29 18h29M143 32V14m22 18V14m22 18V14m-44 100v18m22-18v18m22-18v18M257 31q20-20 40 0m-31 10q11-11 22 0"/>`,`<rect x="115" y="23" width="100" height="108" rx="9"/><rect x="137" y="42" width="56" height="40" rx="4"/><path d="m145 73 39-23M136 100h58M85 42h30m-30 67h30m100-67h30m-30 67h30"/>`,`<path d="m75 66 90-51 90 51M92 58v69h146V58M165 67v60m-73-30h146M130 75v10m70-10v10M119 110h21m49 0h21"/><circle cx="130" cy="78" r="8"/><path d="M195 40q15-14 30 0m-22 7q7-7 14 0"/>`];
  return `<svg viewBox="0 0 330 145" role="img" aria-label="Ilustración de ${esc(a.t)}"><defs><pattern id="grid${i}${hero?'h':''}" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="${c}" opacity=".09"/></pattern></defs><rect width="330" height="145" fill="url(#grid${i}${hero?'h':''})"/><g stroke="${c}" fill="none" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${shapes[shapeIdx]}</g><g fill="${c}" opacity=".6"><circle cx="30" cy="28" r="3"/><circle cx="300" cy="118" r="3"/></g></svg>`;
}
function heroArt(){return `<svg class="heroart" viewBox="0 0 370 250" role="img" aria-label="Diagrama conceptual de una vivienda inteligente"><defs><pattern id="hg" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#68d9e6" opacity=".12"/></pattern></defs><rect width="370" height="250" rx="18" fill="url(#hg)"/><g fill="none" stroke="#64d8ed" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M35 120h42V94h42m-80 80h51v-33h28M252 93h38V56h40M252 175h35v27h48" opacity=".55"/><path d="m93 101 92-60 92 60-17 10v91H110v-91z" fill="#16364a"/><path d="M185 111v91m-75-44h150"/><path d="M138 125h18v15h-18zM215 124h19v15h-19zM137 177h20v13h-20zM214 175h20v15h-20z"/><path d="M185 41V20m-15 9q15-14 30 0m-37-9q22-21 44 0"/><circle cx="185" cy="111" r="7" fill="#f8c94c" stroke="#f8c94c"/><path d="M185 118v40h40m-40 0h-38" stroke="#f8c94c" stroke-dasharray="4 4"/></g><g fill="#64d8ed"><circle cx="35" cy="120" r="4"/><circle cx="39" cy="174" r="4"/><circle cx="330" cy="56" r="4"/><circle cx="335" cy="202" r="4"/></g><g font-size="10" font-family="system-ui" fill="#a7c8db"><text x="15" y="110">SENSOR</text><text x="287" y="45">RED LOCAL</text><text x="12" y="194">CONTROL</text><text x="288" y="220">ACTUADOR</text></g><rect x="128" y="217" width="114" height="22" rx="5" fill="#0c2538" stroke="#3f7d91"/><text x="185" y="232" text-anchor="middle" fill="#f8c94c" font-size="10" font-weight="bold">SISTEMA DOMÓTICO</text></svg>`}

// Navegación minimalista común (3 apartados estudiante / 5 apartados docente con Glosario técnico)
const studentNavs=[
  ['class','book','Actividades'],
  ['lab','flask','Laboratorio'],
  ['glossary','book','Glosario técnico']
];

const teacherNavs=[
  ['class','book','Actividades'],
  ['lab','flask','Laboratorio'],
  ['glossary','book','Glosario técnico'],
  ['t_gestion','users','Gestión docente'],
  ['t_config','settings','Configuración']
];

function closeUserMenu(){
  const dd=$('userDropdown'), btnEl=$('userMenuBtn');
  if(dd)dd.classList.add('hidden');
  if(btnEl)btnEl.setAttribute('aria-expanded','false');
}

function toggleUserMenu(){
  const dd=$('userDropdown'), btnEl=$('userMenuBtn');
  if(!dd||!btnEl)return;
  if(typeof toggleNotifMenu==='function')toggleNotifMenu(true);
  const open=dd.classList.contains('hidden');
  dd.classList.toggle('hidden',!open);
  btnEl.setAttribute('aria-expanded',open?'true':'false');
}

function shell(){
  applyBranding();
  document.body.classList.toggle('light',db.theme==='light');
  $('theme').innerHTML=icon(db.theme==='light'?'moon':'sun');

  const isTeacher=isTeacherSession();
  const showTeacherNav=isTeacher&&!studentPreview;

  const sh=$('shell');
  const isMobileVp=(window.innerWidth||1280)<=820;
  if(sh){
    sh.classList.toggle('side-collapsed',!isMobileVp&&sideCollapsed&&!projectorMode);
    sh.classList.toggle('projector-mode',projectorMode);
  }
  const peBtn=$('projectorExitBtn');
  if(peBtn)peBtn.classList.toggle('hidden',!projectorMode);

  const colBtn=$('collapseSideBtn');
  if(colBtn){
    colBtn.classList.toggle('hidden',projectorMode);
    colBtn.setAttribute('aria-expanded',(!sideCollapsed)?'true':'false');
  }

  const roleBtn=$('role');
  if(roleBtn){
    if(isTeacher){
      roleBtn.classList.remove('hidden');
      roleBtn.textContent=studentPreview?'Salir de vista previa':'Vista previa estudiante';
    }else{
      roleBtn.classList.add('hidden');
    }
  }

  const curProf=profile();
  $('username').textContent=curProf.name;
  const grpBadge=$('headerGroupBadge');
  if(grpBadge){
    grpBadge.textContent=isTeacher
      ?(studentPreview?`Vista previa · ${COURSES[getActiveCourse()].short} “${getActiveParallel()}”`:`${COURSES[getActiveCourse()].short} “${getActiveParallel()}”`)
      :`${COURSES[getActiveCourse()].short} · Paralelo “${getActiveParallel()}”`;
    grpBadge.classList.remove('hidden');
  }
  if(typeof updateHeaderClock==='function')updateHeaderClock();
  if(typeof renderNotifBell==='function')renderNotifBell();

  const av=$('avatar');
  if(av){
    if(curProf.photo){
      av.innerHTML=`<img src="${esc(curProf.photo)}" alt="Foto de perfil">`;
    }else if(curProf.avatarId&&typeof AVATAR_CATALOG!=='undefined'){
      const avMeta=AVATAR_CATALOG.find(x=>x.id===curProf.avatarId);
      if(avMeta)av.innerHTML=`<svg viewBox="0 0 48 48" width="28" height="28" aria-hidden="true">${avMeta.svg}</svg>`;
      else av.textContent=curProf.name.trim().slice(0,1).toUpperCase()||'E';
    }else{
      av.textContent=curProf.name.trim().slice(0,1).toUpperCase()||'E';
    }
  }

  // Menú personal accesible desde el avatar
  const dd=$('userDropdown');
  if(dd){
    const grpLabel=isTeacher
      ?(studentPreview?`Vista previa · ${COURSES[getActiveCourse()].short} “${getActiveParallel()}”`:'Docente Administrador')
      :`${COURSES[getActiveCourse()].short} · Paralelo “${getActiveParallel()}”`;
    const unreadMsgs=(db?.messages||[]).filter(m=>m.studentUsername===currentSession?.username&&m.status==='respondido').length;
    dd.innerHTML=`<div class="user-dd-head">
        <strong>${esc(curProf.name)}</strong>
        <small>${esc(grpLabel)}</small>
      </div>
      <hr>
      <button type="button" role="menuitem" data-act="nav:profile">${icon('user',16)} Mi perfil</button>
      <button type="button" role="menuitem" data-act="nav:inbox">${icon('clipboard',16)} Mi buzón ${unreadMsgs?`(${unreadMsgs})`:''}</button>
      <button type="button" role="menuitem" data-act="nav:projects">${icon('folder',16)} Mis producciones</button>
      <button type="button" role="menuitem" data-act="nav:rewards">${icon('award',16)} Mis recompensas (${curProf.xp||0} XP)</button>
      <button type="button" role="menuitem" data-act="toggletheme">${icon(db.theme==='light'?'moon':'sun',16)} ${db.theme==='light'?'Modo oscuro':'Modo claro'}</button>
      ${isTeacher?`<button type="button" role="menuitem" data-act="role">${icon('bolt',16)} ${studentPreview?'Volver al rol docente':'Vista previa estudiante'}</button>`:''}
      <hr>
      <button type="button" role="menuitem" class="danger-item" data-act="logout">${icon('logout',16)} Cerrar sesión</button>`;
  }

  const nt=$('navtitle');
  if(nt)nt.textContent=showTeacherNav?'Docente':'Menú';

  const navItems=showTeacherNav?teacherNavs:studentNavs;
  $('nav').innerHTML=navItems.map(([v,k,t])=>{
    const isAct=view===v||(view==='module'&&v==='class')||(view==='newproject'&&v==='class')||(view==='calculadoras'&&v==='lab');
    return `<button type="button" data-act="nav:${v}" data-tip="${esc(t)}" title="${esc(t)}" class="${isAct?'active':''}">${icon(k,19)} <span>${t}</span></button>`;
  }).join('');

  const extraTitles={
    profile:'Mi perfil',
    inbox:'Mi buzón privado',
    projects:'Mis tareas y proyectos',
    newproject:'Mi producción · Enviar experiencia',
    arcade:'ElectroMax Arcade',
    rewards:'Mis recompensas',
    glossary:'Glosario técnico',
    t_gestion:'Gestión docente',
    t_config:'Configuración'
  };
  const crumbTxt=view==='module'
    ?'Actividades / '+(A[moduleId]?.t||'Actividad')
    :(extraTitles[view]||navItems.find(x=>x[0]===view)?.[2]||'ElectroMax');
  $('crumb').textContent=crumbTxt;
}

function navigate(v){
  ardStop();
  if(typeof electroTimer!=='undefined')electroTimer.stop();
  closeUserMenu();
  if(typeof toggleNotifMenu==='function')toggleNotifMenu(true);
  const isTeacher=isTeacherSession();
  const gestionMap={t_home:'resumen',t_students:'students',t_courses:'students',t_attendance:'attendance',t_schedule:'schedule',t_sched_overview:'schedule',t_projects:'projects',t_projects_list:'projects',t_media:'media',t_rewards:'rewards',t_badges:'rewards'};
  const configMap={t_branding:'branding',t_custom:'personalization',t_settings:'personalization',t_users:'users',t_backup:'backup'};
  const teacherOnlyViews=new Set(['t_gestion','t_config','t_contents','t_quick','t_sims','tools',...Object.keys(gestionMap),...Object.keys(configMap)]);

  if(!isTeacher&&teacherOnlyViews.has(v)){
    view='class';
    toast('Acceso restringido al rol docente.');
  }else if(gestionMap[v]){
    editorState.gestionTab=gestionMap[v];
    view='t_gestion';
  }else if(configMap[v]){
    editorState.configTab=configMap[v];
    view='t_config';
  }else if(v==='calculadoras'||v==='models3d'){
    if(typeof labSubTab!=='undefined')labSubTab='calcs';
    view='lab';
  }else if(v==='lab'){
    if(view!=='lab'&&typeof labSubTab!=='undefined')labSubTab='sims';
    view='lab';
  }else if(v==='library'||v==='t_contents'||v==='t_quick'){
    view='class';
  }else{
    view=v;
  }
  if(view!=='module'&&typeof editorState!=='undefined'){
    editorState.activityEditMode=false;
    editorState.editingBlockId=null;
  }
  if(view!=='module'&&typeof gameState!=='undefined'){
    gameState.desafiateActiveId='';
  }
  search='';
  quiz=null;
  $('side').classList.remove('open');
  render();
  window.scrollTo(0,0);
}

function openModule(i){
  if(typeof electroTimer!=='undefined')electroTimer.stop();
  if(typeof gameState!=='undefined')gameState.desafiateActiveId='';
  moduleId=Math.max(0,Math.min(Math.max(0,A.length-1),Number(i)||0));
  tab='aprende';
  quiz=null;
  if(A[moduleId])markExplored('learn',A[moduleId].id);
  navigate('module');
}

function getCoverSrc(a){
  if(a?.coverMediaId&&typeof mediaUiState!=='undefined'){
    const rec=mediaUiState.records.find(r=>r.id===a.coverMediaId);
    const u=rec?ElectroMediaDB.getCachedUrl(rec):'';
    if(u)return u;
  }
  return a?.coverUrl||'';
}

function activityCoverHTML(a,i){
  const src=getCoverSrc(a);
  if(src){
    return `<img src="${esc(src)}" alt="Portada de ${esc(a.t)}" class="act-cover-img" style="width:100%;height:100%;object-fit:cover;">`;
  }
  return art(i);
}

function moduleCard(i){
  const p=profile(),a=A[i],curCourse=getActiveCourse(),curParallel=getActiveParallel();
  const st=getActivityStatus(a.id,curCourse,curParallel);
  const ex=getExploredActivity(p,a.id,curCourse);
  const done=Boolean(ex.learn&&ex.sim&&ex.challenge);
  const num=String(i+1).padStart(2,'0');
  const isTeacher=isTeacherUI();
  const org=Boolean(isTeacher&&typeof editorState!=='undefined'&&editorState.organizeActivities);
  return `<article class="card module${org?' reorder-item':''}" ${org?`data-act-id="${esc(a.id)}"`:''}>
    <div class="moduleart">${activityCoverHTML(a,i)}</div>
    <div class="modulebody">
      <div class="spread">
        <span class="tag" style="color:${esc(a.color||'#51d8ed')}">Actividad ${num}</span>
        <span class="tag ${st.cls}">${esc(st.label)}</span>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        ${capacityBadge(a.capacity)}
        ${a.published===false?'<span class="tag soon">Borrador</span>':''}
        ${org?'<button type="button" class="drag-handle" title="Arrastrar para reordenar" aria-label="Arrastrar para reordenar">⋮⋮</button>':''}
      </div>
      <h3>${esc(a.t)}</h3>
      <p>${esc(a.sub)}</p>
      <small class="muted">${esc(st.schedule.startDate||st.schedule.endDate||st.canUpload?formatScheduleSpan(st.schedule):'Guías y simulador libres')}</small>
      ${org
        ? `<div class="actions">
            ${btn('↑','actmove:'+esc(a.id)+':-1','secondary','title="Subir orden"')}
            ${btn('↓','actmove:'+esc(a.id)+':1','secondary','title="Bajar orden"')}
            ${btn(a.published===false?'Publicar':'Ocultar','actpub:'+esc(a.id),'secondary')}
            ${btn('Archivar','actarchask:'+esc(a.id),'danger')}
          </div>`
        : `<div class="actions">
            ${btn((done?'Repasar ':'Explorar ')+icon('arrow',15),'module:'+i,'secondary')}
            ${isTeacher?btn('Editar','editactivity:'+i,'secondary'):''}
          </div>`
      }
    </div>
  </article>`;
}

// ==============================================================================
// 5. INTERFAZ DEL ESTUDIANTE Y ACTIVIDADES (APRENDE · EXPERIMENTA · DESAFÍATE)
// ==============================================================================
function home(){
  return classroom();
}

function courseSelectorHTML(curCourse, curParallel){
  if(!isTeacherSession())return '';
  return `<div class="card" style="padding:16px 18px;display:grid;gap:12px;border-color:var(--cyan);">
    <div class="spread">
      <div>
        <div class="eyebrow" style="margin-bottom:2px;">Nivel y Paralelo</div>
        <strong>${esc(COURSES[curCourse]?.label||'6° de Secundaria')} · Paralelo “${esc(curParallel)}”</strong>
        <small class="muted" style="display:block;">${esc(COURSES[curCourse]?.desc||'')}</small>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${Object.entries(COURSES).map(([k,c])=>btn(c.label,'setcourse:'+k,curCourse===k?'primary':'secondary')).join('')}
      </div>
    </div>
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding-top:10px;border-top:1px solid var(--line);">
      <small class="muted" style="font-weight:700;margin-right:4px;">Paralelo:</small>
      ${PARALLELS.map(pr=>btn('Paralelo '+pr,'setparallel:'+pr,curParallel===pr?'primary':'secondary','style="padding:6px 12px;font-size:12px;"')).join('')}
    </div>
  </div>`;
}

function classroom(){
  if(typeof mediaUiState!=='undefined'&&!mediaUiState.loaded)refreshMediaList(true);
  const curCourse=getActiveCourse(), curParallel=getActiveParallel();
  const cMeta=COURSES[curCourse]||COURSES['6to'];
  const groupLabel=`${cMeta.label} · Paralelo “${curParallel}”`;
  const isTeacher=isTeacherUI();
  const org=Boolean(isTeacher&&typeof editorState!=='undefined'&&editorState.organizeActivities);
  const previewBanner=(isTeacherSession()&&studentPreview)
    ? `<div class="note warn" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <span><strong>Vista previa de estudiante (${esc(groupLabel)}):</strong> Tu rol real de docente y tus permisos siguen activos.</span>
        ${btn('Salir de vista previa','role','primary')}
       </div>`
    : '';

  const indexed=A.map((a,i)=>({a,i}));

  const teacherHeaderBtns=isTeacher
    ? `<div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${btn('+ Nueva actividad','actnew','primary')}
        ${btn(org?'✓ Listo de ordenar':'Organizar orden','toggleorganize',org?'primary':'secondary')}
      </div>`
    : '';

  const archivedList=(isTeacher&&org)?(db.activitiesByCourse[curCourse]||[]).filter(a=>a.archived):[];
  const archivedPanel=archivedList.length
    ? `<div class="card" style="margin-top:16px;">
        <div class="spread"><strong>Actividades archivadas (${archivedList.length})</strong><small class="muted">Restaura o elimina definitivamente sin perder numeración del resto</small></div>
        <div class="list" style="margin-top:10px;display:grid;gap:8px;">
          ${archivedList.map(ar=>`<div class="spread" style="padding:8px 10px;border:1px solid var(--line);border-radius:10px;">
            <div><strong>${esc(ar.t)}</strong> <small class="muted">· ${esc(ar.id)}</small></div>
            <div style="display:flex;gap:6px;">
              ${btn('Restaurar','actrestore:'+esc(ar.id),'secondary')}
              ${btn('Eliminar','actpurgeask:'+esc(ar.id),'danger')}
            </div>
          </div>`).join('')}
        </div>
      </div>`
    : '';

  return previewBanner +
    head('Actividades · '+groupLabel,'Aprende, experimenta y desafíate','Explora las actividades de '+cMeta.label+'. Las guías y simuladores están libres; la entrega de tareas depende de las fechas programadas por tu docente.',teacherHeaderBtns)+
    (isTeacher?courseSelectorHTML(curCourse,curParallel):'')+
    (org?'<div class="note" style="margin-bottom:12px;">Modo de organización activo: arrastra con ⋮⋮ o usa ↑ / ↓ para cambiar el orden (los IDs permanentes y registros se conservan).</div>':'')+
    `<div class="spread" style="margin-bottom:10px;"><span class="tag">${indexed.length} actividades en ${esc(cMeta.short)} “${esc(curParallel)}”</span></div>
    ${indexed.length?`<div class="grid g4" ${org?'data-reorder-list="activity"':''}>${indexed.map(({i})=>moduleCard(i)).join('')}</div>`:'<div class="empty">No hay actividades disponibles en este curso.</div>'}
    ${archivedPanel}`;
}

const moduleTabs=[
  ['aprende','book','APRENDE','Comprende conceptos clave, diagramas y ejemplos'],
  ['experimenta','flask','EXPERIMENTA','Manipula simuladores y comprueba variables'],
  ['desafiate','bolt','DESAFÍATE','Aplica lo aprendido en retos con retroalimentación'],
  ['produccion','upload','MI PRODUCCIÓN','Documenta y sube tus evidencias de la actividad']
];

function list(items){return `<ul class="list">${items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`}

function resources(i){
  const listTools=(A[i]?.tools&&A[i].tools.length)?A[i].tools:['Tinkercad'];
  return listTools.map(t=>links[t]?`<a class="btn secondary" href="${links[t]}" target="_blank" rel="noopener noreferrer">${esc(t)} ↗</a>`:'').join('');
}

function renderSingleBlockHTML(blk,a,i){
  if(!blk||blk.hidden)return '';
  const isTeacher=isTeacherUI();
  if(blk.published===false&&!isTeacher)return '';
  if(Array.isArray(blk.parallels)&&blk.parallels.length&&!isTeacher&&!blk.parallels.includes(getActiveParallel()))return '';
  if(blk.type==='divider'){
    return `<div class="blk-divider" role="separator" style="margin:18px 0;">
      <hr style="border:0;border-top:2px solid var(--line);">
      ${blk.title?`<small class="muted" style="display:block;text-align:center;margin-top:4px;">${esc(blk.title)}</small>`:''}
    </div>`;
  }
  const alignCls=`blk-align-${blk.align||'left'} blk-size-${blk.size||'full'} blk-layout-${blk.layout||'stack'}`;
  const mediaRec=(blk.mediaId&&typeof mediaUiState!=='undefined')?mediaUiState.records.find(r=>r.id===blk.mediaId):null;
  const mediaUrl=mediaRec?ElectroMediaDB.getCachedUrl(mediaRec):(isSafeHttpUrl(blk.url)?blk.url:'');
  const canDownload=isTeacher||(blk.allowDownload!==false&&mediaRec?.allowDownload!==false);
  const draftBadge=(blk.published===false&&isTeacher)?'<div style="margin-bottom:6px;"><span class="tag lock">Borrador · solo docente</span></div>':'';
  const metaLine=mediaRec?`<small class="muted" style="display:block;margin-top:4px;">${esc(mediaRec.name)} · ${esc((mediaRec.ext||mediaRec.kind||'').toUpperCase())} · ${formatFileSize(mediaRec.size)}${!canDownload?' · Solo lectura':''}</small>`:'';

  let inner='';
  switch(blk.type){
    case 'heading':
      inner=`<h3>${esc(blk.title||a.t)}</h3>${blk.text?`<p class="muted">${esc(blk.text)}</p>`:''}`;
      break;
    case 'richtext':
    case 'table':
      inner=`${blk.title?`<h3>${esc(blk.title)}</h3>`:''}<div class="rte-rendered">${typeof sanitizeRichHtml==='function'?sanitizeRichHtml(blk.html||''):esc(blk.text||'')}</div>`;
      break;
    case 'formula':
      inner=`<div class="note"><strong>${esc(blk.title||'Fórmula matemática')}:</strong> ${esc(blk.text||'')}</div>`;
      break;
    case 'gallery': {
      const galIds=Array.isArray(blk.galleryMediaIds)?blk.galleryMediaIds:[];
      const galUrls=galIds.map(id=>{
        const r=typeof mediaUiState!=='undefined'?mediaUiState.records.find(x=>x.id===id):null;
        return r?{name:r.title||r.name,url:ElectroMediaDB.getCachedUrl(r)}:null;
      }).filter(x=>x&&x.url);
      if(mediaUrl&&!galUrls.some(g=>g.url===mediaUrl))galUrls.unshift({name:blk.title||'Imagen',url:mediaUrl});
      inner=`${blk.title?`<h3>${esc(blk.title)}</h3>`:''}${blk.text?`<p class="muted">${esc(blk.text)}</p>`:''}
        ${galUrls.length
          ? `<div class="grid g3" style="margin-top:8px;">
              ${galUrls.map(g=>`<figure class="blk-figure" style="margin:0;">
                <img src="${esc(g.url)}" alt="${esc(g.name)}" class="blk-media-img" style="height:150px;object-fit:cover;cursor:pointer;" data-act="zoomimg:${esc(g.url)}:${esc(g.name)}">
                <div class="actions" style="margin-top:6px;">${btn('⛶ Pantalla completa',`zoomimg:${esc(g.url)}:${esc(g.name)}`,'secondary')}</div>
              </figure>`).join('')}
             </div>`
          : `<div class="note">Agrega imágenes desde el editor docente para conformar esta galería.</div>`}`;
      break;
    }
    case 'image':
    case 'infographic':
    case 'diagram':
      inner=`${blk.title?`<h3>${esc(blk.title)}</h3>`:''}${blk.text?`<p class="muted">${esc(blk.text)}</p>`:''}
        ${mediaUrl
          ? `<figure class="blk-figure">
              <img src="${esc(mediaUrl)}" alt="${esc(blk.title||'Recurso visual')}" class="blk-media-img">
              ${metaLine}
              <div class="actions" style="margin-top:8px;">
                ${btn('Ver en pantalla completa',`zoomimg:${esc(mediaUrl)}:${esc(blk.title||'Recurso visual')}`,'secondary')}
                ${mediaRec&&canDownload?btn('Descargar',`mediadownload:${mediaRec.id}`,'primary'):''}
              </div>
             </figure>`
          : `<div class="note">${esc(blk.text||'Adjunta una imagen, infografía o esquema eléctrico desde la Biblioteca o dispositivo.')}</div>`}`;
      break;
    case 'pdf':
    case 'presentation':
    case 'book':
    case 'spreadsheet':
      inner=`${blk.title?`<h3>${esc(blk.title)}</h3>`:''}${blk.text?`<p class="muted">${esc(blk.text)}</p>`:''}${metaLine}
        ${mediaUrl||mediaRec
          ? `<div class="blk-pdf-wrap" style="margin-top:8px;">
              ${mediaRec?.kind==='pdf'||/\.pdf($|\?)/i.test(mediaUrl)?`<iframe src="${esc(mediaUrl)}" title="${esc(blk.title||'Documento')}" style="width:100%;height:340px;border:1px solid var(--line);border-radius:10px;background:#fff;"></iframe>`:''}
              <div class="actions" style="margin-top:8px;">
                ${mediaRec?btn('Ver recurso',`mediapreview:${mediaRec.id}`,'secondary'):''}
                ${mediaRec&&canDownload?btn('Descargar',`mediadownload:${mediaRec.id}`,'primary'):(!mediaRec&&mediaUrl?`<a class="btn primary" href="${esc(mediaUrl)}" target="_blank" rel="noopener noreferrer">Abrir recurso ↗</a>`:'')}
              </div>
             </div>`
          : `<div class="note">Vincula un libro, manual, PDF, presentación o hoja de cálculo desde Biblioteca o dispositivo.</div>`}`;
      break;
    case 'video':
      inner=`${blk.title?`<h3>${esc(blk.title)}</h3>`:''}${blk.text?`<p class="muted">${esc(blk.text)}</p>`:''}
        ${mediaUrl
          ? `<video controls style="width:100%;max-height:380px;border-radius:10px;background:#000;" src="${esc(mediaUrl)}"></video>${metaLine}`
          : `<div class="note">${esc(blk.text||'Asocia un video MP4/WebM desde tu dispositivo o Biblioteca.')}</div>`}`;
      break;
    case 'audio':
      inner=`${blk.title?`<h3>${esc(blk.title)}</h3>`:''}${blk.text?`<p class="muted">${esc(blk.text)}</p>`:''}
        ${mediaUrl
          ? `<audio controls style="width:100%;" src="${esc(mediaUrl)}"></audio>${metaLine}`
          : `<div class="note">${esc(blk.text||'Asocia un audio MP3/WAV/OGG desde tu dispositivo o Biblioteca.')}</div>`}`;
      break;
    case 'file':
      inner=`<div class="spread" style="gap:10px;flex-wrap:wrap;"><div><strong>${esc(blk.title||mediaRec?.title||mediaRec?.name||'Material descargable')}</strong>${blk.text?`<br><small class="muted">${esc(blk.text)}</small>`:''}${metaLine}</div>
        <div class="actions" style="margin:0;">
          ${mediaRec?btn('Ver recurso',`mediapreview:${mediaRec.id}`,'secondary'):''}
          ${mediaRec&&canDownload?btn('Descargar',`mediadownload:${mediaRec.id}`,'primary'):(!mediaRec&&mediaUrl?`<a class="btn primary" href="${esc(mediaUrl)}" target="_blank" rel="noopener noreferrer">Abrir ↗</a>`:'')}
        </div></div>`;
      break;
    case 'link':
    case 'ext_lab':
      inner=`<div class="spread"><div><strong>${esc(blk.title||(blk.type==='ext_lab'?'Laboratorio externo':'Enlace recomendado'))}</strong>${blk.text?`<br><small class="muted">${esc(blk.text)}</small>`:''}</div>
        ${isSafeHttpUrl(blk.url)?`<a class="btn secondary" href="${esc(blk.url)}" target="_blank" rel="noopener noreferrer">Abrir recurso ↗</a>`:''}</div>`;
      break;
    case 'html_embed':
    case 'animacion_html': {
      const refMod=blk.refId&&typeof getCustomModulesList==='function'?getCustomModulesList('all').find(m=>m.id===blk.refId):null;
      const modData=refMod||{id:blk.id,title:blk.title||(blk.type==='animacion_html'?'Animación interactiva':'Módulo HTML interactivo'),htmlContent:blk.htmlContent||'',url:blk.url||'',height:blk.height||440,size:blk.size||'full',responsive:blk.responsive!==false,allowFullscreen:blk.allowFullscreen!==false};
      inner=`${blk.title?`<h3>${esc(blk.title)}</h3>`:''}${blk.text?`<p class="muted">${esc(blk.text)}</p>`:''}`+
        (typeof renderSandboxedModuleFrame==='function'?renderSandboxedModuleFrame(modData,'blkmod_'+blk.id):'');
      break;
    }
    case 'model3d':
      inner=typeof renderModel3DHTML==='function'?renderModel3DHTML(blk.refId||'breaker'):'';
      break;
    case 'simulator': {
      const customSim=blk.refId&&typeof getCustomModulesList==='function'?getCustomModulesList('all').find(m=>m.id===blk.refId):null;
      if(customSim&&typeof renderSandboxedModuleFrame==='function'){
        inner=`${blk.title?`<h3>${esc(blk.title)}</h3>`:''}`+renderSandboxedModuleFrame(customSim,'blksim_'+blk.id);
      }else{
        inner=simHTML(blk.refId||a.simType||'ohm',i);
      }
      break;
    }
    case 'calculator': {
      const calc=(typeof CALCULATORS!=='undefined')?(CALCULATORS.find(c=>c.id===blk.refId)||CALCULATORS[0]):null;
      inner=calc&&typeof renderCalculatorBody==='function'?renderCalculatorBody(calc,true):'';
      break;
    }
    case 'game':
    case 'crossword':
    case 'wordsearch':
    case 'puzzle': {
      const rawMode=blk.refId||(blk.type!=='game'?blk.type:'');
      const gameMode=(rawMode&&typeof GAME_MODE_LIST!=='undefined'&&GAME_MODE_LIST.some(g=>g[0]===rawMode))?rawMode:null;
      inner=`${blk.title?`<h3>${esc(blk.title)}</h3>`:''}${blk.text?`<p class="muted">${esc(blk.text)}</p>`:''}${typeof renderArcadeGameHTML==='function'?renderArcadeGameHTML(true,gameMode):btn('Ir a juegos','nav:arcade','secondary')}`;
      break;
    }
    case 'quiz_random':
    case 'quiz_bank': {
      inner=`${blk.title?`<h3 style="margin-bottom:8px;">${esc(blk.title)}</h3>`:''}${blk.text?`<p class="muted" style="margin-bottom:8px;">${esc(blk.text)}</p>`:''}${challengeHTML()}${typeof renderQuestionBankEditor==='function'?renderQuestionBankEditor(a):''}`;
      break;
    }
    case 'challenge':
      inner=`<div class="note"><strong>${esc(blk.title||a.product)}</strong><br>${esc(blk.text||'')}</div>`;
      break;
    case 'project_access':
      inner=blk.subtype==='full_submission'
        ? renderMiProduccionBlock(a,i,profile())
        : `<div class="spread"><div><strong>${esc(blk.title||'Mi producción · Registro de proyecto')}</strong><br><small class="muted">${esc(blk.text||'Documenta tu experiencia y envíala en el bloque de entrega de abajo.')}</small></div>${btn('Ver mis producciones','nav:projects','secondary')}</div>`;
      break;
    case 'reflection_prompt': {
      const curCourse=getActiveCourse();
      const prof=profile();
      const savedRef=prof.reflections?.[curCourse+':'+a.id]??prof.reflections?.[curCourse+'-'+i]??prof.reflections?.[i]??'';
      inner=`<h3>${esc(blk.title||'Formulación de preguntas y reflexión técnica')}</h3>
        <p class="muted" style="margin-bottom:8px;">${esc(blk.text||a.reflect)}</p>
        <div class="field">
          <label for="reflection">Tu análisis o solución propuesta (sin calificación)</label>
          <textarea id="reflection" maxlength="4000" placeholder="Escribe tu hipótesis, diseño o conclusión técnica...">${esc(savedRef)}</textarea>
        </div>
        ${btn('Guardar reflexión técnica','reflection','secondary')}`;
      break;
    }
    default:
      inner=`${blk.title?`<h3>${esc(blk.title)}</h3>`:''}${blk.text?`<p>${esc(blk.text)}</p>`:''}`;
  }
  return `<div class="subpanel blk-view ${alignCls}" style="margin-top:12px;">${draftBadge}${inner}</div>`;
}

function learnSectionHTML(a,i,p){
  const cap=CAPACITIES[a.capacity]||CAPACITIES.critico;
  const cover=getCoverSrc(a);
  const customBlocks=(a.blocks?.aprende||[]).filter(b=>!b.hidden);
  const isSeeded=Boolean(a.blocksSeeded);
  return `<div class="section-banner section-aprende">
      <div class="eyebrow">Aprende · Comprensión visual y conceptual</div>
      <h2>${esc(a.challenge||a.t)}</h2>
      <p>${esc(a.sub)}. Fortalece la capacidad: <strong>${esc(cap.label)}</strong>.</p>
    </div>

    ${isSeeded
      ? `<div class="moduleart" style="height:175px;border-radius:12px;border:1px solid var(--line);position:relative;margin-top:12px;">
          ${activityCoverHTML(a,i)}
          ${cover?`<button type="button" class="btn secondary" style="position:absolute;bottom:8px;right:8px;padding:4px 8px;font-size:11px;" data-act="zoomimg:${esc(cover)}:${esc(a.t)}">⛶ Ampliar</button>`:''}
        </div>
        ${customBlocks.map(b=>renderSingleBlockHTML(b,a,i)).join('')}`
      : `<div class="learn-grid">
          <div class="learn-visual-box">
            <div class="moduleart" style="height:165px;border-radius:12px;border:1px solid var(--line);position:relative;">
              ${activityCoverHTML(a,i)}
              ${cover?`<button type="button" class="btn secondary" style="position:absolute;bottom:8px;right:8px;padding:4px 8px;font-size:11px;" data-act="zoomimg:${esc(cover)}:${esc(a.t)}">⛶ Ampliar</button>`:''}
            </div>
            <div class="note" style="margin-top:12px;">
              <strong>Ejemplo contextualizado:</strong> ${esc(a.example||a.sub)}
            </div>
          </div>
          <div class="stack">
            <div class="subpanel">
              <h3>Ideas clave</h3>
              <div class="concept-list">
                ${(a.theory||[]).map((t,idx)=>`<div class="concept-chip"><span>0${idx+1}</span><p>${esc(t)}</p></div>`).join('')}
              </div>
            </div>
          </div>
        </div>
        ${customBlocks.length?customBlocks.map(b=>renderSingleBlockHTML(b,a,i)).join(''):''}
        <div class="subpanel" style="margin-top:16px;">
          <h3>Observa y formula preguntas</h3>
          <p class="muted" style="margin-bottom:10px;">Analiza estas situaciones reales antes de pasar al simulador:</p>
          <div class="grid g2">
            ${(a.practice||[]).map((pr,idx)=>`<div class="inquiry-card"><span class="tag now">Pregunta guía ${idx+1}</span><p>${esc(pr)}</p></div>`).join('')}
          </div>
        </div>`}
    ${typeof renderInlineSectionBlocksPanel==='function'?renderInlineSectionBlocksPanel(a,'aprende'):''}

    <div class="actions">
      ${btn('Ir a EXPERIMENTA '+icon('arrow',16),'tab:experimenta','primary')}
      ${btn('Descargar guía de estudio','guide:'+i,'secondary')}
      ${btn('Glosario técnico','nav:glossary','secondary')}
    </div>`;
}

function experimentSectionHTML(a,i){
  const simInfo=SIM_CATALOG[a.simType]||{name:'Simulador eléctrico',desc:'Exploración interactiva'};
  const customBlocks=(a.blocks?.experimenta||[]).filter(b=>!b.hidden);
  const isSeeded=Boolean(a.blocksSeeded);
  const hasSimBlock=isSeeded||customBlocks.some(b=>b.type==='simulator');
  return `<div class="section-banner section-experimenta">
      <div class="eyebrow">Experimenta · Simulación asignada al contenido</div>
      <h2>${esc(simInfo.name)}</h2>
      <p>${esc(simInfo.desc)}</p>
    </div>
    ${!hasSimBlock?`<div style="margin-top:16px;">${simHTML(a.simType,i)}</div>`:''}
    ${customBlocks.map(b=>renderSingleBlockHTML(b,a,i)).join('')}
    ${typeof renderInlineSectionBlocksPanel==='function'?renderInlineSectionBlocksPanel(a,'experimenta'):''}
    <div class="subpanel" style="margin-top:16px;">
      <h3>Herramientas y laboratorios complementarios</h3>
      <div class="actions" style="margin-top:8px;">
        ${resources(i)}
        <a class="btn secondary" href="${links.ESP32Labs}" target="_blank" rel="noopener noreferrer">ESP32 Labs ↗</a>
        ${btn('Abrir Calculadoras','nav:calculadoras','secondary')}
        ${btn('Abrir Laboratorio completo','nav:lab','secondary')}
        ${btn('Continuar a DESAFÍATE '+icon('arrow',16),'tab:desafiate','primary')}
      </div>
    </div>`;
}

function renderMiProduccionBlock(a,i,p){
  const curCourse=getActiveCourse(), curParallel=getActiveParallel();
  const isTeacher=isTeacherUI();
  const editActive=Boolean(isTeacher&&typeof editorState!=='undefined'&&editorState.activityEditMode);
  const reqs=getActivitySubmissions(a.id,curCourse,curParallel);
  const myProds=(typeof getStudentProductionsForActivity==='function')
    ? getStudentProductionsForActivity(p.id,a.id,curCourse)
    : (p.projects||[]).filter(pj=>pj.activityId===a.id||String(pj.activity)===String(i));

  const reqCards=reqs.map((req,rIdx)=>{
    const st=evaluateSubmissionStatus(req);
    const canSend=isTeacher||st.canUpload;
    const prevMatch=myProds.find(pr=>pr.submissionId===req.id)||myProds[rIdx]||null;
    const isPrevOwner=prevMatch&&(prevMatch.ownerProfileId===p.id||!prevMatch.ownerProfileId);
    const modMode=req.modalityMode||'both';
    const maxM=Number(req.maxMembers||0);
    const modTxt=(typeof MODALITY_MODE_LABELS!=='undefined'?MODALITY_MODE_LABELS[modMode]:'Individual o grupal')+(maxM>0?` (máx. ${maxM})`:'');

    const teacherReqControls=editActive
      ? `<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:10px;padding-top:10px;border-top:1px dashed var(--line);">
          ${btn(req.enabled?'Cerrar envío':'Abrir / Reabrir envío',`subtoggle:${a.id}:${req.id}`,'secondary')}
          ${btn(req.allowEdit?'Edición permitida ✓':'Edición bloqueada',`subtoggleedit:${a.id}:${req.id}`,'secondary')}
          <input type="date" id="subsd_${esc(req.id)}" value="${esc(req.startDate||'')}" aria-label="Inicio" style="width:auto;padding:4px 8px;">
          <input type="date" id="subed_${esc(req.id)}" value="${esc(req.endDate||'')}" aria-label="Fin" style="width:auto;padding:4px 8px;">
          <select id="submod_${esc(req.id)}" aria-label="Modalidad permitida" style="width:auto;padding:4px 8px;">
            <option value="both" ${modMode==='both'?'selected':''}>Individual o grupal</option>
            <option value="individual" ${modMode==='individual'?'selected':''}>Solo individual</option>
            <option value="grupal" ${modMode==='grupal'?'selected':''}>Solo grupal</option>
          </select>
          <input type="number" id="submax_${esc(req.id)}" min="0" max="15" value="${maxM}" aria-label="Máx. integrantes (0=libre)" title="Máximo de integrantes (0 = sin límite)" style="width:76px;padding:4px 8px;">
          ${btn('Guardar ajustes',`subsavedates:${a.id}:${req.id}`,'primary')}
          ${reqs.length>1?btn('Eliminar',`subdel:${a.id}:${req.id}`,'danger'):''}
         </div>`
      : '';

    return `<div class="card" style="padding:14px;background:var(--panel2);box-shadow:none;">
      <div class="spread" style="gap:8px;flex-wrap:wrap;">
        <div>
          <span class="tag ${st.cls}">${esc(st.label)}</span>
          <strong style="margin-left:6px;">${esc(req.title)}</strong>
          <span class="tag" style="margin-left:6px;">${esc(modTxt)}</span>
        </div>
        <small class="muted">${esc(st.detail)}</small>
      </div>
      <p style="margin:8px 0 6px;">${esc(req.instructions)}</p>
      <small class="muted"><strong>Formatos admitidos:</strong> ${esc(req.acceptedTypes)} · ${req.allowEdit?'Permite modificar envío antes del cierre':'Envío único'}</small>
      <div class="actions" style="margin-top:10px;">
        ${btn(canSend?'Enviar Mi producción':'Envío '+st.label.toLowerCase(),`newproject:${a.id}:${req.id}`,canSend?'primary':'secondary',canSend?'':'disabled')}
        ${prevMatch&&isPrevOwner&&canSend&&req.allowEdit&&prevMatch.id?btn('Editar mi entrega anterior','editprod:'+prevMatch.id,'secondary'):''}
        ${prevMatch&&!isPrevOwner?btn('Ver entrega grupal compartida','nav:projects','secondary'):''}
      </div>
      ${teacherReqControls}
    </div>`;
  }).join('');

  const newSubForm=editActive
    ? `<details style="margin-top:12px;">
        <summary class="btn secondary" style="display:inline-flex;cursor:pointer;">+ Crear nueva solicitud de entrega en «Mi producción»</summary>
        <form id="subNewForm" data-actid="${esc(a.id)}" style="margin-top:10px;padding:12px;border:1px solid var(--line);border-radius:10px;">
          <div class="grid g2">
            <div class="field"><label for="snTitle">Título de solicitud *</label><input id="snTitle" required maxlength="100" placeholder="Ej. Informe y fotos de tablero armado"></div>
            <div class="field"><label for="snTypes">Tipos de archivo admitidos</label><input id="snTypes" value="Fotografía, Esquema, PDF, Video o Enlace"></div>
          </div>
          <div class="field"><label for="snInst">Instrucciones claras</label><input id="snInst" placeholder="Describe qué evidencias debe documentar el estudiante"></div>
          <div class="grid g3">
            <div class="field"><label for="snStart">Fecha de inicio</label><input id="snStart" type="date"></div>
            <div class="field"><label for="snEnd">Fecha de finalización</label><input id="snEnd" type="date"></div>
            <div class="field"><label for="snModality">Modalidad</label><select id="snModality"><option value="both">Individual o grupal</option><option value="individual">Solo individual</option><option value="grupal">Solo grupal</option></select></div>
          </div>
          <div class="grid g2">
            <div class="field"><label for="snMaxMembers">Límite de integrantes (0 = sin límite)</label><input id="snMaxMembers" type="number" min="0" max="15" value="0"></div>
            <div class="field" style="display:flex;align-items:center;gap:10px;padding-top:18px;">
              <label class="checkrow" style="margin:0;"><input type="checkbox" id="snEnabled" checked> Habilitada</label>
              <label class="checkrow" style="margin:0;"><input type="checkbox" id="snAllowEdit" checked> Editable</label>
            </div>
          </div>
          <button type="submit" class="btn primary">Guardar solicitud de entrega</button>
        </form>
      </details>`
    : '';

  const pastMine=myProds.length
    ? `<div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--line);">
        <small class="muted" style="font-weight:700;display:block;margin-bottom:6px;">Tus producciones registradas en esta actividad (${myProds.length}):</small>
        <div class="stack" style="gap:6px;">
          ${myProds.map(pr=>{
            const mems=typeof getProductionMembers==='function'?getProductionMembers(pr.id):[];
            const stM=(typeof PRODUCTION_STATUS_META!=='undefined'&&typeof normalizeProductionStatus==='function')?PRODUCTION_STATUS_META[normalizeProductionStatus(pr.status)]:{label:'Entregado',cls:'now'};
            return `<div class="spread" style="padding:8px 10px;border:1px solid var(--line);border-radius:8px;gap:8px;flex-wrap:wrap;">
              <div>
                <strong>${esc(pr.title)}</strong>
                <span class="tag ${stM.cls}" style="margin-left:6px;">${esc(stM.label)}</span>
                <small class="muted"> · ${pr.modality==='grupal'?`Grupal (${mems.length} int.)`:'Individual'}</small>
              </div>
              ${btn('Ver en Mis producciones','nav:projects','secondary')}
            </div>`;
          }).join('')}
        </div>
      </div>`
    : '';

  return `<div class="subpanel" style="margin-top:16px;">
    <div class="spread" style="margin-bottom:8px;flex-wrap:wrap;gap:6px;">
      <div>
        <div class="eyebrow">Documentación estudiantil · Evaluación docente</div>
        <h3 style="margin:0;">Mi producción</h3>
      </div>
      ${btn('Mis producciones y galería','nav:projects','secondary')}
    </div>
    ${list(a.task||[])}
    <div class="stack" style="gap:10px;margin-top:10px;">${reqCards}</div>
    ${newSubForm}
    ${pastMine}
    <div class="note warn" style="margin-top:10px;">Realiza las prácticas físicas únicamente con supervisión docente y baja tensión aislada.</div>
  </div>`;
}

function produccionSectionHTML(a,i,p){
  return `<div class="section-banner section-produccion">
      <div class="eyebrow">Mi producción · Evidencias y entregas</div>
      <h2>Entrega de actividad: ${esc(a.product)}</h2>
      <p>Documenta tus materiales, esquemas, procedimiento y sube tus archivos o enlaces para evaluación docente.</p>
    </div>
    ${renderMiProduccionBlock(a,i,p)}`;
}

function desafiateSectionHTML(a,i,p){
  const curCourse=getActiveCourse(), curParallel=getActiveParallel();
  const savedRef=p.reflections?.[curCourse+':'+a.id]??p.reflections?.[curCourse+'-'+i]??p.reflections?.[i]??'';
  const customBlocks=(a.blocks?.desafiate||[]).filter(b=>!b.hidden&&!(b?.type==='project_access'&&b?.subtype==='full_submission'));
  const isSeeded=Boolean(a.blocksSeeded);
  return `<div class="section-banner section-desafiate">
      <div class="eyebrow">Desafíate · Experiencias lúdicas y retos</div>
      <h2>Reto técnico: ${esc(a.product)}</h2>
      <p>Participa en bancos de preguntas, juegos interactivos, detección de fallas y retos técnicos aplicados.</p>
    </div>

    ${isSeeded
      ? `${customBlocks.map(b=>renderSingleBlockHTML(b,a,i)).join('')}
         ${typeof renderInlineSectionBlocksPanel==='function'?renderInlineSectionBlocksPanel(a,'desafiate'):''}`
      : `${customBlocks.map(b=>renderSingleBlockHTML(b,a,i)).join('')}
         ${typeof renderInlineSectionBlocksPanel==='function'?renderInlineSectionBlocksPanel(a,'desafiate'):''}
         ${typeof renderDesafiateHubHTML==='function'?renderDesafiateHubHTML(a,i):`<div class="subpanel" style="margin-top:16px;">${challengeHTML()}</div>`}
         <div class="subpanel" style="margin-top:16px;">
           <h3>Formulación de preguntas y reflexión técnica</h3>
           <p class="muted" style="margin-bottom:8px;">${esc(a.reflect)}</p>
           <div class="field">
             <label for="reflection">Tu análisis o solución propuesta (sin calificación)</label>
             <textarea id="reflection" maxlength="4000" placeholder="Escribe tu hipótesis, diseño o conclusión técnica...">${esc(savedRef)}</textarea>
           </div>
           ${btn('Guardar reflexión técnica','reflection','secondary')}
         </div>`}`;
}

function module(){
  const curCourse=getActiveCourse(), curParallel=getActiveParallel();
  const a=A[moduleId]||A[0];
  if(!a)return '<div class="empty">No hay actividades disponibles en este curso.</div>';
  if(isTeacherUI()&&typeof editorState!=='undefined'&&editorState.activityEditMode){
    editorState.actId=a.id;
    editorState.section=tab;
  }
  const st=getActivityStatus(a.id,curCourse,curParallel);
  const p=profile();
  const ex=getExploredActivity(p,a.id,curCourse);
  let inner='';
  if(tab==='aprende')inner=learnSectionHTML(a,moduleId,p);
  else if(tab==='experimenta')inner=experimentSectionHTML(a,moduleId);
  else if(tab==='produccion')inner=produccionSectionHTML(a,moduleId,p);
  else inner=desafiateSectionHTML(a,moduleId,p);

  const editActive=Boolean(isTeacherUI()&&typeof editorState!=='undefined'&&editorState.activityEditMode);
  const hdrBtns=`<div style="display:flex;gap:8px;flex-wrap:wrap;">
    ${btn('← Volver a actividades','nav:class','secondary')}
    ${isTeacherUI()?btn(editActive?'✓ Finalizar edición':'Activar modo de edición','toggleactedit',editActive?'primary':'secondary'):''}
    ${btn(projectorMode?'Salir de Proyector':'Modo proyector','toggleprojector','secondary')}
  </div>`;

  return head('Actividad '+String(moduleId+1).padStart(2,'0'),a.t,a.sub,hdrBtns)+
    (typeof renderInlineActivityMetaPanel==='function'?renderInlineActivityMetaPanel(a):'')+
    `<div class="tabs phase-tabs" role="tablist" aria-label="Momentos de la actividad">
      ${moduleTabs.map(([k,ic,title])=>`<button type="button" role="tab" aria-selected="${tab===k}" class="phase-tab tab-${k} ${tab===k?'active':''}" data-act="tab:${k}">${icon(ic,16)} <span>${title}</span></button>`).join('')}
    </div>
    <div class="detailgrid">
      <div class="card section-shell section-shell-${tab}">${inner}</div>
      <aside class="stack">
        <div class="card">
          <div class="eyebrow">Capacidad priorizada</div>
          <div style="margin:8px 0;">${capacityBadge(a.capacity,true)}</div>
          <div class="moduleart" style="border-radius:10px;margin-top:10px;">${activityCoverHTML(a,moduleId)}</div>
          <h3 style="margin-top:14px">Producto / tarea sugerida</h3>
          <p>${esc(a.product)}</p>
        </div>
        <div class="card">
          <div class="eyebrow">Subida de tarea y participación</div>
          <div class="spread" style="margin:8px 0;"><small class="muted">Entrega:</small><span class="tag ${st.cls}">${esc(st.label)}</span></div>
          <small class="muted" style="display:block;margin-bottom:10px;">${esc(formatScheduleSpan(st.schedule))}</small>
          <div class="participation-list">
            <div class="spread"><small>Aprende (libre)</small><span class="tag ${ex.learn?'ok':'lock'}">${ex.learn?'Explorado':'Pendiente'}</span></div>
            <div class="spread"><small>Experimenta (libre)</small><span class="tag ${ex.sim?'ok':'lock'}">${ex.sim?'Explorado':'Pendiente'}</span></div>
            <div class="spread"><small>Desafíate (libre)</small><span class="tag ${ex.challenge?'ok':'lock'}">${ex.challenge?'Completado':'Pendiente'}</span></div>
          </div>
          <small class="muted" style="display:block;margin-top:10px;">Las guías y simuladores siempre están libres, sin calificaciones académicas.</small>
        </div>
      </aside>
    </div>`;
}

// ==============================================================================
// 7. DESAFÍATE (SIN CALIFICACIONES), PROYECTOS, BIBLIOTECA, HERRAMIENTAS Y GAMIFICACIÓN
// ==============================================================================
function challengeHTML(){
  const curAct=A[moduleId];
  const cfg=typeof getActivityChallengeConfig==='function'?getActivityChallengeConfig(curAct):{quizCount:4,quizRandom:true,timerMode:'elapsed',timerSeconds:90};
  const basePool=typeof getEffectiveChallengeQuestions==='function'?getEffectiveChallengeQuestions(curAct):[];
  if(!quiz||quiz.actId!==curAct?.id){
    quiz={actId:curAct?.id||'',index:0,answers:[],selected:null,checked:false,done:false,pool:basePool,finalTime:0,xpGained:0,bestInfo:null};
    if(basePool.length&&typeof electroTimer!=='undefined'){
      electroTimer.start({
        mode:cfg.timerMode,
        limitSec:cfg.timerSeconds,
        contextKey:'quiz:'+(curAct?.id||''),
        onExpire:()=>{
          if(quiz&&!quiz.done){
            quiz.done=true;
            quiz.finalTime=electroTimer.elapsedSec;
            quiz.timedOut=true;
            render();
          }
        }
      });
    }
  }
  const all=quiz.pool&&quiz.pool.length?quiz.pool:basePool;
  if(!all.length)return '<div class="note">El docente aún no agregó preguntas en el banco de esta actividad.</div>';
  const q=quiz;
  if(q.done){
    const hits=q.answers.filter(Boolean).length;
    const tTxt=typeof electroTimer!=='undefined'?electroTimer.formatMMSS(q.finalTime||0):'00:00';
    const recTxt=q.bestInfo?.isNewRecord?' · 🏆 ¡Nueva marca personal!':(q.bestInfo?.bestSec?` · Mejor marca: ${electroTimer.formatMMSS(q.bestInfo.bestSec)}`:'');
    return `<div class="eyebrow">Desafío completado · Sin calificación académica</div>
      <h3 style="margin-top:8px;">${q.timedOut?'Tiempo concluido — Buen intento':'¡Excelente participación!'}</h3>
      <p>Resolviste <strong>${q.answers.length} de ${all.length}</strong> preguntas (${hits} coincidencias inmediatas) en <strong>${tTxt}</strong>${recTxt}.${q.xpGained>0?` Obtuviste <strong>+${q.xpGained} XP</strong> de participación.`:' Puedes reintentar las veces que quieras con preguntas mezcladas.'}</p>
      <div class="actions">
        ${btn('Volver a intentar (nuevas preguntas aleatorias)','quizreset','primary')}
        ${btn('← Volver a desafíos','desafiateback','secondary')}
      </div>`;
  }
  const curQ=all[q.index]||all[0];
  const opts=curQ.shuffledOptions||curQ.options||[];
  const letters=['A','B','C','D','E'];
  const qImgRec=curQ.imageMediaId&&typeof mediaUiState!=='undefined'?mediaUiState.records.find(m=>m.id===curQ.imageMediaId):null;
  const qImgUrl=qImgRec&&typeof ElectroMediaDB!=='undefined'?ElectroMediaDB.getCachedUrl(qImgRec):'';
  return `<div class="spread" style="gap:8px;flex-wrap:wrap;">
      <div class="eyebrow">Banco aleatorio · ${cfg.quizRandom?'Preguntas y opciones mezcladas (Fisher-Yates)':'Orden del banco'} · Sin calificación</div>
      <div style="display:flex;gap:8px;align-items:center;">
        ${typeof electroTimer!=='undefined'?electroTimer.renderPillHtml():''}
        <small>Pregunta ${q.index+1} de ${all.length}</small>
      </div>
    </div>
    <div style="margin:10px 0">${progress((q.index/Math.max(1,all.length))*100)}</div>
    ${(curQ.topic||curQ.difficulty)?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
      ${curQ.topic?`<span class="tag now">${esc(curQ.topic)}</span>`:''}
      ${curQ.difficulty?`<span class="tag">${esc(curQ.difficulty)}</span>`:''}
    </div>`:''}
    <h3>${esc(curQ.text)}</h3>
    ${qImgUrl?`<img src="${esc(qImgUrl)}" alt="Imagen de apoyo de la pregunta" data-act="zoomimg:${esc(qImgUrl)}:Pregunta" style="max-width:100%;max-height:200px;object-fit:contain;border-radius:10px;border:1px solid var(--line);margin-top:8px;cursor:zoom-in;">`:''}
    <div style="margin-top:14px">
      ${opts.map((opt,j)=>{
        const isSel=q.selected===opt.id;
        const isRight=opt.id===curQ.correctOptionId;
        const cls=q.checked?(isRight?'good':(isSel?'bad':'')):'';
        return `<label class="option ${cls}">
          <input type="radio" name="quiz" value="${esc(opt.id)}" ${isSel?'checked':''} ${q.checked?'disabled':''}> <strong>${letters[j]||''})</strong> ${esc(opt.text)}
        </label>`;
      }).join('')}
    </div>
    ${q.checked
      ? `<div class="feedback ${q.selected===curQ.correctOptionId?'good':'bad'}">
          <strong>${q.selected===curQ.correctOptionId?'¡Buen análisis técnico!':'Pista de revisión:'}</strong><br>${esc(curQ.feedback)}
        </div>
        ${btn(q.index===all.length-1?'Finalizar desafío':'Siguiente pregunta','quiznext','primary')}`
      : btn('Comprobar respuesta','quizcheck','primary',!q.selected?'disabled':'')}`;
}

let activeSubmissionReqId='';
let editingProjectIdx=-1;
let editingProdId='';

function preserveProjectFormAndRender(focusId=''){
  const fields=['ptitle','pactivity','pdesc','pmaterials','pschematic','pprocess','presults','pconclusions','pvideo'];
  const snap={};
  fields.forEach(id=>{const el=$(id);if(el)snap[id]=el.value;});
  render();
  fields.forEach(id=>{const el=$(id);if(el&&snap[id]!==undefined)el.value=snap[id];});
  if(focusId){
    const fel=$(focusId);
    if(fel){fel.focus();try{fel.setSelectionRange(fel.value.length,fel.value.length);}catch{}}
  }
}

function projectForm(i=-1, editId=''){
  if(typeof renderProductionFormHTML==='function'){
    return renderProductionFormHTML(i, typeof editId==='string'?editId:'');
  }
  return '<div class="empty">Módulo de producciones no cargado.</div>';
}

function projectCard(proj,j,ownerProfId,teacher=false){
  const isPub=proj.pubStatus==='autorizado';
  const actList=getCourseActivities(proj.course||'6to',true);
  const foundIdx=proj.activityId?actList.findIndex(x=>x.id===proj.activityId):-1;
  const displayIdx=foundIdx>=0?foundIdx:Math.max(0,Number(proj.activity)||0);
  const actObj=actList[displayIdx];
  const actTitle=actObj?.t||`Actividad ${displayIdx+1}`;
  return `<article class="card">
    ${proj.image?`<img class="projectthumb" src="${esc(proj.image)}" alt="Evidencia visual del proyecto ${esc(proj.title)}">`:`<div class="moduleart" style="border-radius:10px">${art(Math.min(Math.max(0,A.length-1),displayIdx))}</div>`}
    <div class="spread" style="margin:12px 0 6px">
      <span class="tag">${esc(COURSES[proj.course||'6to']?.short||'6°')} “${esc(proj.parallel||'A')}” · Act. ${String(displayIdx+1).padStart(2,'0')}</span>
      <span class="tag ${isPub?'ok':'now'}">${isPub?'Autorizado':'Privado / En desarrollo'}</span>
    </div>
    <h3>${esc(proj.title)}</h3>
    <small class="muted">${esc(actTitle)}</small>
    <p class="wraptext">${esc(proj.desc)}</p>
    <p><strong>Integrantes:</strong> ${esc(proj.authors||'Sin especificar')}</p>
    <details style="margin-top:10px">
      <summary>Ver documentación completa</summary>
      <p class="wraptext"><b>Materiales:</b> ${esc(proj.materials||'—')}</p>
      <p class="wraptext"><b>Esquema eléctrico:</b> ${esc(proj.schematic||'—')}</p>
      <p class="wraptext"><b>Procedimiento:</b> ${esc(proj.process||'—')}</p>
      <p class="wraptext"><b>Resultados:</b> ${esc(proj.results||'—')}</p>
      <p class="wraptext"><b>Conclusiones:</b> ${esc(proj.conclusions||'—')}</p>
      ${proj.videoUrl&&isSafeHttpUrl(proj.videoUrl)?`<p><a href="${esc(proj.videoUrl)}" target="_blank" rel="noopener noreferrer">Ver video de demostración ↗</a></p>`:''}
      ${proj.docMediaId?`<p>${btn('📎 Ver documento adjunto: '+(proj.docName||'Archivo'),'mediapreview:'+proj.docMediaId,'secondary')}</p>`:''}
      <p class="wraptext"><b>Observación docente (sin nota):</b> ${esc(proj.feedback||'Pendiente de revisión')}</p>
    </details>
    <div class="actions">
      ${teacher
        ? btn('Revisar / Publicar',`reviewproj:${ownerProfId}:${j}`,'secondary')
        : (ownerProfId===profile().id ? `${btn('Editar','editproj:'+j,'secondary')} ${btn('Eliminar','deleteproject:'+j,'danger')}` : '')}
    </div>
  </article>`;
}

function projects(){
  if(typeof renderStudentProductionsView==='function')return renderStudentProductionsView();
  return head('Producciones estudiantiles','Mis producciones','Módulo de producciones no disponible.',btn('← Volver a actividades','nav:class','secondary'));
}

function tools(){
  return calculadorasView();
}

function arcade(){
  const p=profile();
  return head('ElectroMax Arcade','Minijuegos y retos interactivos','Practica diagnóstico de fallas, cálculo rápido de Ohm y asociación de simbología sin calificaciones ni restricciones.',btn('← Volver a actividades','nav:class','secondary'))+
  `<div class="grid g3 stats" style="margin-bottom:14px;">
    ${stat('award',(p.xp||0)+' XP','Experiencia motivacional')}
    ${stat('gamepad',String(p.gameWins||0),'Aciertos en minijuegos')}
    ${stat('bolt','Nivel '+(Math.floor((p.xp||0)/100)+1),'Rango de participación')}
  </div>`+
  (typeof renderArcadeGameHTML==='function'?renderArcadeGameHTML(false):'<div class="empty">Módulo de juegos no cargado.</div>')+
  `<div class="note" style="margin-top:14px;">
    <strong>Desafíos colaborativos en preparación:</strong> Cada reto registra logros localmente. La modalidad multijugador en tiempo real requiere un servidor WebSocket institucional y no se simula sin conexión real.
  </div>`;
}

function rewards(){
  const p=profile();
  const xp=p.xp||0;
  const level=Math.floor(xp/100)+1;
  const explored=getExploredCount(p);
  const badges=(typeof getProfileBadges==='function')?getProfileBadges(p):[];
  const unlockedCount=badges.filter(b=>b.unlocked).length;
  const avatars=(typeof AVATAR_CATALOG!=='undefined')?AVATAR_CATALOG:[];

  return head('Gamificación formativa','Mis recompensas, insignias y avatares','Reconocimiento a tu participación activa. Los XP, insignias y avatares jamás generan notas ni bloquean actividades.',`<div style="display:flex;gap:8px;flex-wrap:wrap;">${btn('← Volver a actividades','nav:class','secondary')}${btn('Jugar minijuegos','nav:arcade','primary')}</div>`)+
  `<div class="grid g4 stats">
    ${stat('award',xp+' XP','Experiencia acumulada')}
    ${stat('bolt','Nivel '+level,'Rango de participación')}
    ${stat('check',unlockedCount+'/'+badges.length,'Insignias desbloqueadas')}
    ${stat('book',explored+'/'+A.length,'Actividades exploradas')}
  </div>
  <div class="card">
    <div class="spread">
      <div>
        <h3>Progreso hacia el siguiente nivel</h3>
        <small class="muted">${xp%100} / 100 XP para alcanzar el Nivel ${level+1}</small>
      </div>
      <span class="tag now">Independiente de evaluación</span>
    </div>
    <div style="margin-top:12px;">${progress(xp%100)}</div>
  </div>
  <section class="card" style="margin-top:16px;">
    <h2>Insignias y logros (${unlockedCount} de ${badges.length})</h2>
    <div class="grid g3" style="margin-top:12px;">
      ${badges.map(b=>`<article class="card" style="background:var(--panel2);box-shadow:none;opacity:${b.unlocked?1:.62};border-color:${b.unlocked?'var(--cyan)':'var(--line)'};">
        <div class="spread">
          <span class="tag ${b.unlocked?'ok':'lock'}">${b.unlocked?'Desbloqueada':'Pendiente'}</span>
          ${icon(b.icon||'award',18)}
        </div>
        <h3 style="margin-top:8px;">${esc(b.title)}</h3>
        <p>${esc(b.desc)}</p>
      </article>`).join('')}
    </div>
  </section>
  <section class="card" style="margin-top:16px;">
    <h2>Avatares desbloqueables</h2>
    <small class="muted">Desbloquea estilos de avatar acumulando XP y elígelos para mostrar en el encabezado.</small>
    <div class="grid g4" style="margin-top:12px;">
      ${avatars.map(av=>{
        const canUse=xp>=av.minXp;
        const selected=p.avatarId===av.id;
        return `<article class="card" style="background:var(--panel2);box-shadow:none;text-align:center;border-color:${selected?'var(--cyan)':'var(--line)'};">
          <svg viewBox="0 0 48 48" width="54" height="54" style="margin:0 auto 6px;display:block;">${av.svg}</svg>
          <strong>${esc(av.label)}</strong>
          <small class="muted" style="display:block;margin:4px 0 8px;">${canUse?'Disponible':'Requiere '+av.minXp+' XP'}</small>
          ${canUse?btn(selected?'✓ En uso':'Usar avatar','setavatar:'+av.id,selected?'primary':'secondary'):`<span class="tag lock">Bloqueado</span>`}
        </article>`;
      }).join('')}
    </div>
  </section>`;
}

function profiles(){
  const p=profile();
  const isTeacher=isTeacherSession();
  const uname=currentSession?.username||'';
  const fullDisplayName=getUserFullNameByProfileId(p.id)||p.name;
  const prodCount=(typeof getStudentProductions==='function')?getStudentProductions(p.id).length:(p.projects||[]).length;
  const initial=esc(fullDisplayName.trim().slice(0,1).toUpperCase()||'E');
  const avatarPreview=p.photo?`<img src="${esc(p.photo)}" alt="Foto de perfil">`:initial;
  const curCourse=getActiveCourse();
  const myMsgsCount=(db?.messages||[]).filter(m=>m.studentUsername===uname).length;
  const favCalcs=(p.favCalcs||[]).map(cid=>typeof CALCULATORS!=='undefined'?CALCULATORS.find(c=>c.id===cid):null).filter(Boolean);
  const favLibIds=new Set(p.favLibrary||[]);
  const favLibItems=typeof getCombinedLibraryItems==='function'?getCombinedLibraryItems().filter(x=>favLibIds.has(x.id)):[];
  const clkFmt=p.clockFormat==='12h'?'12h':'24h';

  return head('Mi espacio','Mi perfil','Información personal, buzón privado, producciones, recompensas, recursos favoritos y preferencias visuales (sin estadísticas académicas).',btn('← Volver a actividades','nav:class','secondary'))+
  `<div class="grid g2">
    <div class="card">
      <h2>Información personal</h2>
      <div class="profilePhotoBox">
        <div class="avatarLg">${avatarPreview}</div>
        <div style="flex:1;min-width:180px;">
          <strong style="display:block;margin-bottom:4px;">Foto o avatar de perfil</strong>
          <small class="muted" style="display:block;margin-bottom:10px;">Sube una imagen JPG, PNG o WebP o elige un avatar desbloqueado en Recompensas.</small>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <input type="file" id="avatarUpload" accept="image/jpeg,image/png,image/webp" class="hidden">
            <label for="avatarUpload" class="btn secondary" style="cursor:pointer;">${icon('upload',15)} ${p.photo?'Cambiar foto':'Subir foto'}</label>
            ${p.photo?btn('Quitar foto','removephoto','danger'):''}
          </div>
        </div>
      </div>
      <div class="field"><label for="rename">Nombre completo</label><input id="rename" maxlength="100" value="${esc(fullDisplayName)}" ${isTeacher?'':'disabled style="opacity:.75"'}></div>
      ${uname?`<div class="field"><label>Nombre de usuario</label><input value="@${esc(uname)}" disabled style="opacity:.75"></div>`:''}
      <div class="field"><label>Curso y paralelo</label><input value="${isTeacher?'Docente (Administrador)':'Estudiante · '+(COURSES[curCourse]?.label||'6° de Secundaria')+' “'+getActiveParallel()+'”'}" disabled style="opacity:.75"></div>
      ${isTeacher?`<div class="field"><label for="changepass">Nueva contraseña</label><input type="password" id="changepass" placeholder="Dejar vacío para no cambiar"></div>
      <div class="actions">${btn('Guardar mis cambios','updateaccount','primary')}</div>`
      :`<div class="note" style="margin-top:10px"><strong>Cuenta protegida:</strong> Solo el docente administrador puede modificar nombres y contraseñas.</div>`}
    </div>

    <div class="stack">
      <div class="card">
        <h2>Accesos de mi cuenta</h2>
        <div class="grid g2" style="margin-top:10px;">
          <button type="button" class="card" style="text-align:left;padding:12px;background:var(--panel2);box-shadow:none;cursor:pointer;" data-act="nav:inbox">
            <strong>Mi buzón (${myMsgsCount})</strong><br><small class="muted">Consultas privadas con tu docente</small>
          </button>
          <button type="button" class="card" style="text-align:left;padding:12px;background:var(--panel2);box-shadow:none;cursor:pointer;" data-act="nav:projects">
            <strong>Mis producciones (${prodCount})</strong><br><small class="muted">Entregas individuales, grupales y galería</small>
          </button>
          <button type="button" class="card" style="text-align:left;padding:12px;background:var(--panel2);box-shadow:none;cursor:pointer;" data-act="nav:rewards">
            <strong>Mis recompensas (${p.xp||0} XP)</strong><br><small class="muted">Insignias, logros y avatares</small>
          </button>
          <button type="button" class="card" style="text-align:left;padding:12px;background:var(--panel2);box-shadow:none;cursor:pointer;" data-act="logout">
            <strong>Cerrar sesión</strong><br><small class="muted">Salir de forma segura</small>
          </button>
        </div>
      </div>

      <div class="card">
        <h2>Preferencias visuales y reloj</h2>
        <div class="actions" style="margin-top:8px;">
          ${btn(db.theme==='light'?'Cambiar a modo oscuro':'Cambiar a modo claro','toggletheme','secondary')}
          ${btn('Reloj 12 h','setclockfmt:12h',clkFmt==='12h'?'primary':'secondary')}
          ${btn('Reloj 24 h','setclockfmt:24h',clkFmt==='24h'?'primary':'secondary')}
        </div>
      </div>
    </div>
  </div>

  <section class="card" style="margin-top:16px;">
    <h2>Recursos favoritos (${favCalcs.length+favLibItems.length})</h2>
    <div class="grid g2" style="margin-top:10px;">
      <div>
        <small class="muted" style="font-weight:700;display:block;margin-bottom:6px;">Calculadoras favoritas</small>
        ${favCalcs.length
          ? favCalcs.map(c=>`<div class="spread" style="padding:6px 0;border-bottom:1px solid var(--line);"><small>${esc(c.title)}</small>${btn('Abrir','calcsel:'+c.id,'secondary')}</div>`).join('')
          : '<small class="muted">Aún no marcaste calculadoras favoritas en Laboratorio.</small>'}
      </div>
      <div>
        <small class="muted" style="font-weight:700;display:block;margin-bottom:6px;">Materiales guardados como favoritos</small>
        ${favLibItems.length
          ? favLibItems.map(l=>{
              const actAction=l.mediaId?`mediapreview:${l.mediaId}`:(Number.isFinite(l.actIdx)?`module:${l.actIdx}`:'nav:class');
              return `<div class="spread" style="padding:6px 0;border-bottom:1px solid var(--line);"><small>${esc(l.title)}</small>${btn('Ver',actAction,'secondary')}</div>`;
            }).join('')
          : '<small class="muted">Aún no marcaste materiales favoritos.</small>'}
      </div>
    </div>
  </section>

  <div class="card" style="margin-top:16px;">
    <h2>Respaldo personal</h2>
    <p>Exporta tu registro de proyectos, reflexiones y configuración personal en formato JSON.</p>
    <div class="actions">${btn('Exportar mi portafolio JSON','exportprofile','secondary')}</div>
  </div>`;
}
// ==============================================================================
// 8. PANEL DOCENTE MODULAR (FASE 2: GESTIÓN, PROGRAMACIÓN, ASISTENCIA Y RESPALDO)
// ==============================================================================
function ensureStudentProfiles(){
  if(!db.users)db.users={...defaultUsers};
  Object.entries(db.users).forEach(([_,u])=>{
    const fullName=getUserFullName(u);
    u.name=fullName;
    let prof=db.profiles.find(p=>p.id===u.profileId);
    if(!prof){
      prof={id:u.profileId,name:fullName,explored:{},reflections:{},xp:0,badges:[],rewardedClaims:{},personalRecords:{},projects:[]};
      db.profiles.push(prof);
    }else{
      prof.name=fullName;
      if(!prof.rewardedClaims||typeof prof.rewardedClaims!=='object')prof.rewardedClaims={};
      if(!prof.personalRecords||typeof prof.personalRecords!=='object')prof.personalRecords={};
    }
  });
}

function teacherGuard(){
  return isTeacherSession();
}

function accessDeniedTeacher(){
  return head('Acceso restringido','Panel docente','Solo el docente administrador puede gestionar cursos, programación, asistencia y usuarios.')+
    '<div class="note warn">Debes iniciar sesión con una cuenta de docente administrador para acceder a estas funciones.</div>';
}

function getStudentsByGroup(c,p,onlyActive=false){
  return Object.entries(db.users||{})
    .filter(([_,u])=>u.role==='student'&&(!onlyActive||u.active!==false)&&(c==='all'||(u.course||'6to')===c)&&(p==='all'||(u.parallel||'A')===p))
    .sort((a,b)=>getUserSurnameSortKey(a[1]).localeCompare(getUserSurnameSortKey(b[1]),'es'));
}

function getAttendanceDay(groupKey,dateStr){
  db.attendance=db.attendance||{};
  db.attendance[groupKey]=db.attendance[groupKey]||{};
  if(!db.attendance[groupKey][dateStr]){
    db.attendance[groupKey][dateStr]={records:{},sessionNote:'',qrSession:null};
  }
  return db.attendance[groupKey][dateStr];
}

function countAttendanceSummary(students,dayObj){
  const counts={P:0,R:0,F:0,L:0,pending:0};
  const recs=dayObj?.records||{};
  students.forEach(([_,u])=>{
    const st=recs[u.profileId]?.status;
    if(st&&counts[st]!==undefined)counts[st]++;
    else counts.pending++;
  });
  return counts;
}

function teacherHome(){
  if(!teacherGuard())return accessDeniedTeacher();
  ensureStudentProfiles();
  const allUsers=Object.entries(db.users);
  const students=allUsers.filter(([_,u])=>u.role==='student');
  const curCourse=getActiveCourse(), curParallel=getActiveParallel();
  const cMeta=COURSES[curCourse]||COURSES['6to'];
  const groupKey=curCourse+'-'+curParallel;
  const statuses=A.map(a=>getActivityStatus(a.id,curCourse,curParallel));
  const uploadCount=statuses.filter(s=>s.canUpload).length;
  const totalProjects=Array.isArray(db.productions)?db.productions.length:db.profiles.reduce((n,x)=>n+(x.projects||[]).length,0);
  const todayStr=localISODate();
  const groupStudents=getStudentsByGroup(curCourse,curParallel);
  const todayAtt=db.attendance?.[groupKey]?.[todayStr];
  const attRegistered=todayAtt?Object.keys(todayAtt.records||{}).length:0;

  return head('Panel docente · Inicio','Centro de Gestión Pedagógica','Organiza cursos y estudiantes, habilita fechas para subir tareas, registra asistencia y acompaña proyectos. Las guías y simuladores permanecen libres.')+
  courseSelectorHTML(curCourse,curParallel)+
  `<div class="grid g4 stats">
    ${stat('users',students.length,'Estudiantes registrados')}
    ${stat('calendar',uploadCount+'/'+A.length,'Entregas activas en '+cMeta.short+' “'+curParallel+'”')}
    ${stat('clipboard',attRegistered+'/'+groupStudents.length,'Asistencia hoy ('+formatDateShort(todayStr)+')')}
    ${stat('folder',totalProjects,'Tareas / proyectos')}
  </div>
  <div class="grid g3">
    <article class="card">
      <div class="eyebrow">Subida de tareas</div>
      <h3>Programación de entregas</h3>
      <p>Habilita y define fechas de inicio y cierre para subir tareas por curso y paralelo.</p>
      <div class="actions">${btn('Programar fechas','nav:t_schedule','primary')}</div>
    </article>
    <article class="card">
      <div class="eyebrow">Control diario</div>
      <h3>Registro de asistencia</h3>
      <p>Registra P, R, F o L por curso, paralelo y fecha, consulta el historial y exporta CSV para Excel.</p>
      <div class="actions">${btn('Tomar asistencia','nav:t_attendance','primary')}</div>
    </article>
    <article class="card">
      <div class="eyebrow">Organización escolar</div>
      <h3>Estudiantes y cursos</h3>
      <p>Gestiona paralelos (4°, 5°, 6° A–D), cuentas estudiantiles y participación formativa.</p>
      <div class="actions">${btn('Gestionar cursos y alumnos','nav:t_students','secondary')}</div>
    </article>
  </div>`;
}

function teacherStudents(){
  if(!teacherGuard())return accessDeniedTeacher();
  ensureStudentProfiles();
  const allUsers=Object.entries(db.users);
  const studentEntries=allUsers.filter(([_,u])=>u.role==='student');

  if(!reviewStudentProfileId||!studentEntries.some(([_,u])=>u.profileId===reviewStudentProfileId)){
    reviewStudentProfileId=studentEntries[0]?.[1]?.profileId||'demo';
  }
  const currentStudent=db.profiles.find(p=>p.id===reviewStudentProfileId)||{id:'demo',name:'Estudiante',explored:{},reflections:{},projects:[]};
  const currentStudentUser=studentEntries.find(([_,u])=>u.profileId===currentStudent.id);
  const sCourse=currentStudentUser?.[1]?.course||'6to';
  const sParallel=currentStudentUser?.[1]?.parallel||'A';
  const sActs=getCourseActivities(sCourse,false);

  const q=studentSearch.trim().toLowerCase();
  const filteredUsers=allUsers.filter(([username,u])=>{
    const fullName=getUserFullName(u);
    const cOk=studentFilterCourse==='all'||(u.course||'6to')===studentFilterCourse;
    const pOk=studentFilterParallel==='all'||(u.parallel||'A')===studentFilterParallel;
    const qOk=!q||username.toLowerCase().includes(q)||fullName.toLowerCase().includes(q)||(u.paternalSurname||'').toLowerCase().includes(q)||(u.maternalSurname||'').toLowerCase().includes(q);
    return cOk&&pOk&&qOk;
  }).sort((a,b)=>{
    if(studentSortBySurname)return getUserSurnameSortKey(a[1]).localeCompare(getUserSurnameSortKey(b[1]),'es');
    return getUserFullName(a[1]).localeCompare(getUserFullName(b[1]),'es');
  });

  const userRows=filteredUsers.map(([username,u])=>{
    const isSelf=(username===currentSession?.username);
    const isActive=u.active!==false;
    const fullName=getUserFullName(u);
    const groupTxt=u.role==='teacher'?'Docente':`${COURSES[u.course||'6to']?.short||'6°'} “${u.parallel||'A'}”`;
    return `<tr style="${isActive?'':'opacity:.62'}">
      <td><strong>@${esc(username)}</strong> ${isSelf?'<span class="tag now">Tú</span>':''}</td>
      <td><strong>${esc(fullName)}</strong>${u.paternalSurname?`<br><small class="muted">${esc([u.paternalSurname,u.maternalSurname].filter(Boolean).join(' '))}, ${esc(u.firstName||'')}</small>`:''}</td>
      <td><span class="tag ${u.role==='teacher'?'now':'ok'}">${esc(groupTxt)}</span> ${isActive?'<span class="tag ok">Activa</span>':'<span class="tag lock">Inactiva</span>'}</td>
      <td><span class="tag ${u.passHash?'ok':'soon'}">${u.passHash?'Protegida (SHA-256)':'Heredada'}</span></td>
      <td>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${btn('Editar','edituser:'+username,'secondary')}
          ${isSelf?'':btn(isActive?'Desactivar':'Activar','toggleuseractive:'+username,'secondary')}
          ${isSelf?'':btn('Eliminar','deleteuser:'+username,'danger')}
        </div>
      </td>
    </tr>`;
  }).join('')||'<tr><td colspan="5" class="muted">No hay usuarios que coincidan con el filtro.</td></tr>';

  const sortedStudents=studentEntries.slice().sort((a,b)=>getUserSurnameSortKey(a[1]).localeCompare(getUserSurnameSortKey(b[1]),'es'));
  const studentOptions=sortedStudents.length?sortedStudents.map(([_,u])=>{
    const uCourse=COURSES[u.course||'6to']?.short||'6°';
    const uPar=u.parallel||'A';
    return `<option value="${esc(u.profileId)}" ${u.profileId===reviewStudentProfileId?'selected':''}>${esc(getUserFullName(u))} (${esc(uCourse)} “${esc(uPar)}”)</option>`;
  }).join(''):'<option value="">Sin estudiantes</option>';

  const participationRows=sActs.map((a,i)=>{
    const st=getActivityStatus(a.id,sCourse,sParallel);
    const ex=getExploredActivity(currentStudent,a.id,sCourse);
    const refTxt=(currentStudent.reflections?.[sCourse+':'+a.id]||currentStudent.reflections?.[sCourse+'-'+i]||currentStudent.reflections?.[i]||'').trim();
    return `<tr>
      <td><strong>${String(i+1).padStart(2,'0')}. ${esc(a.t)}</strong><br><small class="muted">${esc(CAPACITIES[a.capacity]?.short||'')}</small></td>
      <td><span class="tag ${st.cls}">${esc(st.label)}</span></td>
      <td>${ex.learn?'<span class="tag ok">✓</span>':'<span class="tag lock">—</span>'}</td>
      <td>${ex.sim?'<span class="tag ok">✓</span>':'<span class="tag lock">—</span>'}</td>
      <td>${ex.challenge?'<span class="tag ok">✓ ('+(ex.attempts||1)+')</span>':'<span class="tag lock">—</span>'}</td>
      <td><small class="muted">${refTxt?esc(refTxt.slice(0,90))+(refTxt.length>90?'…':''):'Sin reflexión'}</small></td>
    </tr>`;
  }).join('');

  let tabBody='';
  if(teacherStudentTab==='groups'){
    tabBody=`<div class="stack">
      ${Object.entries(COURSES).map(([cKey,cMeta])=>`<section class="card">
        <div class="spread">
          <div>
            <div class="eyebrow">${esc(cMeta.short)}</div>
            <h2>${esc(cMeta.label)}</h2>
            <small class="muted">${esc(cMeta.desc)}</small>
          </div>
          <span class="pill">${getStudentsByGroup(cKey,'all').length} estudiantes</span>
        </div>
        <div class="grid g4" style="margin-top:14px;">
          ${PARALLELS.map(pr=>{
            const grpCount=getStudentsByGroup(cKey,pr).length;
            const cActs=getCourseActivities(cKey,false);
            const openUploads=cActs.filter(a=>getActivityStatus(a.id,cKey,pr).canUpload).length;
            return `<div class="card" style="padding:14px;background:var(--panel2);box-shadow:none;">
              <div class="spread"><span class="tag now">Paralelo “${pr}”</span><small class="muted">${grpCount} est.</small></div>
              <p style="margin-top:6px;">${openUploads} de ${cActs.length} entregas habilitadas</p>
              <div class="actions" style="margin-top:10px;">
                ${btn('Ver lista',`opengroup:${cKey}:${pr}:accounts`,'secondary','style="padding:5px 9px;font-size:12px;"')}
                ${btn('Fechas tareas',`opengroup:${cKey}:${pr}:schedule`,'secondary','style="padding:5px 9px;font-size:12px;"')}
                ${btn('Asistencia',`opengroup:${cKey}:${pr}:attendance`,'secondary','style="padding:5px 9px;font-size:12px;"')}
              </div>
            </div>`;
          }).join('')}
        </div>
      </section>`).join('')}
    </div>`;
  }else if(teacherStudentTab==='accounts'){
    tabBody=`<section class="card">
      <h2 style="margin-bottom:8px;">Registrar nuevo estudiante o docente</h2>
      <div class="grid g3">
        <div class="field"><label for="newFirstName">Nombres *</label><input id="newFirstName" placeholder="Ej. Carlos Eduardo" autocomplete="off"></div>
        <div class="field"><label for="newPatSurname">Apellido paterno *</label><input id="newPatSurname" placeholder="Ej. Ramos" autocomplete="off"></div>
        <div class="field"><label for="newMatSurname">Apellido materno (opcional)</label><input id="newMatSurname" placeholder="Ej. Mamani" autocomplete="off"></div>
      </div>
      <div class="grid g3">
        <div class="field"><label for="newUsername">Usuario (@electromax.com automático)</label><input id="newUsername" placeholder="Opcional · Ej. carlos.ramos@electromax.com" autocomplete="off"></div>
        <div class="field"><label for="newpass">Contraseña inicial *</label><input id="newpass" type="password" placeholder="Clave de acceso segura" autocomplete="new-password"></div>
        <div class="field"><label for="newrole">Rol</label><select id="newrole"><option value="student">Estudiante</option><option value="teacher">Docente (Administrador)</option></select></div>
      </div>
      <div class="grid g3">
        <div class="field"><label for="newcourse">Año de escolaridad</label><select id="newcourse"><option value="4to">4° de Secundaria</option><option value="5to">5° de Secundaria</option><option value="6to" selected>6° de Secundaria</option></select></div>
        <div class="field"><label for="newparallel">Paralelo</label><select id="newparallel">${PARALLELS.map(pr=>`<option value="${pr}">Paralelo ${pr}</option>`).join('')}</select></div>
        <div class="field"><label for="newactive">Estado de la cuenta</label><select id="newactive"><option value="true" selected>Activa</option><option value="false">Inactiva</option></select></div>
      </div>
      <div class="actions" style="margin-top:10px;">${btn('Crear usuario','createuser','primary')}</div>
      <details style="margin-top:12px;">
        <summary style="cursor:pointer;font-weight:700;font-size:13px;color:var(--cyan);">Importar listado masivo de estudiantes (CSV / líneas)</summary>
        <div style="margin-top:10px;">
          <small class="muted" style="display:block;margin-bottom:6px;">Formato recomendado por línea: <code>Nombres, Apellido paterno, Apellido materno, Usuario, Curso(4to|5to|6to), Paralelo(A-D), Contraseña</code>. También admite el formato simplificado anterior <code>Nombre Completo, Curso, Paralelo, Contraseña</code>.</small>
          <textarea id="bulkUsersInput" rows="4" placeholder="Ana María, Flores, Quispe, aflores, 6to, A, ana2027&#10;Luis Fernando, Mamani, , lmamani, 5to, B, luis123"></textarea>
          <div class="actions" style="margin-top:8px;">${btn('Importar listado','importusers','secondary')}</div>
        </div>
      </details>
      <div class="note" style="margin-top:12px;">Las contraseñas nuevas o actualizadas se almacenan con hash SHA-256 con sal (nunca en texto plano). En entornos productivos deberá complementarse con autenticación en servidor.</div>
    </section>

    <section class="card">
      <div class="spread" style="flex-wrap:wrap;gap:8px;">
        <h2>Cuentas registradas (${filteredUsers.length} de ${allUsers.length})</h2>
        ${btn(studentSortBySurname?'Orden: Apellidos A–Z':'Orden: Nombres A–Z','togglesortusers','secondary')}
      </div>
      <div class="grid g3" style="margin:12px 0;">
        <div class="field"><label for="stFilterCourse">Filtrar por curso</label><select id="stFilterCourse"><option value="all">Todos los cursos</option>${Object.entries(COURSES).map(([k,c])=>`<option value="${k}" ${studentFilterCourse===k?'selected':''}>${esc(c.label)}</option>`).join('')}</select></div>
        <div class="field"><label for="stFilterParallel">Filtrar por paralelo</label><select id="stFilterParallel"><option value="all">Todos los paralelos</option>${PARALLELS.map(pr=>`<option value="${pr}" ${studentFilterParallel===pr?'selected':''}>Paralelo ${pr}</option>`).join('')}</select></div>
        <div class="field"><label for="stSearch">Buscar estudiante, apellido o usuario</label><input id="stSearch" type="search" placeholder="Nombres, apellidos o usuario..." value="${esc(studentSearch)}"></div>
      </div>
      <div tabindex="0" role="region" aria-label="Tabla de cuentas registradas" class="tablewrap">
        <table>
          <thead><tr><th scope="col">Usuario</th><th scope="col">Nombre completo</th><th scope="col">Rol / Grupo / Estado</th><th scope="col">Contraseña</th><th scope="col">Acciones</th></tr></thead>
          <tbody>${userRows}</tbody>
        </table>
      </div>
    </section>`;
  }else{
    tabBody=`<section class="card">
      <div class="spread">
        <div>
          <h2>Seguimiento de participación (sin notas)</h2>
          <small class="muted">Consulta los espacios explorados y reflexiones registradas por cada estudiante.</small>
        </div>
        <div class="field" style="min-width:min(260px,100%);margin:0;"><label for="pselect">Estudiante</label><select id="pselect">${studentOptions}</select></div>
      </div>
      <div tabindex="0" role="region" aria-label="Participación por actividad del estudiante" class="tablewrap" style="margin-top:14px;">
        <table>
          <thead><tr><th scope="col">Actividad</th><th scope="col">Subida de tarea</th><th scope="col">Aprende</th><th scope="col">Experimenta</th><th scope="col">Desafíate</th><th scope="col">Reflexión técnica</th></tr></thead>
          <tbody>${participationRows}</tbody>
        </table>
      </div>
      <div class="actions">${btn('Exportar participación CSV','csv','secondary')}</div>
    </section>`;
  }

  return head('Gestión docente','Gestión de estudiantes y cursos','Espacio exclusivo del docente para organizar cursos, paralelos y cuentas estudiantiles.')+
  `<div class="tabs">
    <button type="button" class="${teacherStudentTab==='groups'?'active':''}" data-act="studtab:groups">Cursos y paralelos</button>
    <button type="button" class="${teacherStudentTab==='accounts'?'active':''}" data-act="studtab:accounts">Estudiantes y cuentas (${allUsers.length})</button>
    <button type="button" class="${teacherStudentTab==='participation'?'active':''}" data-act="studtab:participation">Participación formativa</button>
  </div>`+tabBody;
}

function teacherSchedule(){
  if(!teacherGuard())return accessDeniedTeacher();
  const curCourse=getActiveCourse(), curParallel=getActiveParallel();
  const cMeta=COURSES[curCourse]||COURSES['6to'];
  const groupLabel=`${cMeta.label} · Paralelo “${curParallel}”`;

  return head('Gestión docente','Programación de fechas y entrega de tareas','Habilita y programa las fechas de inicio y cierre para que los estudiantes suban sus tareas por actividad. Las guías, contenidos y simuladores permanecen libres.')+
  courseSelectorHTML(curCourse,curParallel)+
  `<div class="card">
    <div class="spread">
      <div>
        <h2>Subida de tareas · ${esc(groupLabel)}</h2>
        <small class="muted">Fecha local actual: ${esc(formatDateShort(localISODate()))} · Solo regula entregas de tareas/proyectos</small>
      </div>
      <div class="actions" style="margin:0;">
        ${btn('Habilitar todas ('+A.length+')','enableallacts','secondary')}
        ${btn('Deshabilitar todas','disableallacts','danger')}
        ${btn('Limpiar fechas','clearalldates','secondary')}
      </div>
    </div>
  </div>
  <div class="grid g2">
    ${A.map((a,i)=>{
      const st=getActivityStatus(a.id,curCourse,curParallel);
      const s=st.schedule;
      const num=String(i+1).padStart(2,'0');
      return `<article class="card schedule-card">
        <div class="spread">
          <span class="tag" style="color:${esc(a.color||'#51d8ed')}">Actividad ${num}</span>
          <span class="tag ${st.cls}">${esc(st.label)}</span>
        </div>
        <h3 style="margin-top:6px;">${esc(a.t)}</h3>
        <div style="margin:6px 0;">${capacityBadge(a.capacity)}</div>
        <small class="muted">${esc(st.detail)}</small>
        <div class="grid g2" style="margin-top:12px;">
          <div class="field" style="margin:0;">
            <label for="sdate-${esc(a.id)}">Inicio de subida de tarea</label>
            <input type="date" id="sdate-${esc(a.id)}" value="${esc(s.startDate||'')}">
          </div>
          <div class="field" style="margin:0;">
            <label for="edate-${esc(a.id)}">Fin de subida de tarea</label>
            <input type="date" id="edate-${esc(a.id)}" value="${esc(s.endDate||'')}">
          </div>
        </div>
        <div class="actions">
          ${btn(s.enabled?'Deshabilitar entrega':'Habilitar entrega','toggleact:'+a.id,s.enabled?'danger':'primary')}
          ${btn('Guardar fechas','savedates:'+a.id,'secondary')}
          ${(s.startDate||s.endDate)?btn('Quitar fechas','cleardates:'+a.id,'secondary'):''}
        </div>
      </article>`;
    }).join('')}
  </div>`;
}

function teacherAttendance(){
  if(!teacherGuard())return accessDeniedTeacher();
  ensureStudentProfiles();
  if(!attDate)attDate=localISODate();
  const groupKey=`${attCourse}-${attParallel}`;
  const cMeta=COURSES[attCourse]||COURSES['6to'];
  const students=getStudentsByGroup(attCourse,attParallel);
  const dayObj=getAttendanceDay(groupKey,attDate);
  const sum=countAttendanceSummary(students,dayObj);

  const historyDates=Object.keys(db.attendance?.[groupKey]||{})
    .filter(d=>Object.keys(db.attendance[groupKey][d]?.records||{}).length>0)
    .sort((a,b)=>b.localeCompare(a));

  const studentRows=students.map(([username,u])=>{
    const fullName=getUserFullName(u);
    const rec=dayObj.records[u.profileId]||{status:'',note:''};
    return `<tr>
      <td><strong>${esc(fullName)}</strong><br><small class="muted">@${esc(username)}</small></td>
      <td>
        <div class="att-btn-group" role="group" aria-label="Asistencia de ${esc(fullName)}">
          ${Object.values(ATTENDANCE_STATES).map(st=>`<button type="button" class="att-btn ${st.cls} ${rec.status===st.code?'is-active':''}" aria-pressed="${rec.status===st.code}" data-act="att:${u.profileId}:${st.code}" title="${esc(st.label)}">${st.code}</button>`).join('')}
        </div>
      </td>
      <td>
        <input type="text" class="att-note-input" data-attnote="${esc(u.profileId)}" maxlength="160" value="${esc(rec.note||'')}" placeholder="Observación opcional..." aria-label="Observación para ${esc(fullName)}">
      </td>
    </tr>`;
  }).join('');

  const historyRows=historyDates.map(d=>{
    const dObj=db.attendance[groupKey][d];
    const s=countAttendanceSummary(students,dObj);
    return `<tr>
      <td><strong>${esc(formatDateShort(d))}</strong> ${d===attDate?'<span class="tag now">En edición</span>':''}</td>
      <td><span class="tag ok">P: ${s.P}</span></td>
      <td><span class="tag soon">R: ${s.R}</span></td>
      <td><span class="tag bad-tag">F: ${s.F}</span></td>
      <td><span class="tag">L: ${s.L}</span></td>
      <td>${btn('Cargar / Modificar','loadattdate:'+d,'secondary')}</td>
    </tr>`;
  }).join('');

  const tallyRows=students.map(([_,u])=>{
    const tot={P:0,R:0,F:0,L:0};
    historyDates.forEach(d=>{
      const st=db.attendance[groupKey][d]?.records?.[u.profileId]?.status;
      if(st&&tot[st]!==undefined)tot[st]++;
    });
    return `<tr><td><strong>${esc(getUserFullName(u))}</strong></td><td>${tot.P}</td><td>${tot.R}</td><td>${tot.F}</td><td>${tot.L}</td></tr>`;
  }).join('');

  return head('Gestión docente','Registro de asistencia','Control diario independiente por curso, paralelo, estudiante y fecha. No afecta calificaciones, recompensas ni habilitaciones.')+
  `<section class="card">
    <div class="grid g3">
      <div class="field" style="margin:0;">
        <label for="attCourseSel">Año de escolaridad</label>
        <select id="attCourseSel">${Object.entries(COURSES).map(([k,c])=>`<option value="${k}" ${attCourse===k?'selected':''}>${esc(c.label)}</option>`).join('')}</select>
      </div>
      <div class="field" style="margin:0;">
        <label for="attParallelSel">Paralelo</label>
        <select id="attParallelSel">${PARALLELS.map(pr=>`<option value="${pr}" ${attParallel===pr?'selected':''}>Paralelo ${pr}</option>`).join('')}</select>
      </div>
      <div class="field" style="margin:0;">
        <label for="attDateInput">Fecha de registro</label>
        <input type="date" id="attDateInput" value="${esc(attDate)}">
      </div>
    </div>
    <div class="grid g4 stats" style="margin-top:16px;">
      ${stat('check',sum.P,'Presentes (P)')}
      ${stat('clock',sum.R,'Retrasos (R)')}
      ${stat('lock',sum.F,'Faltas (F)')}
      ${stat('clipboard',sum.L,'Licencias (L)')}
    </div>
    <div class="actions">
      ${btn('Marcar a todos como presentes (P)','attallp','primary',students.length?'':'disabled')}
      ${btn('Exportar fecha actual (CSV Excel)','exportattday','secondary',students.length?'':'disabled')}
      ${btn('Exportar historial del grupo (CSV)','exportatthist','secondary',historyDates.length?'':'disabled')}
    </div>
  </section>

  <section class="card">
    <div class="spread">
      <div>
        <h2>Lista de estudiantes · ${esc(cMeta.short)} “${esc(attParallel)}”</h2>
        <small class="muted">Fecha: ${esc(formatDateShort(attDate))} · Sin registrar: ${sum.pending}</small>
      </div>
      <div class="att-legend">
        <span class="tag ok">P: Presente</span>
        <span class="tag soon">R: Retraso</span>
        <span class="tag bad-tag">F: Falta</span>
        <span class="tag">L: Licencia</span>
      </div>
    </div>
    ${students.length
      ? `<div tabindex="0" role="region" aria-label="Lista de asistencia" class="tablewrap" style="margin-top:12px;">
          <table>
            <thead><tr><th scope="col">Estudiante</th><th scope="col">Estado</th><th scope="col">Observaciones</th></tr></thead>
            <tbody>${studentRows}</tbody>
          </table>
        </div>`
      : `<div class="empty" style="margin-top:12px;">No hay estudiantes registrados en ${esc(cMeta.label)} Paralelo “${esc(attParallel)}”. ${btn('Registrar estudiantes','nav:t_students','secondary')}</div>`}
  </section>

  <div class="grid g2">
    <section class="card">
      <h2>Historial de fechas registradas</h2>
      ${historyDates.length
        ? `<div tabindex="0" role="region" aria-label="Historial de fechas de asistencia" class="tablewrap" style="margin-top:10px;">
            <table>
              <thead><tr><th scope="col">Fecha</th><th scope="col">P</th><th scope="col">R</th><th scope="col">F</th><th scope="col">L</th><th scope="col">Acción</th></tr></thead>
              <tbody>${historyRows}</tbody>
            </table>
          </div>`
        : '<div class="empty" style="margin-top:10px;">Aún no hay registros guardados para este paralelo.</div>'}
    </section>
    <section class="card">
      <h2>Resumen acumulado del paralelo</h2>
      ${students.length&&historyDates.length
        ? `<div tabindex="0" role="region" aria-label="Resumen de asistencia por estudiante" class="tablewrap" style="margin-top:10px;">
            <table>
              <thead><tr><th scope="col">Estudiante</th><th scope="col">P</th><th scope="col">R</th><th scope="col">F</th><th scope="col">L</th></tr></thead>
              <tbody>${tallyRows}</tbody>
            </table>
          </div>`
        : '<div class="empty" style="margin-top:10px;">Registra asistencia en al menos una fecha para ver el acumulado.</div>'}
    </section>
  </div>

  <div class="note">
    <strong>Arquitectura preparada para QR / código temporal:</strong> Cada registro guarda el campo <code>method</code> (actualmente <code>manual</code>), listo para incorporar asistencia mediante códigos temporales o QR cuando se habilite el servidor institucional compartido.
  </div>`;
}

function teacherProjects(){
  if(typeof renderTeacherProductionsView==='function')return renderTeacherProductionsView();
  if(!teacherGuard())return accessDeniedTeacher();
  return '<div class="empty">Módulo de producciones no cargado.</div>';
}

function teacherRewards(){
  if(!teacherGuard())return accessDeniedTeacher();
  ensureStudentProfiles();
  const students=getStudentsByGroup('all','all');
  return head('Gestión docente','Gestión de recompensas','Panel preparatorio de gamificación (Fase 4). Los puntos XP e insignias motivan la participación y jamás sustituyen ni condicionan el avance curricular.')+
  `<div class="card">
    <h2>Participación gamificada de estudiantes</h2>
    <div tabindex="0" role="region" aria-label="Experiencia de participación estudiantil" class="tablewrap" style="margin-top:12px;">
      <table>
        <thead><tr><th scope="col">Estudiante</th><th scope="col">Curso</th><th scope="col">XP (Participación)</th><th scope="col">Nivel</th><th scope="col">Actividades exploradas</th></tr></thead>
        <tbody>
          ${students.map(([_,u])=>{
            const sp=db.profiles.find(p=>p.id===u.profileId)||{xp:0,explored:{}};
            const xp=sp.xp||0;
            const cKey=u.course||'6to';
            const cActs=getCourseActivities(cKey,false);
            const expCount=Object.keys(sp.explored?.[cKey]||{}).length;
            return `<tr><td><strong>${esc(getUserFullName(u))}</strong></td><td>${esc(COURSES[cKey]?.short||'6°')} “${esc(u.parallel||'A')}”</td><td>${xp} XP</td><td>Nivel ${Math.floor(xp/100)+1}</td><td>${expCount} / ${cActs.length}</td></tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>
    <div class="note" style="margin-top:14px;">En la Fase 4 se habilitará la configuración de insignias personalizadas, avatares desbloqueables y retos colaborativos de ElectroMax Arcade.</div>
  </div>`;
}

function teacherQuick(){
  if(!teacherGuard())return accessDeniedTeacher();
  const curCourse=getActiveCourse(), curParallel=getActiveParallel();
  const cMeta=COURSES[curCourse]||COURSES['6to'];
  return head('Panel principal','Accesos rápidos','Atajos directos a las tareas docentes más frecuentes en '+cMeta.short+' “'+curParallel+'”.')+
  courseSelectorHTML(curCourse,curParallel)+
  `<div class="grid g3">
    <article class="card">
      <div class="eyebrow">Gestión diaria</div>
      <h3>Tomar asistencia de hoy</h3>
      <p>Registra P, R, F o L para ${esc(cMeta.short)} “${esc(curParallel)}” y exporta el parte en CSV.</p>
      <div class="actions">${btn('Ir a asistencia','nav:t_attendance','primary')}</div>
    </article>
    <article class="card">
      <div class="eyebrow">Entregas</div>
      <h3>Habilitar subida de tareas</h3>
      <p>Configura fechas de inicio y cierre de entregas por curso y paralelo.</p>
      <div class="actions">${btn('Programar entregas','nav:t_schedule','primary')}</div>
    </article>
    <article class="card">
      <div class="eyebrow">Proyectos</div>
      <h3>Revisar publicaciones</h3>
      <p>Agrega observaciones sin nota y autoriza proyectos para la galería.</p>
      <div class="actions">${btn('Gestionar publicaciones','nav:t_projects','secondary')}</div>
    </article>
    <article class="card">
      <div class="eyebrow">Administración</div>
      <h3>Crear usuario o docente</h3>
      <p>Asigna credenciales y grupos de estudio desde Usuarios y permisos.</p>
      <div class="actions">${btn('Ir a usuarios','nav:t_users','secondary')}</div>
    </article>
    <article class="card">
      <div class="eyebrow">Supervisión</div>
      <h3>Vista previa estudiantil</h3>
      <p>Comprueba cómo ve el estudiante sus 3 apartados sin perder tus permisos.</p>
      <div class="actions">${btn('Activar vista previa','role','secondary')}</div>
    </article>
    <article class="card">
      <div class="eyebrow">Respaldo</div>
      <h3>Copia de seguridad</h3>
      <p>Exporta o restaura la base local en formato JSON.</p>
      <div class="actions">${btn('Ir a copias de seguridad','nav:t_backup','secondary')}</div>
    </article>
  </div>`;
}

function teacherProjectsList(){
  if(!teacherGuard())return accessDeniedTeacher();
  ensureStudentProfiles();
  const rows=[];
  db.profiles.forEach(pr=>{
    (pr.projects||[]).forEach((pj,idx)=>rows.push({pj,idx,owner:pr.id,ownerName:pr.name}));
  });
  return head('Proyectos estudiantiles','Proyectos registrados','Listado completo de proyectos y tareas registradas por los estudiantes.')+
  `<div class="card">
    <div class="spread"><h2>Total registrados: ${rows.length}</h2>${btn('Gestionar publicaciones','nav:t_projects','secondary')}</div>
    ${rows.length
      ? `<div tabindex="0" role="region" aria-label="Listado de proyectos registrados" class="tablewrap" style="margin-top:12px;">
          <table>
            <thead><tr><th scope="col">Título</th><th scope="col">Autores</th><th scope="col">Curso</th><th scope="col">Estado</th><th scope="col">Acción</th></tr></thead>
            <tbody>
              ${rows.map(({pj,idx,owner})=>`<tr>
                <td><strong>${esc(pj.title)}</strong><br><small class="muted">Actividad ${Number(pj.activity)+1}</small></td>
                <td>${esc(pj.authors||'—')}</td>
                <td>${esc(COURSES[pj.course||'6to']?.short||'6°')} “${esc(pj.parallel||'A')}”</td>
                <td><span class="tag ${pj.pubStatus==='autorizado'?'ok':'now'}">${pj.pubStatus==='autorizado'?'Autorizado':'Privado'}</span></td>
                <td>${btn('Revisar',`reviewproj:${owner}:${idx}`,'secondary')}</td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>`
      : '<div class="empty" style="margin-top:12px;">Aún no existen proyectos registrados.</div>'}
  </div>`;
}

function teacherBadges(){
  if(!teacherGuard())return accessDeniedTeacher();
  const list=(typeof BADGES_CATALOG!=='undefined')?BADGES_CATALOG:[];
  const disabled=(typeof getDisabledBadgesSet==='function')?getDisabledBadgesSet():new Set();
  return `<section class="card" style="margin-top:16px;">
    <div class="spread" style="margin-bottom:10px;flex-wrap:wrap;gap:8px;">
      <div>
        <div class="eyebrow">Gamificación motivacional</div>
        <h2 style="margin:0;">Configuración de insignias y criterios</h2>
        <small class="muted">Activa o desactiva insignias desbloqueables sin condicionar actividades ni calificar.</small>
      </div>
      <span class="tag">${list.length-disabled.size}/${list.length} activas</span>
    </div>
    <div class="grid g2">
      ${list.map(b=>{
        const isOn=!disabled.has(b.id);
        return `<article class="card resource" style="background:var(--panel2);box-shadow:none;opacity:${isOn?1:.62};">
          <div class="iconbox">${icon(b.icon||'award')}</div>
          <div style="flex:1;">
            <div class="spread"><span class="tag ${isOn?'ok':'lock'}">${isOn?'Activa':'Deshabilitada'}</span>${btn(isOn?'Deshabilitar':'Habilitar','togglebadge:'+b.id,'secondary')}</div>
            <h3 style="margin-top:6px;">${esc(b.title)}</h3>
            <p>${esc(b.desc)}</p>
          </div>
        </article>`;
      }).join('')}
    </div>
  </section>`;
}

function teacherUsers(){
  if(!teacherGuard())return accessDeniedTeacher();
  ensureStudentProfiles();
  const allUsers=Object.entries(db.users);
  const q=studentSearch.trim().toLowerCase();
  const filteredUsers=allUsers.filter(([username,u])=>{
    const fullName=getUserFullName(u);
    const cOk=studentFilterCourse==='all'||(u.course||'6to')===studentFilterCourse;
    const pOk=studentFilterParallel==='all'||(u.parallel||'A')===studentFilterParallel;
    const qOk=!q||username.toLowerCase().includes(q)||fullName.toLowerCase().includes(q)||(u.paternalSurname||'').toLowerCase().includes(q)||(u.maternalSurname||'').toLowerCase().includes(q);
    return cOk&&pOk&&qOk;
  }).sort((a,b)=>{
    if(studentSortBySurname)return getUserSurnameSortKey(a[1]).localeCompare(getUserSurnameSortKey(b[1]),'es');
    return getUserFullName(a[1]).localeCompare(getUserFullName(b[1]),'es');
  });
  const userRows=filteredUsers.map(([username,u])=>{
    const isSelf=(username===currentSession?.username);
    const isActive=u.active!==false;
    const fullName=getUserFullName(u);
    const groupTxt=u.role==='teacher'?'Docente (Administrador)':`Estudiante · ${COURSES[u.course||'6to']?.short||'6°'} “${u.parallel||'A'}”`;
    return `<tr style="${isActive?'':'opacity:.62'}">
      <td><strong>@${esc(username)}</strong> ${isSelf?'<span class="tag now">Tú</span>':''}</td>
      <td><strong>${esc(fullName)}</strong>${u.paternalSurname?`<br><small class="muted">${esc([u.paternalSurname,u.maternalSurname].filter(Boolean).join(' '))}, ${esc(u.firstName||'')}</small>`:''}</td>
      <td><span class="tag ${u.role==='teacher'?'now':'ok'}">${esc(groupTxt)}</span> ${isActive?'<span class="tag ok">Activa</span>':'<span class="tag lock">Inactiva</span>'}</td>
      <td><span class="tag ${u.passHash?'ok':'soon'}">${u.passHash?'Protegida (SHA-256)':'Heredada'}</span></td>
      <td>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${btn('Editar','edituser:'+username,'secondary')}
          ${isSelf?'':btn(isActive?'Desactivar':'Activar','toggleuseractive:'+username,'secondary')}
          ${isSelf?'':btn('Eliminar','deleteuser:'+username,'danger')}
        </div>
      </td>
    </tr>`;
  }).join('')||'<tr><td colspan="5" class="muted">No hay usuarios que coincidan con el filtro.</td></tr>';

  return head('Administración','Usuarios y permisos','Administra cuentas de estudiantes y docentes, asigna cursos/paralelos y controla permisos de rol.')+
  `<section class="card">
    <h2 style="margin-bottom:8px;">Asignar nuevo usuario o docente</h2>
    <div class="grid g3">
      <div class="field"><label for="newFirstName">Nombres *</label><input id="newFirstName" placeholder="Ej. Carlos Eduardo" autocomplete="off"></div>
      <div class="field"><label for="newPatSurname">Apellido paterno *</label><input id="newPatSurname" placeholder="Ej. Ramos" autocomplete="off"></div>
      <div class="field"><label for="newMatSurname">Apellido materno (opcional)</label><input id="newMatSurname" placeholder="Ej. Mamani" autocomplete="off"></div>
    </div>
    <div class="grid g3">
      <div class="field"><label for="newUsername">Usuario (@electromax.com automático)</label><input id="newUsername" placeholder="Opcional · Ej. carlos.ramos@electromax.com" autocomplete="off"></div>
      <div class="field"><label for="newpass">Contraseña inicial *</label><input id="newpass" type="password" placeholder="Clave de acceso segura" autocomplete="new-password"></div>
      <div class="field"><label for="newrole">Rol</label><select id="newrole"><option value="student">Estudiante</option><option value="teacher">Docente (Administrador)</option></select></div>
    </div>
    <div class="grid g3">
      <div class="field"><label for="newcourse">Año de escolaridad</label><select id="newcourse"><option value="4to">4° de Secundaria</option><option value="5to">5° de Secundaria</option><option value="6to" selected>6° de Secundaria</option></select></div>
      <div class="field"><label for="newparallel">Paralelo</label><select id="newparallel">${PARALLELS.map(pr=>`<option value="${pr}">Paralelo ${pr}</option>`).join('')}</select></div>
      <div class="field"><label for="newactive">Estado de la cuenta</label><select id="newactive"><option value="true" selected>Activa</option><option value="false">Inactiva</option></select></div>
    </div>
    <div class="actions" style="margin-top:10px;">${btn('Crear usuario','createuser','primary')}</div>
    <div class="note" style="margin-top:12px;">Las contraseñas nuevas o actualizadas se cifran con SHA-256 con sal antes de guardarse localmente; en producción deberán reforzarse mediante autorización en servidor.</div>
  </section>

  <section class="card">
    <div class="spread" style="flex-wrap:wrap;gap:8px;">
      <h2>Cuentas registradas (${filteredUsers.length} de ${allUsers.length})</h2>
      ${btn(studentSortBySurname?'Orden: Apellidos A–Z':'Orden: Nombres A–Z','togglesortusers','secondary')}
    </div>
    <div class="grid g3" style="margin:12px 0;">
      <div class="field"><label for="stFilterCourse">Filtrar por curso</label><select id="stFilterCourse"><option value="all">Todos los cursos</option>${Object.entries(COURSES).map(([k,c])=>`<option value="${k}" ${studentFilterCourse===k?'selected':''}>${esc(c.label)}</option>`).join('')}</select></div>
      <div class="field"><label for="stFilterParallel">Filtrar por paralelo</label><select id="stFilterParallel"><option value="all">Todos los paralelos</option>${PARALLELS.map(pr=>`<option value="${pr}" ${studentFilterParallel===pr?'selected':''}>Paralelo ${pr}</option>`).join('')}</select></div>
      <div class="field"><label for="stSearch">Buscar usuario o apellidos</label><input id="stSearch" type="search" placeholder="Nombres, apellidos o usuario..." value="${esc(studentSearch)}"></div>
    </div>
    <div tabindex="0" role="region" aria-label="Tabla de usuarios y permisos" class="tablewrap">
      <table>
        <thead><tr><th scope="col">Usuario</th><th scope="col">Nombre completo</th><th scope="col">Rol / Permisos / Estado</th><th scope="col">Contraseña</th><th scope="col">Acciones</th></tr></thead>
        <tbody>${userRows}</tbody>
      </table>
    </div>
  </section>`;
}

function teacherBackup(){
  if(!teacherGuard())return accessDeniedTeacher();
  return head('Administración','Copias de seguridad','Exporta respaldos completos, migra datos heredados y descarga reportes de participación o asistencia.')+
  `<section class="card">
    <h2>Respaldo y migración de datos locales</h2>
    <p>Exporta toda la base local (usuarios, actividades personalizadas, programación de entregas, asistencia y proyectos) o un paquete completo que incluye también los archivos almacenados en IndexedDB.</p>
    <div class="actions">
      ${btn('Exportar respaldo completo con archivos (JSON + IndexedDB)','exportfullmedia','primary')}
      ${btn('Exportar solo base JSON','exportall','secondary')}
      ${btn('Exportar participación estudiantil (CSV)','csv','secondary')}
      <input type="file" id="restoreBackupInput" accept="application/json,.json" class="hidden">
      <label for="restoreBackupInput" class="btn secondary" style="cursor:pointer;">${icon('upload',15)} Importar respaldo JSON</label>
    </div>
    <div class="note warn" style="margin-top:12px;">Esquema actual: v${db.schemaVersion||4} en <code>localStorage</code> + biblioteca multimedia en <code>IndexedDB</code> (${typeof mediaUiState!=='undefined'?mediaUiState.records.length:0} archivos). La importación restaura ambos almacenamientos automáticamente.</div>
  </section>`;
}

function teacherSettings(){
  if(!teacherGuard())return accessDeniedTeacher();
  return head('Administración','Configuración general','Estado general de ElectroMax, seguridad de prototipo local y opciones administrativas.')+
  `<section class="card">
    <h2>Estado de la plataforma</h2>
    <div class="grid g3 stats" style="margin-top:12px;">
      ${stat('layers','v'+(db.schemaVersion||2),'Esquema de datos')}
      ${stat('users',Object.keys(db.users||{}).length,'Cuentas registradas')}
      ${stat('book','24','Actividades (4°, 5° y 6°)')}
    </div>
    <div class="note warn" style="margin-top:14px;">
      <strong>Nota de seguridad y arquitectura:</strong> El almacenamiento y la verificación de sesión son locales para entorno escolar de prototipo; las restricciones de roles deberán reforzarse en el backend cuando se conecte una base de datos compartida.
    </div>
    <div class="actions">
      ${btn('Ir a Usuarios y permisos','nav:t_users','secondary')}
      ${btn('Ir a Personalización','nav:t_branding','secondary')}
      ${btn('Ir a Copias de seguridad','nav:t_backup','secondary')}
    </div>
  </section>`;
}

// ==============================================================================
// 9. MODALES ACCESIBLES (<dialog>), EXPORTACIONES CSV Y ENRUTAMIENTO
// ==============================================================================
function openModal(title,bodyHtml){
  const dlg=$('appModal');
  if(!dlg)return;
  $('appModalTitle').textContent=title;
  $('appModalBody').innerHTML=bodyHtml;
  dlg.showModal();
}

function closeModal(){
  const dlg=$('appModal');
  if(dlg&&dlg.open)dlg.close();
}

function openEditUserModal(targetU){
  const uRec=db.users?.[targetU];
  if(!uRec){toast('Usuario no encontrado.');return;}
  const hasStructured=Boolean(uRec.firstName||uRec.paternalSurname||uRec.maternalSurname);
  const preFirst=hasStructured?(uRec.firstName||''):(uRec.name||'');
  const isSelf=(targetU===currentSession?.username);
  openModal('Editar usuario',`<form id="editUserModalForm" data-target="${esc(targetU)}">
    <div class="grid g3">
      <div class="field"><label for="muFirstName">Nombres *</label><input id="muFirstName" required maxlength="70" value="${esc(preFirst)}" autofocus></div>
      <div class="field"><label for="muPatSurname">Apellido paterno${hasStructured?' *':''}</label><input id="muPatSurname" maxlength="60" value="${esc(uRec.paternalSurname||'')}" ${hasStructured?'required':''} placeholder="Opcional en cuenta heredada"></div>
      <div class="field"><label for="muMatSurname">Apellido materno</label><input id="muMatSurname" maxlength="60" value="${esc(uRec.maternalSurname||'')}" placeholder="Opcional"></div>
    </div>
    <div class="grid g2">
      <div class="field"><label for="muUsername">Nombre de usuario *</label><input id="muUsername" required maxlength="50" value="${esc(targetU)}"></div>
      <div class="field"><label for="muPass">Nueva contraseña</label><input id="muPass" type="password" maxlength="70" value="" placeholder="Dejar vacío para mantener la actual" autocomplete="new-password"></div>
    </div>
    <div class="grid g2">
      <div class="field"><label for="muRole">Rol</label><select id="muRole"><option value="student" ${uRec.role==='student'?'selected':''}>Estudiante</option><option value="teacher" ${uRec.role==='teacher'?'selected':''}>Docente</option></select></div>
      <div class="field"><label for="muActive">Estado de la cuenta</label><select id="muActive" ${isSelf?'disabled':''}><option value="true" ${uRec.active!==false?'selected':''}>Activa</option><option value="false" ${uRec.active===false?'selected':''}>Inactiva</option></select></div>
    </div>
    <div class="grid g2">
      <div class="field"><label for="muCourse">Año de escolaridad</label><select id="muCourse">${Object.entries(COURSES).map(([k,c])=>`<option value="${k}" ${(uRec.course||'6to')===k?'selected':''}>${esc(c.label)}</option>`).join('')}</select></div>
      <div class="field"><label for="muParallel">Paralelo</label><select id="muParallel">${PARALLELS.map(pr=>`<option value="${pr}" ${(uRec.parallel||'A')===pr?'selected':''}>Paralelo ${pr}</option>`).join('')}</select></div>
    </div>
    <div class="note" style="margin-bottom:10px;">El identificador interno (<code>${esc(uRec.profileId||'')}</code>) se conserva intacto para no perder entregas, asistencias ni recompensas.</div>
    <div class="actions">
      <button type="submit" class="btn primary">Guardar cambios</button>
      <button type="button" class="btn secondary" data-act="closemodal">Cancelar</button>
    </div>
  </form>`);
}

function openDeleteUserModal(targetU){
  const uRec=db.users?.[targetU];
  if(!uRec)return;
  openModal('Confirmar eliminación',`<p>¿Deseas eliminar la cuenta <strong>${esc(getUserFullName(uRec))}</strong> (@${esc(targetU)}) y sus registros locales?</p>
    <div class="actions" style="margin-top:16px;">
      <button type="button" class="btn secondary" data-act="closemodal" autofocus>Cancelar</button>
      <button type="button" class="btn danger" data-act="confirmdeleteuser:${esc(targetU)}">Eliminar cuenta</button>
    </div>`);
}

function openReviewProjectModal(ownerProfId,projIdx){
  const sp=db.profiles.find(x=>x.id===ownerProfId);
  const project=sp?.projects?.[projIdx];
  if(!project)return;
  const isPub=project.pubStatus==='autorizado';
  openModal('Revisión formativa de proyecto',`<form id="reviewProjectModalForm" data-owner="${esc(ownerProfId)}" data-idx="${projIdx}">
    <p><strong>Proyecto:</strong> ${esc(project.title)}<br><small class="muted">La revisión docente ofrece orientación técnica sin asignar calificaciones.</small></p>
    <div class="field" style="margin-top:12px;">
      <label for="mpFeedback">Observaciones docentes (sin calificación)</label>
      <textarea id="mpFeedback" maxlength="1000" autofocus placeholder="Escribe sugerencias técnicas o comentarios de mejora...">${esc(project.feedback||'')}</textarea>
    </div>
    <div class="field">
      <label for="mpPub">Visibilidad en galería</label>
      <select id="mpPub">
        <option value="privado" ${!isPub?'selected':''}>Privado / En desarrollo</option>
        <option value="autorizado" ${isPub?'selected':''}>Autorizado para socialización</option>
      </select>
    </div>
    <div class="actions">
      <button type="submit" class="btn primary">Guardar revisión</button>
      <button type="button" class="btn secondary" data-act="closemodal">Cancelar</button>
    </div>
  </form>`);
}

function download(name,content,mime='text/plain;charset=utf-8'){
  const u=URL.createObjectURL(new Blob([content],{type:mime}));
  const a=document.createElement('a');
  a.href=u;a.download=name;a.click();
  setTimeout(()=>URL.revokeObjectURL(u),1000);
}

const csvCell=v=>'"'+String(v??'').replace(/^[=+\-@]/,"'$&").replace(/"/g,'""')+'"';

function exportParticipationCSV(){
  const rows=[['Usuario','Estudiante','Curso','Paralelo','Actividad','Aprende','Experimenta','Desafíate','Proyectos']];
  getStudentsByGroup('all','all').forEach(([username,u])=>{
    const sp=db.profiles.find(p=>p.id===u.profileId)||{explored:{},projects:[]};
    const cKey=u.course||'6to';
    const cActs=getCourseActivities(cKey,false);
    cActs.forEach((a,i)=>{
      const ex=getExploredActivity(sp,a.id,cKey);
      rows.push([
        username,getUserFullName(u),COURSES[cKey]?.label||cKey,u.parallel||'A',a.t,
        ex.learn?'Sí':'No',ex.sim?'Sí':'No',ex.challenge?'Sí':'No',
        (typeof getStudentProductions==='function'?getStudentProductions(u.profileId).filter(x=>x.activityId===a.id).length:(sp.projects||[]).filter(x=>x.activityId===a.id||Number(x.activity)===i).length)
      ]);
    });
  });
  download('electromax-participacion-estudiantil.csv','\uFEFF'+rows.map(r=>r.map(csvCell).join(';')).join('\r\n'),'text/csv;charset=utf-8');
  toast('Registro de participación exportado en CSV.');
}

function exportAttendanceCSV(onlyCurrentDate=true){
  const groupKey=`${attCourse}-${attParallel}`;
  const cLabel=COURSES[attCourse]?.label||attCourse;
  const students=getStudentsByGroup(attCourse,attParallel);
  const dates=onlyCurrentDate?[attDate]:Object.keys(db.attendance?.[groupKey]||{}).sort();
  const rows=[['Fecha','Curso','Paralelo','Usuario','Estudiante','Código','Estado','Observaciones','Método']];
  dates.forEach(d=>{
    const dayObj=db.attendance?.[groupKey]?.[d]||{records:{}};
    students.forEach(([username,u])=>{
      const rec=dayObj.records?.[u.profileId]||{status:'',note:'',method:'manual'};
      const stMeta=ATTENDANCE_STATES[rec.status];
      rows.push([
        d,cLabel,attParallel,username,getUserFullName(u),
        rec.status||'—',stMeta?stMeta.label:'Sin registrar',
        rec.note||'',rec.method||'manual'
      ]);
    });
  });
  const suffix=onlyCurrentDate?attDate:'historial';
  download(`electromax-asistencia-${attCourse}-${attParallel}-${suffix}.csv`,'\uFEFF'+rows.map(r=>r.map(csvCell).join(';')).join('\r\n'),'text/csv;charset=utf-8');
  toast('Asistencia exportada en formato CSV para Excel.');
}

function render(){
  if(!checkAuth())return;
  if(typeof mediaUiState!=='undefined'&&!mediaUiState.loaded&&!mediaUiState.loading&&typeof refreshMediaList==='function'){
    mediaUiState.loading=true;
    refreshMediaList(true).finally(()=>{mediaUiState.loading=false;});
  }
  syncCourse();
  shell();
  const views={
    home:classroom,
    class:classroom,
    module,
    lab,
    calculadoras:()=>{if(typeof labSubTab!=='undefined')labSubTab='calcs';return lab();},
    glossary:glossaryView,
    models3d:()=>{if(typeof labSubTab!=='undefined')labSubTab='sims';return lab();},
    library,
    inbox:()=>typeof inboxView==='function'?inboxView():classroom(),
    projects,
    tools:()=>{if(typeof labSubTab!=='undefined')labSubTab='calcs';return lab();},
    arcade,
    rewards,
    profile:profiles,
    t_gestion:teacherGestion,
    t_config:teacherConfig,
    newproject:()=>head('Mi producción','Enviar producción','Documenta tu experiencia individual o grupal, materiales, esquemas y evidencias.',btn('← Volver a actividades','nav:class','secondary'))+'<div class="card">'+projectForm(moduleId,editingProdId)+'</div>',
    editproject:()=>head('Mi producción','Modificar producción','Actualiza tu producción enviada dentro del plazo abierto.',btn('← Mis producciones','nav:projects','secondary'))+'<div class="card">'+projectForm(moduleId,editingProdId)+'</div>'
  };
  $('app').innerHTML=(views[view]||classroom)()+footer();
  updateSim();
}

async function handle(act){
  const parts=act.split(':');
  const k=parts[0], v=parts[1], w=parts[2];
  let p=profile();
  switch(k){
    case 'closemodal':closeModal();break;
    case 'ard':{
      if(v==='run')ardToggleRun();
      else if(v==='left'){ardState.rotY-=10;ardRenderAll();}
      else if(v==='right'){ardState.rotY+=10;ardRenderAll();}
      else if(v==='in'){ardState.zoom=Math.min(1.35,+(ardState.zoom+0.1).toFixed(2));ardRenderAll();}
      else if(v==='out'){ardState.zoom=Math.max(0.75,+(ardState.zoom-0.1).toFixed(2));ardRenderAll();}
      else if(v==='reset'){ardState.rotY=-8;ardState.rotX=8;ardState.zoom=1;ardState.tipPart=null;ardRenderAll();}
      else if(v==='flow'){ardState.flow=!ardState.flow;ardRenderAll();}
      else if(v==='schematic'){ardState.schematic=!ardState.schematic;ardRenderAll();}
      else if(v==='copy'){
        try{await navigator.clipboard.writeText(ardCodeText());toast('Código Arduino copiado.');}
        catch{toast('No se pudo copiar automáticamente.');}
      }
      break;
    }
    case 'ardtab':{
      ardState.infoTab=v;
      const b=$('ardInfoBody');
      if(b)b.innerHTML=ARD_INFO_TABS[v]||ARD_INFO_TABS.resumen;
      document.querySelectorAll('.ard-tabs button').forEach(btnEl=>btnEl.classList.toggle('is-active',btnEl.dataset.act==='ardtab:'+v));
      break;
    }
    case 'nav':navigate(v);break;
    case 'module':openModule(Number(v));break;
    case 'toggletheme':{
      db.theme=db.theme==='light'?'dark':'light';
      save();shell();
      break;
    }
    case 'toggleprojector':{
      projectorMode=!projectorMode;
      shell();
      toast(projectorMode?'Modo Proyector activado (menús ocultos).':'Modo Proyector desactivado.');
      break;
    }
    case 'zoomimg':{
      const rest=act.slice(8);
      const sep=rest.lastIndexOf(':');
      const imgUrl=sep>6?rest.slice(0,sep):rest;
      const imgTitle=sep>6?rest.slice(sep+1):'Vista ampliada';
      openModal(imgTitle||'Vista en pantalla completa',`<div class="lightbox-wrap"><img src="${esc(imgUrl)}" alt="${esc(imgTitle)}" style="max-width:100%;max-height:76vh;object-fit:contain;border-radius:10px;display:block;margin:0 auto;"></div><div class="actions" style="margin-top:12px;justify-content:flex-end;">${btn('Cerrar','closemodal','primary')}</div>`);
      break;
    }
    case 'calccat':{
      if(typeof calcState!=='undefined'){calcState.cat=v||'all';render();}
      break;
    }
    case 'calcsel':{
      if(typeof calcState!=='undefined'){
        calcState.activeId=v;
        if(view!=='lab'&&view!=='calculadoras'){
          if(typeof labSubTab!=='undefined')labSubTab='calcs';
          navigate('calculadoras');
        }else{
          render();
        }
      }
      break;
    }
    case 'calcfav':{
      if(typeof toggleCalcFav==='function')toggleCalcFav(v);
      break;
    }
    case 'calcfavfilter':{
      if(typeof calcState!=='undefined'){calcState.favOnly=!calcState.favOnly;render();}
      break;
    }
    case 'calcclear':{
      if(typeof clearCalculator==='function')clearCalculator(v);
      break;
    }
    case 'calccopy':{
      if(typeof copyCalculatorResult==='function')await copyCalculatorResult(v);
      break;
    }
    case 'labopen':{
      selectedSim=v||'ohm';
      if(typeof labSubTab!=='undefined')labSubTab='sims';
      navigate('lab');
      break;
    }
    case 'labsub':{
      if(typeof labSubTab!=='undefined'){labSubTab=v||'sims';render();}
      break;
    }
    case 'labtheme':{
      if(typeof labSubTab!=='undefined')labSubTab='sims';
      if(typeof labThemeFilter!=='undefined'){labThemeFilter=v||'all';render();}
      break;
    }
    case 'gestiontab':{
      if(isTeacherSession()&&typeof editorState!=='undefined'){editorState.gestionTab=v||'resumen';render();}
      break;
    }
    case 'configtab':{
      if(isTeacherSession()&&typeof editorState!=='undefined'){editorState.configTab=v||'branding';render();}
      break;
    }
    case 'toggleactedit':{
      if(!isTeacherSession())break;
      if(typeof editorState!=='undefined'){
        editorState.activityEditMode=!editorState.activityEditMode;
        editorState.editingBlockId=null;
        editorState.pickerOpenSec=null;
        editorState.coverDraftId='';
        if(editorState.activityEditMode&&A[moduleId]){
          const curAct=A[moduleId];
          editorState.actId=curAct.id;
          editorState.section=tab;
          editorState.actSnapshot=JSON.stringify(curAct);
          if(!curAct.blocksSeeded){
            ensureActivityBlocks(curAct);
            const seededAprende=[
              {id:makeUniqueId('blk'),type:'richtext',title:'Ejemplo contextualizado',html:`<p>${esc(curAct.example||curAct.sub||'')}</p>`,text:'',mediaId:'',url:'',refId:'',align:'left',size:'full',layout:'stack',published:true,allowDownload:true,hidden:false},
              {id:makeUniqueId('blk'),type:'richtext',title:'Ideas clave',html:`<ul>${(curAct.theory||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`,text:'',mediaId:'',url:'',refId:'',align:'left',size:'full',layout:'stack',published:true,allowDownload:true,hidden:false},
              {id:makeUniqueId('blk'),type:'richtext',title:'Observa y formula preguntas',html:`<ol>${(curAct.practice||[]).map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`,text:'',mediaId:'',url:'',refId:'',align:'left',size:'full',layout:'stack',published:true,allowDownload:true,hidden:false}
            ];
            curAct.blocks.aprende=[...seededAprende,...(curAct.blocks.aprende||[])];
            if(!(curAct.blocks.experimenta||[]).some(b=>b.type==='simulator')){
              const sMeta=SIM_CATALOG[curAct.simType]||{name:'Simulador asignado'};
              curAct.blocks.experimenta=[{id:makeUniqueId('blk'),type:'simulator',title:sMeta.name,text:sMeta.desc||'',html:'',mediaId:'',url:'',refId:curAct.simType||'ohm',align:'left',size:'full',layout:'stack',published:true,allowDownload:true,hidden:false},...(curAct.blocks.experimenta||[])];
            }
            const seededDesafiate=[
              {id:makeUniqueId('blk'),type:'quiz_random',title:'Preguntas aleatorias y reto técnico',text:curAct.product||'',html:'',mediaId:'',url:'',refId:'',align:'left',size:'full',layout:'stack',published:true,allowDownload:true,hidden:false},
              {id:makeUniqueId('blk'),type:'game',title:'Minijuegos y retos técnicos',text:'',html:'',mediaId:'',url:'',refId:'faults',align:'left',size:'full',layout:'stack',published:true,allowDownload:true,hidden:false},
              {id:makeUniqueId('blk'),type:'project_access',subtype:'full_submission',title:'Mi producción · Envío de tareas y proyectos',text:(curAct.task||[]).join(' · '),html:'',mediaId:'',url:'',refId:'',align:'left',size:'full',layout:'stack',published:true,allowDownload:true,hidden:false},
              {id:makeUniqueId('blk'),type:'reflection_prompt',title:'Formulación de preguntas y reflexión técnica',text:curAct.reflect||'',html:'',mediaId:'',url:'',refId:'',align:'left',size:'full',layout:'stack',published:true,allowDownload:true,hidden:false}
            ];
            curAct.blocks.desafiate=[...seededDesafiate,...(curAct.blocks.desafiate||[])];
            curAct.blocksSeeded=true;
            save();
          }
        }else{
          editorState.actSnapshot=null;
        }
      }
      render();
      break;
    }
    case 'canceledit':{
      if(!isTeacherSession())break;
      if(typeof editorState!=='undefined'&&editorState.actSnapshot){
        try{
          const snap=JSON.parse(editorState.actSnapshot);
          const c=getActiveCourse(), all=db.activitiesByCourse[c]||[];
          const idx=all.findIndex(x=>x.id===snap.id);
          if(idx>=0)all[idx]=snap;
          save();syncCourse();
          toast('Cambios cancelados y restaurados.');
        }catch{}
        editorState.actSnapshot=null;
      }
      if(typeof editorState!=='undefined'){editorState.activityEditMode=false;editorState.editingBlockId=null;editorState.pickerOpenSec=null;editorState.coverDraftId='';}
      render();
      break;
    }
    case 'editactivity':{
      if(!isTeacherSession())break;
      moduleId=Math.max(0,Number(v)||0);
      tab='aprende';
      quiz=null;
      if(typeof editorState!=='undefined'){
        editorState.activityEditMode=false;
        editorState.pickerOpenSec=null;
        editorState.actId=A[moduleId]?.id||'';
        editorState.section='aprende';
      }
      navigate('module');
      handle('toggleactedit');
      break;
    }
    case 'toggleorganize':{
      if(!isTeacherSession())break;
      if(typeof editorState!=='undefined'){
        editorState.organizeActivities=!editorState.organizeActivities;
      }
      render();
      break;
    }
    case 'm3dselect':{
      if(typeof model3dState!=='undefined'){model3dState.id=v||'breaker';render();}
      break;
    }
    case 'm3drot':{
      if(typeof model3dState!=='undefined'){
        model3dState.yaw+=Number(v||0);
        model3dState.pitch=Math.max(-1.2,Math.min(1.2,model3dState.pitch+Number(w||0)));
        if(typeof drawModel3DCanvas==='function')drawModel3DCanvas();
      }
      break;
    }
    case 'm3dreset':{
      if(typeof model3dState!=='undefined'){
        model3dState.yaw=-0.55;model3dState.pitch=0.38;model3dState.zoom=1.05;
        if(typeof drawModel3DCanvas==='function')drawModel3DCanvas();
      }
      break;
    }
    case 'previewact':{
      if(!isTeacherSession())break;
      moduleId=Number(v);
      tab='aprende';
      quiz=null;
      navigate('module');
      break;
    }
    case 'previewactid':{
      if(!isTeacherSession())break;
      const idx=A.findIndex(a=>a.id===v);
      moduleId=idx>=0?idx:0;
      tab='aprende';
      quiz=null;
      navigate('module');
      break;
    }
    case 'tab':{
      if(typeof electroTimer!=='undefined')electroTimer.stop();
      if(typeof gameState!=='undefined')gameState.desafiateActiveId='';
      tab=v;
      quiz=null;
      if(typeof editorState!=='undefined')editorState.section=v;
      const curActId=A[moduleId]?.id||moduleId;
      if(v==='aprende')markExplored('learn',curActId);
      if(v==='experimenta')markExplored('sim',curActId);
      render();
      break;
    }
    case 'lab':selectedSim=v;render();break;
    case 'tooltab':toolsCalcTab=v;render();break;
    case 'projtab':projectTab=v;render();break;
    case 'studtab':if(isTeacherSession()){teacherStudentTab=v;render();}break;
    case 'opengroup':{
      if(!isTeacherSession())break;
      const cKey=v, pKey=w, dest=parts[3]||'accounts';
      if(COURSES[cKey]&&PARALLELS.includes(pKey)){
        activeAdminCourse=cKey;
        activeAdminParallel=pKey;
        syncCourse();
        if(dest==='accounts'){
          studentFilterCourse=cKey;
          studentFilterParallel=pKey;
          teacherStudentTab='accounts';
          if(typeof editorState!=='undefined')editorState.gestionTab='students';
          navigate('t_gestion');
        }else if(dest==='schedule'){
          if(typeof editorState!=='undefined')editorState.gestionTab='schedule';
          navigate('t_gestion');
        }else if(dest==='attendance'){
          attCourse=cKey;
          attParallel=pKey;
          if(typeof editorState!=='undefined')editorState.gestionTab='attendance';
          navigate('t_gestion');
        }
      }
      break;
    }
    case 'role':{
      if(isTeacherSession()){
        studentPreview=!studentPreview;
        if(typeof editorState!=='undefined'){
          editorState.activityEditMode=false;
          editorState.organizeActivities=false;
        }
        closeUserMenu();
        toast(studentPreview?'Activaste la Vista Previa de Estudiante.':'Regresaste al rol Docente.');
        navigate('class');
      }else{
        toast('Acceso restringido al docente administrador.');
      }
      break;
    }
    case 'setcourse':{
      if(!isTeacherSession())break;
      if(COURSES[v]){
        activeAdminCourse=v;
        if(typeof editorState!=='undefined')editorState.actId='';
        syncCourse();
        quiz=null;
        moduleId=0;
        render();
        toast('Mostrando '+COURSES[v].label+' · Paralelo “'+getActiveParallel()+'”');
      }
      break;
    }
    case 'setparallel':{
      if(!isTeacherSession())break;
      if(PARALLELS.includes(v)){
        activeAdminParallel=v;
        render();
        toast('Mostrando '+COURSES[getActiveCourse()].label+' · Paralelo “'+v+'”');
      }
      break;
    }
    case 'toggleact':{
      if(!isTeacherSession())break;
      const c=getActiveCourse(), pKey=getActiveParallel(), gKey=c+'-'+pKey;
      const actObj=resolveActivityByRef(v,c);
      if(!actObj)break;
      const sched=getActivitySchedule(actObj.id,c,pKey);
      sched.enabled=!sched.enabled;
      db.schedulesByCourse[gKey][actObj.id]=sched;
      syncSubmissionRequestsWithSchedule(actObj.id,c,pKey,sched);
      if(sched.enabled&&db.disabledChallenges)delete db.disabledChallenges[actObj.id];
      save();
      toast(`Entrega de "${actObj.t}" ${sched.enabled?'habilitada':'deshabilitada'} en ${COURSES[c].short} “${pKey}”.`);
      render();
      break;
    }
    case 'savedates':{
      if(!isTeacherSession())break;
      const c=getActiveCourse(), pKey=getActiveParallel(), gKey=c+'-'+pKey;
      const actObj=resolveActivityByRef(v,c);
      if(!actObj)break;
      const sd=$('sdate-'+actObj.id)?.value||$('sdate-'+v)?.value||'';
      const ed=$('edate-'+actObj.id)?.value||$('edate-'+v)?.value||'';
      if(sd&&ed&&sd>ed){
        toast('La fecha de inicio no puede ser posterior a la fecha de finalización.');
        break;
      }
      const sched=getActivitySchedule(actObj.id,c,pKey);
      sched.startDate=sd;
      sched.endDate=ed;
      db.schedulesByCourse[gKey][actObj.id]=sched;
      syncSubmissionRequestsWithSchedule(actObj.id,c,pKey,sched);
      save();
      toast(`Fechas guardadas para "${actObj.t}".`);
      render();
      break;
    }
    case 'cleardates':{
      if(!isTeacherSession())break;
      const c=getActiveCourse(), pKey=getActiveParallel(), gKey=c+'-'+pKey;
      const actObj=resolveActivityByRef(v,c);
      if(!actObj)break;
      const sched=getActivitySchedule(actObj.id,c,pKey);
      sched.startDate='';
      sched.endDate='';
      db.schedulesByCourse[gKey][actObj.id]=sched;
      syncSubmissionRequestsWithSchedule(actObj.id,c,pKey,sched);
      save();
      toast(`Fechas eliminadas de "${actObj.t}".`);
      render();
      break;
    }
    case 'enableallacts':{
      if(!isTeacherSession())break;
      const c=getActiveCourse(), pKey=getActiveParallel(), gKey=c+'-'+pKey;
      getCourseActivities(c,false).forEach(a=>{const s=getActivitySchedule(a.id,c,pKey);s.enabled=true;db.schedulesByCourse[gKey][a.id]=s;syncSubmissionRequestsWithSchedule(a.id,c,pKey,s);if(db.disabledChallenges)delete db.disabledChallenges[a.id];});
      save();
      toast('Todas las actividades habilitadas en '+COURSES[c].short+' “'+pKey+'”.');
      render();
      break;
    }
    case 'disableallacts':{
      if(!isTeacherSession())break;
      const c=getActiveCourse(), pKey=getActiveParallel(), gKey=c+'-'+pKey;
      getCourseActivities(c,false).forEach(a=>{const s=getActivitySchedule(a.id,c,pKey);s.enabled=false;db.schedulesByCourse[gKey][a.id]=s;syncSubmissionRequestsWithSchedule(a.id,c,pKey,s);});
      save();
      toast('Actividades deshabilitadas en '+COURSES[c].short+' “'+pKey+'”.');
      render();
      break;
    }
    case 'clearalldates':{
      if(!isTeacherSession())break;
      const c=getActiveCourse(), pKey=getActiveParallel(), gKey=c+'-'+pKey;
      getCourseActivities(c,false).forEach(a=>{const s=getActivitySchedule(a.id,c,pKey);s.startDate='';s.endDate='';db.schedulesByCourse[gKey][a.id]=s;syncSubmissionRequestsWithSchedule(a.id,c,pKey,s);});
      save();
      toast('Fechas de programación limpiadas para '+COURSES[c].short+' “'+pKey+'”.');
      render();
      break;
    }
    case 'att':{
      if(!isTeacherSession())break;
      const profId=v, statusCode=w;
      if(!ATTENDANCE_STATES[statusCode])break;
      const gKey=`${attCourse}-${attParallel}`;
      const dayObj=getAttendanceDay(gKey,attDate);
      const prev=dayObj.records[profId]||{};
      dayObj.records[profId]={
        status:statusCode,
        note:prev.note||'',
        method:'manual',
        updatedAt:new Date().toISOString()
      };
      save();
      render();
      break;
    }
    case 'attallp':{
      if(!isTeacherSession())break;
      const gKey=`${attCourse}-${attParallel}`;
      const dayObj=getAttendanceDay(gKey,attDate);
      const nowIso=new Date().toISOString();
      getStudentsByGroup(attCourse,attParallel).forEach(([_,u])=>{
        const prev=dayObj.records[u.profileId]||{};
        dayObj.records[u.profileId]={status:'P',note:prev.note||'',method:'manual',updatedAt:nowIso};
      });
      save();
      toast('Todos los estudiantes marcados como Presentes (P).');
      render();
      break;
    }
    case 'loadattdate':{
      if(!isTeacherSession())break;
      attDate=v;
      render();
      toast('Registro cargado para el '+formatDateShort(v)+'.');
      break;
    }
    case 'exportattday':if(isTeacherSession())exportAttendanceCSV(true);break;
    case 'exportatthist':if(isTeacherSession())exportAttendanceCSV(false);break;
    case 'savebranding':{
      if(!isTeacherSession())break;
      const bCur=getBrand();
      db.branding={
        ...bCur,
        escuelaLogoDark:brandDraft.escuelaLogoDark?brandDraft.escuelaLogoDark.dataUrl:bCur.escuelaLogoDark,
        escuelaLogoLight:brandDraft.escuelaLogoLight?brandDraft.escuelaLogoLight.dataUrl:bCur.escuelaLogoLight,
        appLogoDark:brandDraft.appLogoDark?brandDraft.appLogoDark.dataUrl:bCur.appLogoDark,
        appLogoLight:brandDraft.appLogoLight?brandDraft.appLogoLight.dataUrl:bCur.appLogoLight,
        escuelaLogo:brandDraft.escuelaLogoDark?brandDraft.escuelaLogoDark.dataUrl:(brandDraft.escuelaLogoLight?brandDraft.escuelaLogoLight.dataUrl:bCur.escuelaLogo),
        appLogo:brandDraft.appLogoDark?brandDraft.appLogoDark.dataUrl:(brandDraft.appLogoLight?brandDraft.appLogoLight.dataUrl:bCur.appLogo),
        logoSize:Number($('brandLogoSize')?.value||bCur.logoSize||46),
        logoUnmasked:Boolean($('brandUnmasked')?.checked),
        logoTrimAlpha:Boolean($('brandTrimAlpha')?.checked),
        bannerTitle:($('brandBannerTitle')?.value||'').trim()||defaultBranding.bannerTitle,
        bannerScript:($('brandBannerScript')?.value||'').trim()||defaultBranding.bannerScript,
        appNameMain:($('brandAppMain')?.value||'').trim()||defaultBranding.appNameMain,
        appNameAccent:($('brandAppAccent')?.value||'').trim(),
        appSubtitle:($('brandAppSub')?.value||'').trim()||defaultBranding.appSubtitle,
        footerLine1:($('brandFooter1')?.value||'').trim()||defaultBranding.footerLine1,
        footerLine2:($('brandFooter2')?.value||'').trim()||defaultBranding.footerLine2
      };
      if(brandDraft.escuelaLogoDark)brandDraft.meta.escuelaDark=brandDraft.escuelaLogoDark;
      if(brandDraft.escuelaLogoLight)brandDraft.meta.escuelaLight=brandDraft.escuelaLogoLight;
      if(brandDraft.appLogoDark)brandDraft.meta.appDark=brandDraft.appLogoDark;
      if(brandDraft.appLogoLight)brandDraft.meta.appLight=brandDraft.appLogoLight;
      brandDraft.escuelaLogoDark=brandDraft.escuelaLogoLight=brandDraft.appLogoDark=brandDraft.appLogoLight=null;
      save();
      applyBranding();
      render();
      toast('Identidad visual y logotipos actualizados.');
      break;
    }
    case 'branddiscard':{
      if(!isTeacherSession())break;
      if(v&&Object.prototype.hasOwnProperty.call(brandDraft,v))brandDraft[v]=null;
      render();
      break;
    }
    case 'resetbrandingask':{
      if(!isTeacherSession())break;
      openModal('Restaurar identidad visual',`<p>¿Restaurar los logotipos, tamaños y títulos originales de ElectroMax?</p>
        <div class="actions" style="margin-top:14px;">${btn('Cancelar','closemodal','secondary')}${btn('Restaurar originales','resetbranding','danger')}</div>`);
      break;
    }
    case 'resetbranding':{
      if(!isTeacherSession())break;
      db.branding={...defaultBranding};
      brandDraft={escuelaLogoLight:null,escuelaLogoDark:null,appLogoLight:null,appLogoDark:null,meta:{}};
      save();
      closeModal();
      applyBranding();
      render();
      toast('Logos y títulos originales restaurados.');
      break;
    }
    case 'actnew':{
      if(!isTeacherSession())break;
      const c=getActiveCourse();
      const list=db.activitiesByCourse[c]||[];
      const newId=makeUniqueId(c);
      const newAct={
        id:newId,
        artIdx:list.length%8,
        t:'Nueva actividad técnica',
        sub:'Describe el contenido curricular',
        date:'Por programar',
        color:'#51d8ed',
        capacity:'critico',
        simType:'ohm',
        example:'Ejemplo práctico contextualizado.',
        challenge:'Fortalece las capacidades técnicas en Electricidad Industrial.',
        reflect:'¿Qué conclusiones obtuviste de esta experiencia?',
        product:'Ficha técnica o montaje didáctico.',
        published:false,
        archived:false,
        theory:['Concepto principal 1','Concepto principal 2'],
        practice:['¿Cómo aplicarías este principio en el taller?'],
        task:['Explora la guía, simula el circuito y documenta tus hallazgos.'],
        tools:['Tinkercad'],
        quiz:[['Pregunta técnica inicial de ejemplo.',['Opción A','Opción B'],0,'Retroalimentación formativa sin calificación.']],
        blocks:null
      };
      ensureActivityBlocks(newAct);
      list.push(newAct);
      db.activitiesByCourse[c]=list;
      editorState.actId=newId;
      editorState.activityEditMode=true;
      editorState.editingBlockId=null;
      editorState.section='aprende';
      editorState.actSnapshot=JSON.stringify(newAct);
      save();
      syncCourse();
      const newIdx=A.findIndex(x=>x.id===newId);
      moduleId=newIdx>=0?newIdx:0;
      tab='aprende';
      quiz=null;
      navigate('module');
      toast('Actividad creada en modo Borrador. Edítala directamente y publícala cuando esté lista.');
      break;
    }
    case 'actmove':{
      if(!isTeacherSession())break;
      const c=getActiveCourse();
      const all=db.activitiesByCourse[c]||[];
      const activeIds=all.filter(a=>!a.archived).map(a=>a.id);
      const idx=activeIds.indexOf(v), dir=Number(w);
      const targetIdx=idx+dir;
      if(idx<0||targetIdx<0||targetIdx>=activeIds.length)break;
      const i1=all.findIndex(a=>a.id===activeIds[idx]);
      const i2=all.findIndex(a=>a.id===activeIds[targetIdx]);
      [all[i1],all[i2]]=[all[i2],all[i1]];
      save();render();
      toast('Orden de actividades actualizado (IDs y registros preservados).');
      break;
    }
    case 'actdup':{
      if(!isTeacherSession())break;
      const c=getActiveCourse();
      const all=db.activitiesByCourse[c]||[];
      const srcIdx=all.findIndex(a=>a.id===v);
      if(srcIdx<0)break;
      const copy=JSON.parse(JSON.stringify(all[srcIdx]));
      copy.id=makeUniqueId(c);
      copy.t=`${copy.t} (copia)`;
      copy.published=false;
      if(copy.blocks){
        ['aprende','experimenta','desafiate'].forEach(sec=>{
          (copy.blocks[sec]||[]).forEach(b=>{b.id=makeUniqueId('blk');});
        });
      }
      all.splice(srcIdx+1,0,copy);
      editorState.actId=copy.id;
      save();render();
      toast('Actividad duplicada como borrador.');
      break;
    }
    case 'actpub':{
      if(!isTeacherSession())break;
      const actObj=resolveActivityByRef(v,getActiveCourse());
      if(!actObj)break;
      actObj.published=(actObj.published===false);
      save();render();
      toast(actObj.published?'Actividad publicada para estudiantes.':'Actividad pasada a Borrador (oculta a estudiantes).');
      break;
    }
    case 'actarchask':{
      if(!isTeacherSession())break;
      const actObj=resolveActivityByRef(v,getActiveCourse());
      if(!actObj)break;
      openModal('Confirmar archivo de actividad',`<p>¿Archivar <strong>${esc(actObj.t)}</strong>? Podrás restaurarla en cualquier momento desde "Contenidos archivados".</p>
        <div class="actions" style="margin-top:14px;">${btn('Cancelar','closemodal','secondary')}${btn('Archivar actividad','actarch:'+esc(actObj.id),'danger')}</div>`);
      break;
    }
    case 'actarch':{
      if(!isTeacherSession())break;
      const c=getActiveCourse();
      if(getCourseActivities(c,false).length<=1){toast('Debe permanecer al menos 1 actividad activa en el curso.');closeModal();break;}
      const actObj=resolveActivityByRef(v,c);
      if(actObj){actObj.archived=true;editorState.actId='';editorState.activityEditMode=false;save();}
      if(view==='module'){view='class';moduleId=0;}
      closeModal();render();
      toast('Actividad archivada (puedes restaurarla cuando necesites).');
      break;
    }
    case 'actrestore':{
      if(!isTeacherSession())break;
      const actObj=resolveActivityByRef(v,getActiveCourse());
      if(actObj){actObj.archived=false;editorState.actId=actObj.id;save();}
      render();toast('Actividad restaurada.');
      break;
    }
    case 'actpurgeask':{
      if(!isTeacherSession())break;
      const actObj=resolveActivityByRef(v,getActiveCourse());
      if(!actObj)break;
      openModal('Eliminar definitivamente',`<p>¿Eliminar permanentemente <strong>${esc(actObj.t)}</strong>? Esta acción no se puede deshacer.</p>
        <div class="actions" style="margin-top:14px;">${btn('Cancelar','closemodal','secondary')}${btn('Eliminar definitivamente','actpurge:'+esc(actObj.id),'danger')}</div>`);
      break;
    }
    case 'actpurge':{
      if(!isTeacherSession())break;
      const c=getActiveCourse();
      db.activitiesByCourse[c]=(db.activitiesByCourse[c]||[]).filter(a=>a.id!==v);
      save();closeModal();render();
      toast('Actividad eliminada permanentemente.');
      break;
    }
    case 'edselect':{
      if(!isTeacherSession())break;
      editorState.actId=v;editorState.editingBlockId=null;render();
      break;
    }
    case 'edsaveact':
    case 'edpublishsave':
    case 'edsavedraft':{
      if(!isTeacherSession())break;
      const sel=getSelectedEditorActivity();
      if(!sel)break;
      sel.t=($('ea_title')?.value||'').trim()||sel.t;
      sel.sub=($('ea_sub')?.value||'').trim()||sel.sub;
      sel.capacity=CAPACITIES[$('ea_cap')?.value]?$('ea_cap').value:sel.capacity;
      sel.simType=SIM_CATALOG[$('ea_sim')?.value]?$('ea_sim').value:sel.simType;
      sel.date=($('ea_date')?.value||'').trim();
      const chosenCover=$('ea_coverMedia')?.value;
      if(typeof editorState!=='undefined'&&editorState.coverDraftId){
        sel.coverMediaId=editorState.coverDraftId;
        editorState.coverDraftId='';
      }else if(chosenCover!==undefined){
        sel.coverMediaId=chosenCover;
      }
      if(k==='edsavedraft')sel.published=false;
      else if(k==='edpublishsave')sel.published=true;
      else sel.published=($('ea_pub')?.value||'published')==='published';
      sel.color=$('ea_color')?.value||sel.color;
      sel.challenge=($('ea_challenge')?.value||'').trim()||sel.challenge;
      sel.product=($('ea_product')?.value||'').trim()||sel.product;
      const exVal=$('ea_example')?.value;
      if(exVal!==undefined&&exVal.trim())sel.example=exVal.trim();
      const refVal=$('ea_reflect')?.value;
      if(refVal!==undefined&&refVal.trim())sel.reflect=refVal.trim();
      if(typeof editorState!=='undefined')editorState.actSnapshot=JSON.stringify(sel);
      save();syncCourse();render();
      toast(k==='edsavedraft'?'Actividad guardada como borrador.':(k==='edpublishsave'?'Cambios publicados para estudiantes.':'Cambios de la actividad guardados.'));
      break;
    }
    case 'edsec':{
      if(!isTeacherSession())break;
      editorState.section=v||'aprende';editorState.editingBlockId=null;render();
      break;
    }
    case 'toggleblkpicker':{
      if(!isTeacherSession())break;
      if(typeof editorState!=='undefined'){
        editorState.pickerOpenSec=(editorState.pickerOpenSec===v)?null:(v||'aprende');
      }
      render();
      break;
    }
    case 'blkadd':{
      if(!isTeacherSession())break;
      const sel=getSelectedEditorActivity();
      if(!sel)break;
      ensureActivityBlocks(sel);
      const sec=v||'aprende', rawType=w||'richtext';
      const isGameSub=['crossword','wordsearch','puzzle'].includes(rawType);
      const bType=isGameSub?'game':rawType;
      const def=BLOCK_TYPE_DEFS.find(d=>d.type===rawType)||BLOCK_TYPE_DEFS.find(d=>d.type===bType)||{label:rawType};
      const nb={
        id:makeUniqueId('blk'),
        type:bType,
        title:def.label,
        text:'',
        html:bType==='table'?'<table><thead><tr><th>Parámetro</th><th>Valor</th></tr></thead><tbody><tr><td>Ejemplo</td><td>220 V</td></tr></tbody></table>':'<p>Contenido educativo...</p>',
        url:'',
        mediaId:'',
        refId:bType==='calculator'?'ohm_any':(bType==='model3d'?'breaker':(bType==='simulator'?'ohm':(isGameSub?rawType:''))),
        align:'left',
        size:'full',
        layout:'stack',
        published:true,
        allowDownload:true,
        allowFullscreen:true,
        hidden:false
      };
      sel.blocks[sec].push(nb);
      editorState.editingBlockId=nb.id;
      editorState.pickerOpenSec=null;
      save();render();
      break;
    }
    case 'blkedit':{
      if(!isTeacherSession())break;
      editorState.editingBlockId=editorState.editingBlockId===v?null:v;
      render();
      break;
    }
    case 'edblkclose':{
      if(!isTeacherSession())break;
      editorState.editingBlockId=null;render();
      break;
    }
    case 'blkmove':{
      if(!isTeacherSession())break;
      const sel=getSelectedEditorActivity();
      const arr=sel?.blocks?.[v];
      if(!arr)break;
      const idx=arr.findIndex(b=>b.id===w), dir=Number(parts[3]);
      const tIdx=idx+dir;
      if(idx<0||tIdx<0||tIdx>=arr.length)break;
      [arr[idx],arr[tIdx]]=[arr[tIdx],arr[idx]];
      save();render();
      break;
    }
    case 'blkdup':{
      if(!isTeacherSession())break;
      const sel=getSelectedEditorActivity();
      const arr=sel?.blocks?.[v];
      const idx=arr?arr.findIndex(b=>b.id===w):-1;
      if(idx<0)break;
      const cp=JSON.parse(JSON.stringify(arr[idx]));
      cp.id=makeUniqueId('blk');
      cp.title=`${cp.title||'Bloque'} (copia)`;
      arr.splice(idx+1,0,cp);
      save();render();
      break;
    }
    case 'blkpub':{
      if(!isTeacherSession())break;
      const sel=getSelectedEditorActivity();
      const blk=sel?.blocks?.[v]?.find(b=>b.id===w);
      if(!blk)break;
      blk.published=(blk.published===false);
      save();render();
      toast(blk.published?'Recurso publicado para estudiantes.':'Recurso guardado como borrador.');
      break;
    }
    case 'blkpreview':{
      const sel=getSelectedEditorActivity()||A[moduleId];
      const blk=sel?.blocks?.[v]?.find(b=>b.id===w);
      if(!blk)break;
      const prevHtml=renderSingleBlockHTML({...blk,hidden:false,published:true},sel,Math.max(0,A.findIndex(x=>x.id===sel.id)));
      openModal(`Vista previa · ${blk.title||blk.type}`,`${prevHtml}<div class="actions" style="margin-top:12px;">${btn('Cerrar','closemodal','secondary')}</div>`);
      break;
    }
    case 'blkcopyask':{
      if(!isTeacherSession())break;
      const sel=getSelectedEditorActivity();
      const blk=sel?.blocks?.[v]?.find(b=>b.id===w);
      if(!blk)break;
      const targetOpts=[];
      Object.entries(COURSES).forEach(([cKey,cMeta])=>{
        getCourseActivities(cKey,false).forEach((actItem,idx)=>{
          targetOpts.push(`<option value="${esc(cKey)}|${esc(actItem.id)}">${esc(cMeta.short)} · Act. ${String(idx+1).padStart(2,'0')} · ${esc(actItem.t)}</option>`);
        });
      });
      openModal('Copiar recurso a otra actividad',`<p>Se copiará <strong>${esc(blk.title||blk.type)}</strong> reutilizando el archivo vinculado (si existe) sin duplicarlo en IndexedDB.</p>
        <div class="field"><label for="blkCopyActSel">Actividad destino</label><select id="blkCopyActSel">${targetOpts.join('')}</select></div>
        <div class="field"><label for="blkCopySecSel">Apartado destino</label><select id="blkCopySecSel">
          <option value="aprende" ${v==='aprende'?'selected':''}>Aprende</option>
          <option value="experimenta" ${v==='experimenta'?'selected':''}>Experimenta</option>
          <option value="desafiate" ${v==='desafiate'?'selected':''}>Desafíate</option>
        </select></div>
        <div class="actions" style="margin-top:12px;">${btn('Cancelar','closemodal','secondary')}${btn('Copiar recurso',`blkcopyto:${v}:${w}`,'primary')}</div>`);
      break;
    }
    case 'blkcopyto':{
      if(!isTeacherSession())break;
      const sel=getSelectedEditorActivity();
      const blk=sel?.blocks?.[v]?.find(b=>b.id===w);
      const rawTarget=$('blkCopyActSel')?.value||'';
      const secTarget=$('blkCopySecSel')?.value||'aprende';
      if(!blk||!rawTarget)break;
      const [cKey,tActId]=rawTarget.split('|');
      const targetAct=(db.activitiesByCourse[cKey]||[]).find(x=>x.id===tActId);
      if(!targetAct)break;
      ensureActivityBlocks(targetAct);
      const cp=JSON.parse(JSON.stringify(blk));
      cp.id=makeUniqueId('blk');
      targetAct.blocks[secTarget]=targetAct.blocks[secTarget]||[];
      targetAct.blocks[secTarget].push(cp);
      save();closeModal();render();
      toast(`Recurso copiado a "${targetAct.t}" (${secTarget.toUpperCase()}) sin duplicar archivos.`);
      break;
    }
    case 'blktoggle':{
      if(!isTeacherSession())break;
      const sel=getSelectedEditorActivity();
      const blk=sel?.blocks?.[v]?.find(b=>b.id===w);
      if(!blk)break;
      blk.hidden=!blk.hidden;
      save();render();
      break;
    }
    case 'blkdelask':{
      if(!isTeacherSession())break;
      openModal('Eliminar bloque',`<p>Este bloque pasará a la <strong>Papelera recuperable</strong> de la actividad por si necesitas restaurarlo luego.</p>
        <div class="actions" style="margin-top:14px;">${btn('Cancelar','closemodal','secondary')}${btn('Mover a papelera',`blkdel:${v}:${w}`,'danger')}</div>`);
      break;
    }
    case 'blkdel':{
      if(!isTeacherSession())break;
      const sel=getSelectedEditorActivity();
      if(sel?.blocks?.[v]){
        const blk=sel.blocks[v].find(b=>b.id===w);
        if(blk){
          sel.archivedBlocks=Array.isArray(sel.archivedBlocks)?sel.archivedBlocks:[];
          sel.archivedBlocks.push({section:v,block:blk,deletedAt:new Date().toISOString()});
        }
        sel.blocks[v]=sel.blocks[v].filter(b=>b.id!==w);
      }
      save();closeModal();render();
      toast('Bloque movido a la papelera recuperable.');
      break;
    }
    case 'blkrestore':{
      if(!isTeacherSession())break;
      const sel=getSelectedEditorActivity();
      const idx=Number(v);
      const item=sel?.archivedBlocks?.[idx];
      if(!item)break;
      ensureActivityBlocks(sel);
      const secName=item.section||'aprende';
      sel.blocks[secName]=sel.blocks[secName]||[];
      sel.blocks[secName].push(item.block);
      sel.archivedBlocks.splice(idx,1);
      save();render();
      toast('Recurso recuperado correctamente.');
      break;
    }
    case 'blkpurge':{
      if(!isTeacherSession())break;
      const sel=getSelectedEditorActivity();
      const idx=Number(v);
      if(!sel?.archivedBlocks?.[idx])break;
      sel.archivedBlocks.splice(idx,1);
      save();render();
      toast('Recurso eliminado definitivamente de la papelera.');
      break;
    }
    case 'mediapreview':{
      const rec=await ElectroMediaDB.get(v);
      if(!rec){toast('Archivo no encontrado.');break;}
      const u=ElectroMediaDB.getCachedUrl(rec);
      const canDl=isTeacherSession()||rec.allowDownload!==false;
      let body='';
      const linkedPf=Array.isArray(db?.productionFiles)?db.productionFiles.find(f=>f&&f.mediaId===rec.id):null;
      const linkedProd=(linkedPf&&typeof getProductionById==='function')?getProductionById(linkedPf.productionId):null;

      if(linkedProd&&isTeacherSession()){
        const pFiles=typeof getProductionFiles==='function'?getProductionFiles(linkedProd.id):[];
        for(const pf of pFiles){
          if(pf?.mediaId&&pf.mediaId!==rec.id){
            await ElectroMediaDB.get(pf.mediaId);
          }
        }
        if(typeof refreshMediaList==='function')await refreshMediaList(false);
      }

      const senderName=(typeof resolveMediaSenderName==='function'?resolveMediaSenderName(rec):(rec.uploadedByName||rec.uploadedBy||''))||'';
      const metaHeader=`<div class="subpanel" style="padding:10px 12px;margin-bottom:10px;">
        <div class="spread" style="flex-wrap:wrap;gap:6px;">
          <div><strong>${esc(rec.title||rec.name)}</strong>${senderName?`<br><small style="color:var(--cyan);font-weight:700;">Enviado por: ${esc(senderName)}</small>`:''}${rec.desc?`<br><small class="muted">${esc(rec.desc)}</small>`:''}</div>
          <span class="tag">${esc((rec.ext||rec.kind||'').toUpperCase())} · ${formatFileSize(rec.size)}</span>
        </div>
      </div>`;
      if(rec.kind==='image'&&u){
        body=`<img src="${esc(u)}" alt="${esc(rec.name)}" style="max-width:100%;max-height:66vh;object-fit:contain;display:block;margin:0 auto;">`;
      }else if(rec.kind==='pdf'&&u){
        body=`<iframe src="${esc(u)}" title="${esc(rec.name)}" style="width:100%;height:68vh;border:0;background:#fff;border-radius:8px;"></iframe>`;
      }else if(rec.kind==='video'&&u){
        body=`<video controls style="width:100%;max-height:68vh;" src="${esc(u)}"></video>`;
      }else if(rec.kind==='audio'&&u){
        body=`<audio controls style="width:100%;" src="${esc(u)}"></audio>`;
      }else if(rec.ext==='csv'){
        const rawTxt=typeof readMediaRecordText==='function'?await readMediaRecordText(rec):'';
        const rows=typeof parseCsvPreviewRows==='function'?parseCsvPreviewRows(rawTxt):[];
        if(rows.length){
          const headRow=rows[0];
          const bodyRows=rows.slice(1);
          body=`<div style="max-height:60vh;overflow:auto;"><table class="csv-preview-table"><thead><tr>${headRow.map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${bodyRows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
        }else{
          body=`<div class="note">Archivo CSV vacío o sin filas legibles.</div>`;
        }
      }else if(['txt','md','json','ino'].includes(rec.ext)){
        const rawTxt=typeof readMediaRecordText==='function'?await readMediaRecordText(rec):'';
        body=`<pre style="max-height:60vh;overflow:auto;padding:12px;border-radius:10px;border:1px solid var(--line);background:var(--panel2);white-space:pre-wrap;font-size:13px;">${esc(rawTxt||'(Sin contenido legible)')}</pre>`;
      }else{
        body=`<div class="note">El formato <strong>${esc((rec.ext||rec.kind||'').toUpperCase())}</strong> no se renderiza de forma nativa en el navegador.${canDl?' Usa el botón Descargar para abrirlo en Word, Excel, PowerPoint o su lector correspondiente.':' Consulta este recurso siguiendo las indicaciones del docente.'}</div>`;
      }

      let prodDocSection='';
      if(linkedProd&&isTeacherSession()){
        const members=typeof getProductionMembers==='function'?getProductionMembers(linkedProd.id):[];
        const stMeta=(typeof PRODUCTION_STATUS_META!=='undefined'&&PRODUCTION_STATUS_META[normalizeProductionStatus(linkedProd.status)])||{label:linkedProd.status||'Entregado',cls:'now'};
        const ownerName=members.find(m=>m.studentProfileId===linkedProd.ownerProfileId)?.fullName||getUserFullNameByProfileId(linkedProd.ownerProfileId)||senderName||'Estudiante';
        const actList=getCourseActivities(linkedProd.course||'6to',true);
        const foundIdx=linkedProd.activityId?actList.findIndex(x=>x.id===linkedProd.activityId):-1;
        const displayIdx=foundIdx>=0?foundIdx:Math.max(0,Number(linkedProd.activity)||0);
        const actTitle=actList[displayIdx]?.t||`Actividad ${displayIdx+1}`;
        const evidencesHtml=typeof renderEvidencesPreviewHTML==='function'?renderEvidencesPreviewHTML(linkedProd):'';
        prodDocSection=`<div class="card" style="margin-top:14px;padding:14px;background:var(--panel2);box-shadow:none;">
          <div class="spread" style="flex-wrap:wrap;gap:6px;margin-bottom:8px;">
            <span class="tag">${esc(COURSES[linkedProd.course||'6to']?.short||'6°')} “${esc(linkedProd.parallel||'A')}” · Act. ${String(displayIdx+1).padStart(2,'0')}</span>
            <span class="tag ${stMeta.cls}">${esc(stMeta.label)}</span>
            ${linkedProd.grade!==undefined&&linkedProd.grade!==null&&linkedProd.grade!==''?`<span class="tag ${Number(linkedProd.grade)>=51?'ok':'lock'}">Nota: ${esc(String(linkedProd.grade))}/100</span>`:''}
            <span class="tag">${linkedProd.modality==='grupal'?`Grupal (${members.length})`:'Individual'}</span>
          </div>
          <h3 style="margin:4px 0;">${esc(linkedProd.title)}</h3>
          <small class="muted">${esc(actTitle)}</small>
          ${linkedProd.desc?`<p class="wraptext" style="margin:8px 0;">${esc(linkedProd.desc)}</p>`:''}
          <div style="font-size:13px;margin-bottom:10px;">
            <strong>Responsable:</strong> ${esc(ownerName)}<br>
            <strong>Integrantes (${members.length}):</strong> ${members.map(m=>esc(m.fullName)).join(', ')||esc(linkedProd.extraAuthorsText||'Sin especificar')}
          </div>
          <details open style="margin-top:6px;">
            <summary style="cursor:pointer;font-weight:700;font-size:13px;color:var(--cyan);">Evidencias (${typeof countProductionAttachments==='function'?countProductionAttachments(linkedProd):0}) y documentación del estudiante</summary>
            <div style="margin-top:8px;">
              ${linkedProd.materials?`<p class="wraptext"><b>Materiales:</b> ${esc(linkedProd.materials)}</p>`:''}
              ${linkedProd.schematic?`<p class="wraptext"><b>Esquema eléctrico:</b> ${esc(linkedProd.schematic)}</p>`:''}
              ${linkedProd.process?`<p class="wraptext"><b>Procedimiento:</b> ${esc(linkedProd.process)}</p>`:''}
              ${linkedProd.results?`<p class="wraptext"><b>Resultados:</b> ${esc(linkedProd.results)}</p>`:''}
              ${linkedProd.conclusions?`<p class="wraptext"><b>Conclusiones:</b> ${esc(linkedProd.conclusions)}</p>`:''}
              ${evidencesHtml}
              ${linkedProd.grade!==undefined&&linkedProd.grade!==null&&linkedProd.grade!==''?`<p class="wraptext" style="margin-top:10px;"><b>Calificación / Nota:</b> <span class="tag ${Number(linkedProd.grade)>=51?'ok':'lock'}">${esc(String(linkedProd.grade))}/100</span></p>`:''}
              <p class="wraptext" style="margin-top:8px;"><b>Observación docente:</b> ${esc(linkedProd.feedback||'Pendiente de revisión docente')}</p>
            </div>
          </details>
        </div>`;
      }

      openModal(rec.title||rec.name,`${metaHeader}${body}${prodDocSection}<div class="actions" style="margin-top:12px;">${linkedProd&&isTeacherSession()?btn(linkedProd.grade!==undefined&&linkedProd.grade!==null&&linkedProd.grade!==''?`Calificar (${linkedProd.grade}/100)`:'Calificar nota','openprod:'+linkedProd.id,'primary'):''}${rec.kind==='image'&&u?btn('Pantalla completa',`zoomimg:${esc(u)}:${esc(rec.title||rec.name)}`,'secondary'):''}${canDl?btn('Descargar archivo','mediadownload:'+rec.id,'secondary'):''}${btn('Cerrar','closemodal','secondary')}</div>`);
      break;
    }
    case 'mediadownload':{
      const rec=await ElectroMediaDB.get(v);
      if(!rec){toast('Archivo no disponible.');break;}
      if(!isTeacherSession()&&rec.allowDownload===false){
        toast('Este recurso está configurado en modo solo lectura.');
        break;
      }
      const u=ElectroMediaDB.getCachedUrl(rec);
      if(!u)break;
      const aEl=document.createElement('a');
      aEl.href=u;aEl.download=rec.name;aEl.click();
      break;
    }
    case 'rhpreview':{
      if(!isTeacherSession())break;
      const curKind=$('rhType')?.value||resourceHubState.resKind||'pdf';
      const sug=typeof getSuggestedSectionForResource==='function'?getSuggestedSectionForResource(curKind):{blockType:curKind};
      const fakeBlk={
        id:'preview',
        type:sug.blockType||resourceHubState.blockType||'pdf',
        refId:$('rhRefId')?.value||resourceHubState.refId||sug.defaultRefId||'',
        title:($('rhTitle')?.value||resourceHubState.title||'Vista previa del recurso').trim(),
        text:($('rhDesc')?.value||resourceHubState.desc||'').trim(),
        mediaId:$('rhMedia')?.value||resourceHubState.mediaId||'',
        url:($('rhUrl')?.value||resourceHubState.url||'').trim(),
        allowDownload:$('rhAllowDl')?.checked!==false,
        published:true
      };
      const prevHtml=renderSingleBlockHTML(fakeBlk,A[0]||{t:'Actividad'},0);
      openModal('Vista previa · Agregar material',`${prevHtml}<div class="actions" style="margin-top:12px;">${btn('Cerrar','closemodal','secondary')}</div>`);
      break;
    }
    case 'rhclearfiles':{
      if(!isTeacherSession())break;
      resourceHubState.draftFiles=[];
      resourceHubState.draftUpload=null;
      render();
      toast('Cola de archivos adjuntos limpiada.');
      break;
    }
    case 'rhreset':{
      if(!isTeacherSession())break;
      resourceHubState.title='';resourceHubState.desc='';resourceHubState.url='';
      resourceHubState.mediaId='';resourceHubState.thumbMediaId='';
      resourceHubState.draftUpload=null;resourceHubState.draftFiles=[];
      resourceHubState.manualSection=false;resourceHubState.refId='';
      render();
      toast('Formulario de Agregar material limpiado.');
      break;
    }
    case 'mediadelask':{
      if(!isTeacherSession())break;
      openModal('Eliminar recurso multimedia',`<p>¿Eliminar este archivo de la biblioteca central? Los bloques que lo referencian dejarán de mostrarlo.</p>
        <div class="actions" style="margin-top:14px;">${btn('Cancelar','closemodal','secondary')}${btn('Eliminar archivo','mediadel:'+v,'danger')}</div>`);
      break;
    }
    case 'mediadel':{
      if(!isTeacherSession())break;
      await ElectroMediaDB.remove(v);
      await refreshMediaList(false);
      closeModal();render();
      toast('Recurso eliminado de la biblioteca.');
      break;
    }
    case 'logout':logout();break;
    case 'removephoto':{delete p.photo;save();render();toast('Foto de perfil eliminada.');break;}
    case 'togglesortusers':{
      if(!isTeacherSession())break;
      studentSortBySurname=!studentSortBySurname;
      render();
      break;
    }
    case 'updateaccount':{
      if(!isTeacherSession())break;
      const n=($('rename')?.value||'').trim();
      const np=($('changepass')?.value||'').trim();
      if(!n){toast('Introduce un nombre válido.');break;}
      const oldKey=currentSession?.username;
      if(oldKey&&db.users&&db.users[oldKey]){
        const uRec=db.users[oldKey];
        uRec.name=n;
        if(uRec.firstName&&!uRec.paternalSurname)uRec.firstName=n;
        if(np){
          uRec.passHash=hashPassword(np);
          delete uRec.pass;
        }
        currentSession.name=getUserFullName(uRec);
        try{localStorage.setItem(SESSION_KEY,JSON.stringify(currentSession))}catch{}
      }
      p.name=n;
      save();
      render();
      toast('Perfil actualizado con contraseña protegida.');
      break;
    }
    case 'createuser':{
      if(!isTeacherSession())break;
      const fn=($('newFirstName')?.value||'').trim();
      const ps=($('newPatSurname')?.value||'').trim();
      const ms=($('newMatSurname')?.value||'').trim();
      const legacyNn=($('newname')?.value||'').trim();
      const rawUser=($('newUsername')?.value||'').trim();
      const nr=$('newrole')?.value||'student';
      const nc=$('newcourse')?.value||'6to';
      const npa=$('newparallel')?.value||'A';
      const np=($('newpass')?.value||'').trim();
      const activeVal=$('newactive')?($('newactive').value!=='false'):true;
      const fullName=(fn||ps||ms)?composeUserFullName(fn,ps,ms,legacyNn):legacyNn;
      if(!fullName||!np){toast('Por favor ingresa nombres, apellido paterno y contraseña.');break;}
      if($('newFirstName')&&(!fn||!ps)){toast('Ingresa tanto los nombres como el apellido paterno.');break;}
      const baseSeed=rawUser||(fn&&ps?`${fn}.${ps}`:fullName);
      const nu=generateUniqueElectromaxUsername(baseSeed);
      const pid='p_'+Date.now()+'_'+Math.random().toString(36).slice(2,5);
      db.users[nu]={
        passHash:hashPassword(np),
        firstName:fn,
        paternalSurname:ps,
        maternalSurname:ms,
        name:fullName,
        role:nr,
        course:nc,
        parallel:npa,
        active:activeVal,
        profileId:pid,
        isAdmin:(nr==='teacher')
      };
      db.profiles.push({id:pid,name:fullName,explored:{},reflections:{},xp:0,badges:[],favCalcs:[],projects:[],rewardedClaims:{},personalRecords:{}});
      save();
      toast('Usuario "'+fullName+'" ('+nu+') creado correctamente.');
      render();
      break;
    }
    case 'edituser':if(isTeacherSession())openEditUserModal(v);break;
    case 'deleteuser':if(isTeacherSession())openDeleteUserModal(v);break;
    case 'confirmdeleteuser':{
      if(!isTeacherSession())break;
      const targetU=v;
      if(targetU===currentSession?.username){toast('No puedes eliminar tu usuario activo.');break;}
      const pid=db.users?.[targetU]?.profileId;
      delete db.users[targetU];
      if(pid)db.profiles=db.profiles.filter(x=>x.id!==pid);
      save();
      closeModal();
      toast('Usuario eliminado.');
      render();
      break;
    }
    case 'toggleuseractive':{
      if(!isTeacherSession())break;
      const uRec=db.users?.[v];
      if(!uRec||v===currentSession?.username){toast('No puedes desactivar tu usuario activo.');break;}
      uRec.active=(uRec.active===false);
      save();render();
      toast(uRec.active?'Cuenta reactivada.':'Cuenta desactivada temporalmente.');
      break;
    }
    case 'importusers':{
      if(!isTeacherSession())break;
      const raw=($('bulkUsersInput')?.value||'').trim();
      if(!raw){toast('Pega al menos una línea de estudiante para importar.');break;}
      const lines=raw.split(/\r?\n/).map(l=>l.trim()).filter(Boolean);
      let imported=0;
      lines.forEach((line,idx)=>{
        const cols=line.split(/[;,]/).map(s=>s.trim());
        if(!cols[0])return;
        let firstName='', paternalSurname='', maternalSurname='', fullName='', key='', c=getActiveCourse(), pa=getActiveParallel(), pass='1234';
        if(cols.length>=5||(cols.length>=2&&!COURSES[cols[1]])){
          firstName=cols[0];
          paternalSurname=cols[1]||'';
          maternalSurname=cols[2]||'';
          fullName=composeUserFullName(firstName,paternalSurname,maternalSurname,cols[0]);
          key=generateUniqueElectromaxUsername(cols[3]||(firstName&&paternalSurname?`${firstName}.${paternalSurname}`:fullName));
          c=COURSES[cols[4]]?cols[4]:getActiveCourse();
          pa=PARALLELS.includes((cols[5]||'').toUpperCase())?cols[5].toUpperCase():getActiveParallel();
          pass=cols[6]||'1234';
        }else{
          fullName=cols[0];
          key=generateUniqueElectromaxUsername(fullName);
          c=COURSES[cols[1]]?cols[1]:getActiveCourse();
          pa=PARALLELS.includes((cols[2]||'').toUpperCase())?cols[2].toUpperCase():getActiveParallel();
          pass=cols[3]||'1234';
        }
        if(!key)return;
        const pid='p_'+Date.now()+'_'+idx+'_'+Math.random().toString(36).slice(2,4);
        db.users[key]={
          passHash:hashPassword(pass),
          firstName,
          paternalSurname,
          maternalSurname,
          name:fullName,
          role:'student',
          course:c,
          parallel:pa,
          profileId:pid,
          active:true
        };
        db.profiles.push({id:pid,name:fullName,explored:{},reflections:{},xp:0,badges:[],favCalcs:[],projects:[],rewardedClaims:{},personalRecords:{}});
        imported++;
      });
      save();render();
      toast(imported?`Se importaron ${imported} estudiante(s) con contraseñas protegidas.`:'No se importaron registros nuevos (verifica duplicados).');
      break;
    }
    case 'gamemode':{
      if(typeof electroTimer!=='undefined')electroTimer.stop();
      if(typeof gameState!=='undefined'){
        gameState.activeGame=v||'faults';
        if(v==='ohm_rush')gameState.ohmProblem=null;
        if(v==='match')gameState.matchRightOrder=null;
        if(v==='memory')gameState.memDeck=null;
        if(v==='wordsearch')gameState.wsBoard=null;
        if(v==='faults')gameState.faultShuffledOpts=null;
        render();
      }
      break;
    }
    case 'desafiateopen':{
      if(typeof electroTimer!=='undefined')electroTimer.stop();
      if(typeof gameState!=='undefined'){
        const targetAct=v||A[moduleId]?.id||'';
        const cid=w||'quiz';
        gameState.desafiateActId=targetAct;
        gameState.desafiateActiveId=cid;
        if(cid==='quiz'){quiz=null;}
        else{
          gameState.activeGame=cid;
          if(cid==='ohm_rush'){gameState.ohmProblem=null;gameState.ohmPicked=null;gameState.ohmChecked=false;}
          if(cid==='match'){gameState.matchRightOrder=null;gameState.matchedIds=[];gameState.matchLeftSel=null;gameState.matchError='';}
          if(cid==='memory'){gameState.memDeck=null;gameState.memOpen=[];gameState.memMatched=[];}
          if(cid==='wordsearch'){gameState.wsBoard=null;gameState.wsSelected=[];gameState.wsFound=[];}
          if(cid==='crossword'){gameState.cwLayout=null;gameState.cwCellValues={};gameState.cwChecked=false;}
          if(cid==='faults'){gameState.faultShuffledOpts=null;gameState.faultPicked=null;gameState.faultChecked=false;}
          if(cid==='order'){gameState.orderChecked=false;}
          if(cid==='puzzle'){gameState.puzzleChecked=false;}
        }
        render();
      }
      break;
    }
    case 'desafiateback':{
      if(typeof electroTimer!=='undefined')electroTimer.stop();
      quiz=null;
      if(typeof gameState!=='undefined'){gameState.desafiateActiveId='';}
      render();
      break;
    }
    case 'chmove':{
      if(!isTeacherSession())break;
      const actId=parts[1], cid=parts[2], delta=Number(parts[3]||0);
      const actObj=resolveActivityByRef(actId,getActiveCourse());
      if(!actObj||typeof getActivityDesafiateCards!=='function')break;
      const curOrder=getActivityDesafiateCards(actObj).map(c=>c.id);
      const idx=curOrder.indexOf(cid);
      const ni=idx+delta;
      if(idx>=0&&ni>=0&&ni<curOrder.length){
        const [item]=curOrder.splice(idx,1);
        curOrder.splice(ni,0,item);
        db.challengeConfig=db.challengeConfig||{};
        db.challengeConfig[actObj.id]={...(db.challengeConfig[actObj.id]||{}),cardOrder:curOrder};
        save();render();
      }
      break;
    }
    case 'chtoggle':{
      if(!isTeacherSession())break;
      const actId=v, cid=w;
      db.disabledChallenges=db.disabledChallenges||{};
      const arr=Array.isArray(db.disabledChallenges[actId])?db.disabledChallenges[actId]:[];
      if(arr.includes(cid))db.disabledChallenges[actId]=arr.filter(x=>x!==cid);
      else db.disabledChallenges[actId]=[...arr,cid];
      save();render();
      break;
    }
    case 'faultpick':{
      if(typeof gameState!=='undefined'&&!gameState.faultChecked){
        gameState.faultPicked=v;
        const btnChk=document.querySelector('[data-act="faultcheck"]');
        if(btnChk)btnChk.disabled=false;
      }
      break;
    }
    case 'faultcheck':{
      if(typeof gameState!=='undefined'&&gameState.faultPicked&&!gameState.faultChecked){
        const elapsed=typeof electroTimer!=='undefined'?electroTimer.stop():0;
        gameState.faultChecked=true;
        const fc=GAME_FAULTS_CASES[gameState.faultIdx%GAME_FAULTS_CASES.length];
        if(gameState.faultPicked===fc.correctId){
          const res=awardRewardOnce('fault:'+fc.id,15,{countWin:true});
          if(res.awarded)toast(`¡Diagnóstico correcto! +${res.xp} XP`);
        }
        render();
      }
      break;
    }
    case 'faultnext':{
      if(typeof electroTimer!=='undefined')electroTimer.stop();
      if(typeof gameState!=='undefined'){
        gameState.faultIdx=(gameState.faultIdx+1)%GAME_FAULTS_CASES.length;
        gameState.faultShuffledOpts=null;
        gameState.faultPicked=null;gameState.faultChecked=false;
        render();
      }
      break;
    }
    case 'gameohmtogglertimer':{
      if(typeof electroTimer!=='undefined')electroTimer.stop();
      if(typeof gameState!=='undefined'){
        gameState.ohmUseCountdown=!gameState.ohmUseCountdown;
        gameState.ohmProblem=null;gameState.ohmPicked=null;gameState.ohmChecked=false;
        render();
      }
      break;
    }
    case 'gameohmpick':{
      if(typeof gameState!=='undefined'&&!gameState.ohmChecked){
        gameState.ohmPicked=act.slice(12);
        const btnChk=document.querySelector('[data-act="gameohmcheck"]');
        if(btnChk)btnChk.disabled=false;
      }
      break;
    }
    case 'gameohmcheck':{
      if(typeof gameState!=='undefined'&&gameState.ohmPicked&&!gameState.ohmChecked){
        const elapsed=typeof electroTimer!=='undefined'?electroTimer.stop():0;
        gameState.ohmChecked=true;
        if(gameState.ohmPicked===gameState.ohmProblem?.answer){
          const speedBonus=(gameState.ohmUseCountdown&&elapsed>0&&elapsed<=15)?5:0;
          const claimId='ohm_round:'+Math.min(gameState.ohmRoundNo,5);
          const res=awardRewardOnce(claimId,15,{countWin:true,speedBonus});
          recordPersonalBest('ohm_rush',elapsed);
          if(res.awarded)toast(`¡Cálculo exacto! +${res.xp} XP${res.bonus?` (incluye +${res.bonus} XP por rapidez)`:''}`);
        }
        render();
      }
      break;
    }
    case 'gameohmnext':{
      if(typeof electroTimer!=='undefined')electroTimer.stop();
      if(typeof gameState!=='undefined'){
        gameState.ohmRoundNo=(gameState.ohmRoundNo||1)+1;
        gameState.ohmProblem=null;
        gameState.ohmPicked=null;gameState.ohmChecked=false;
        render();
      }
      break;
    }
    case 'matchleft':{
      if(typeof gameState!=='undefined'){gameState.matchLeftSel=v;gameState.matchError='';render();}
      break;
    }
    case 'matchright':{
      if(typeof gameState!=='undefined'&&gameState.matchLeftSel){
        if(gameState.matchLeftSel===v){
          if(!gameState.matchedIds.includes(v))gameState.matchedIds.push(v);
          gameState.matchLeftSel=null;gameState.matchError='';
          if(gameState.matchedIds.length===GAME_MATCH_PAIRS.length){
            const elapsed=typeof electroTimer!=='undefined'?electroTimer.stop():0;
            recordPersonalBest('match',elapsed);
            const res=awardRewardOnce('match',20,{countWin:true});
            if(res.awarded)toast(`¡Asociación completada! +${res.xp} XP`);
          }
        }else{
          gameState.matchError='Esa función corresponde a otro componente. Intenta nuevamente.';
        }
        render();
      }else if(typeof gameState!=='undefined'){
        gameState.matchError='Primero selecciona un componente de la columna izquierda.';
        render();
      }
      break;
    }
    case 'matchreset':{
      if(typeof electroTimer!=='undefined')electroTimer.stop();
      if(typeof gameState!=='undefined'){gameState.matchLeftSel=null;gameState.matchRightOrder=null;gameState.matchedIds=[];gameState.matchError='';render();}
      break;
    }
    case 'setavatar':{
      if(typeof AVATAR_CATALOG!=='undefined'){
        const avMeta=AVATAR_CATALOG.find(a=>a.id===v);
        if(avMeta&&(p.xp||0)>=avMeta.minXp){
          p.avatarId=avMeta.id;
          save();render();
          toast('Avatar "'+avMeta.label+'" seleccionado.');
        }
      }
      break;
    }
    case 'togglebadge':{
      if(!isTeacherSession())break;
      db.disabledBadges=Array.isArray(db.disabledBadges)?db.disabledBadges:[];
      if(db.disabledBadges.includes(v))db.disabledBadges=db.disabledBadges.filter(x=>x!==v);
      else db.disabledBadges.push(v);
      save();render();
      toast('Catálogo de insignias actualizado.');
      break;
    }
    case 'togglenotif':{
      if(typeof toggleNotifMenu==='function')toggleNotifMenu();
      closeUserMenu();
      break;
    }
    case 'marknotifsread':{
      if(typeof computeNotifications==='function'){
        const {items}=computeNotifications();
        p.seenNotifs=[...new Set([...(p.seenNotifs||[]),...items.map(i=>i.id)])];
        save();
        renderNotifBell();
      }
      break;
    }
    case 'opengestion':{
      if(isTeacherSession()){
        if(typeof editorState!=='undefined')editorState.gestionTab=v||'resumen';
        if(typeof toggleNotifMenu==='function')toggleNotifMenu(true);
        navigate('t_gestion');
      }
      break;
    }
    case 'setclockfmt':{
      p.clockFormat=v==='12h'?'12h':'24h';
      save();
      if(typeof updateHeaderClock==='function')updateHeaderClock();
      render();
      toast('Formato de reloj actualizado a '+p.clockFormat+'.');
      break;
    }
    case 'togglelibadd':{
      if(isTeacherSession()&&typeof libUiState!=='undefined'){libUiState.showAdd=!libUiState.showAdd;render();}
      break;
    }
    case 'libcat':{
      if(typeof libUiState!=='undefined'){libUiState.cat=v||'all';render();}
      break;
    }
    case 'favlib':{
      p.favLibrary=Array.isArray(p.favLibrary)?p.favLibrary:[];
      const rid=act.slice(7);
      if(p.favLibrary.includes(rid))p.favLibrary=p.favLibrary.filter(x=>x!==rid);
      else p.favLibrary.push(rid);
      save();render();
      break;
    }
    case 'libtogglepub':{
      if(!isTeacherSession())break;
      const item=(db.libraryItems||[]).find(x=>x.id===v);
      if(item){item.published=(item.published===false);save();render();}
      break;
    }
    case 'libdel':{
      if(!isTeacherSession())break;
      db.libraryItems=(db.libraryItems||[]).filter(x=>x.id!==v);
      save();render();toast('Recurso retirado de la biblioteca.');
      break;
    }
    case 'inboxfilter':{
      if(isTeacherSession()&&typeof inboxUiState!=='undefined'){inboxUiState.filterStatus=v||'all';render();}
      break;
    }
    case 'toggleglossedit':{
      if(isTeacherSession()&&typeof glossaryUiState!=='undefined'){
        glossaryUiState.editMode=!glossaryUiState.editMode;
        if(!glossaryUiState.editMode)glossaryUiState.editingId='';
        render();
      }
      break;
    }
    case 'glossalpha':{
      if(typeof glossaryUiState!=='undefined'){glossaryUiState.alpha=v||'ALL';render();}
      break;
    }
    case 'glosscat':{
      if(typeof glossaryUiState!=='undefined'){glossaryUiState.cat=act.slice(9)||'ALL';render();}
      break;
    }
    case 'glossnew':{
      if(isTeacherSession()&&typeof glossaryUiState!=='undefined'){glossaryUiState.editingId='';render();}
      break;
    }
    case 'glossedit':{
      if(isTeacherSession()&&typeof glossaryUiState!=='undefined'){glossaryUiState.editMode=true;glossaryUiState.editingId=v||'';render();}
      break;
    }
    case 'glossmove':{
      if(!isTeacherSession())break;
      const parts=act.split(':');
      const gid=parts[1], delta=Number(parts[2]||0);
      const list=getGlossaryTerms();
      const idx=list.findIndex(x=>x.id===gid);
      const ni=idx+delta;
      if(idx>=0&&ni>=0&&ni<list.length){
        const [item]=list.splice(idx,1);
        list.splice(ni,0,item);
        db.glossaryTerms=list;
        save();render();
      }
      break;
    }
    case 'glossdelask':{
      if(!isTeacherSession())break;
      const item=getGlossaryTerms().find(x=>x.id===v);
      if(!item)break;
      openModal('Eliminar término del glosario',`<p>¿Confirmas eliminar el término técnico <strong>${esc(item.term)}</strong> del glosario?</p>
        <div class="actions" style="margin-top:16px;">
          <button type="button" class="btn secondary" data-act="closemodal" autofocus>Cancelar</button>
          <button type="button" class="btn danger" data-act="glossdel:${esc(item.id)}">Eliminar término</button>
        </div>`);
      break;
    }
    case 'glossdel':{
      if(!isTeacherSession())break;
      db.glossaryTerms=getGlossaryTerms().filter(x=>x.id!==v);
      if(typeof glossaryUiState!=='undefined'&&glossaryUiState.editingId===v)glossaryUiState.editingId='';
      save();closeModal();render();
      toast('Término eliminado del glosario.');
      break;
    }
    case 'toggleextadd':{
      if(isTeacherSession()&&typeof labUiState!=='undefined'){labUiState.showAddExtLab=!labUiState.showAddExtLab;labUiState.editingExtLabId=null;render();}
      break;
    }
    case 'extedit':{
      if(isTeacherSession()&&typeof labUiState!=='undefined'){
        if(!Array.isArray(db.externalLabs)||!db.externalLabs.length)db.externalLabs=getDefaultExternalLabs();
        labUiState.editingExtLabId=v;labUiState.showAddExtLab=true;render();
      }
      break;
    }
    case 'extcancel':{
      if(isTeacherSession()&&typeof labUiState!=='undefined'){labUiState.editingExtLabId=null;labUiState.showAddExtLab=false;render();}
      break;
    }
    case 'extdel':{
      if(!isTeacherSession())break;
      if(!Array.isArray(db.externalLabs)||!db.externalLabs.length)db.externalLabs=getDefaultExternalLabs();
      db.externalLabs=db.externalLabs.filter(x=>x.id!==v);
      save();render();toast('Laboratorio externo eliminado.');
      break;
    }
    case 'extembed':{
      if(typeof labUiState!=='undefined'){labUiState.activeExtEmbedId=v;render();}
      break;
    }
    case 'extcloseembed':{
      if(typeof labUiState!=='undefined'){labUiState.activeExtEmbedId=null;render();}
      break;
    }
    case 'togglelabedit':{
      if(isTeacherSession()&&typeof labUiState!=='undefined'){
        labUiState.editMode=!labUiState.editMode;
        if(!labUiState.editMode){
          labUiState.showAddCustomMod=false;labUiState.editingCustomModId=null;
          labUiState.editingNativeSimId=null;labUiState.showAddExtLab=false;labUiState.editingExtLabId=null;
        }
        render();
      }
      break;
    }
    case 'togglecalchtml':{
      if(isTeacherSession()&&typeof labUiState!=='undefined'){
        labUiState.editMode=true;
        labUiState.showAddCustomMod=!labUiState.showAddCustomMod;
        labUiState.editingCustomModId=null;labUiState.draftHtmlMod=null;
        render();
      }
      break;
    }
    case 'nsimedit':{
      if(isTeacherSession()&&typeof labUiState!=='undefined'){
        labUiState.editMode=true;
        labUiState.editingNativeSimId=v||null;
        labUiState.draftThumbMediaId='';
        render();
      }
      break;
    }
    case 'nsimcancel':{
      if(isTeacherSession()&&typeof labUiState!=='undefined'){
        labUiState.editingNativeSimId=null;labUiState.draftThumbMediaId='';
        render();
      }
      break;
    }
    case 'togglecmodadd':{
      if(isTeacherSession()&&typeof labUiState!=='undefined'){labUiState.editMode=true;labUiState.showAddCustomMod=!labUiState.showAddCustomMod;labUiState.editingCustomModId=null;labUiState.draftHtmlMod=null;labUiState.draftThumbMediaId='';render();}
      break;
    }
    case 'cmodedit':{
      if(isTeacherSession()&&typeof labUiState!=='undefined'){labUiState.editingCustomModId=v;labUiState.showAddCustomMod=true;labUiState.draftHtmlMod=null;render();}
      break;
    }
    case 'cmodcancel':{
      if(isTeacherSession()&&typeof labUiState!=='undefined'){labUiState.editingCustomModId=null;labUiState.showAddCustomMod=false;labUiState.draftHtmlMod=null;render();}
      break;
    }
    case 'cmoddel':{
      if(!isTeacherSession())break;
      db.customModules=(db.customModules||[]).filter(m=>m.id!==v);
      if(selectedSim===v)selectedSim='ohm';
      save();render();toast('Módulo HTML eliminado.');
      break;
    }
    case 'modfullscreen':{
      const fr=$(v);
      if(fr&&typeof fr.requestFullscreen==='function'){
        try{await fr.requestFullscreen();}catch{projectorMode=true;shell();}
      }else{
        projectorMode=!projectorMode;shell();
      }
      break;
    }
    case 'subtoggle':{
      if(!isTeacherSession())break;
      const c=getActiveCourse(), pKey=getActiveParallel(), gKey=c+'-'+pKey;
      const reqs=getActivitySubmissions(v,c,pKey);
      const req=reqs.find(r=>r.id===w);
      if(req){
        req.enabled=!req.enabled;
        if(reqs.indexOf(req)===0||req.id==='sub_'+v+'_1'){
          const sched=getActivitySchedule(v,c,pKey);
          sched.enabled=Boolean(req.enabled);
          db.schedulesByCourse[gKey][v]=sched;
        }
        if(req.enabled&&db.disabledChallenges)delete db.disabledChallenges[v];
        save();render();toast(req.enabled?'Entrega y desafíos habilitados.':'Entrega cerrada.');
      }
      break;
    }
    case 'subtoggleedit':{
      if(!isTeacherSession())break;
      const reqs=getActivitySubmissions(v,getActiveCourse(),getActiveParallel());
      const req=reqs.find(r=>r.id===w);
      if(req){req.allowEdit=!req.allowEdit;save();render();}
      break;
    }
    case 'subsavedates':{
      if(!isTeacherSession())break;
      const c=getActiveCourse(), pKey=getActiveParallel(), gKey=c+'-'+pKey;
      const reqs=getActivitySubmissions(v,c,pKey);
      const req=reqs.find(r=>r.id===w);
      if(req){
        const sd=$('subsd_'+w)?.value||'';
        const ed=$('subed_'+w)?.value||'';
        if(sd&&ed&&sd>ed){toast('La fecha de inicio no puede ser posterior al cierre.');break;}
        req.startDate=sd;req.endDate=ed;
        const modEl=$('submod_'+w);
        if(modEl)req.modalityMode=modEl.value||'both';
        const maxEl=$('submax_'+w);
        if(maxEl)req.maxMembers=Math.max(0,Math.min(15,Number(maxEl.value)||0));
        if(reqs.indexOf(req)===0||req.id==='sub_'+v+'_1'){
          const sched=getActivitySchedule(v,c,pKey);
          sched.startDate=sd;sched.endDate=ed;
          db.schedulesByCourse[gKey][v]=sched;
        }
        save();render();toast('Configuración de solicitud guardada.');
      }
      break;
    }
    case 'subdel':{
      if(!isTeacherSession())break;
      const g=getActiveCourse()+'-'+getActiveParallel();
      const reqs=getActivitySubmissions(v,getActiveCourse(),getActiveParallel());
      if(reqs.length>1){
        db.submissionsByCourse[g][v]=reqs.filter(r=>r.id!==w);
        save();render();toast('Solicitud eliminada.');
      }
      break;
    }
    case 'editproj':{
      const idx=Number(v);
      const myP=typeof getStudentProductions==='function'?getStudentProductions(p.id):[];
      const targetProd=myP[idx];
      if(targetProd){
        editingProdId=targetProd.id;
        activeSubmissionReqId=targetProd.submissionId||'';
        if(typeof initProductionFormState==='function')initProductionFormState(targetProd.id);
        navigate('editproject');
      }
      break;
    }
    case 'editprod':{
      const prod=typeof getProductionById==='function'?getProductionById(v):null;
      if(!prod){toast('Producción no encontrada.');break;}
      if(!isTeacherSession()&&prod.ownerProfileId!==p.id){toast('Solo el responsable del envío o el docente puede editar esta producción.');break;}
      editingProdId=prod.id;
      activeSubmissionReqId=prod.submissionId||'';
      if(typeof initProductionFormState==='function')initProductionFormState(prod.id);
      navigate('editproject');
      break;
    }
    case 'prodmodality':{
      if(typeof prodFormState!=='undefined'){
        prodFormState.modality=(v==='grupal'?'grupal':'individual');
        preserveProjectFormAndRender();
      }
      break;
    }
    case 'prodtagadd':{
      if(typeof prodFormState==='undefined'||typeof validateMemberTagging!=='function')break;
      const curCourse=getActiveCourse(), curParallel=getActiveParallel();
      const actVal=$('pactivity')?.value||A[moduleId]?.id||'';
      const subId=$('projectform')?.dataset.subid||activeSubmissionReqId||'';
      const reqs=getActivitySubmissions(actVal,curCourse,curParallel);
      const selReq=reqs.find(r=>r.id===subId)||reqs[0];
      const existing=prodFormState.editingProdId?getProductionById(prodFormState.editingProdId):null;
      const chk=validateMemberTagging({
        ownerProfileId:existing?.ownerProfileId||p.id,
        candidateProfileId:v,
        course:curCourse,
        parallel:curParallel,
        actId:actVal,
        subId:selReq?.id||'',
        currentSelectedIds:prodFormState.selectedMemberIds||[],
        maxMembers:Number(selReq?.maxMembers||0),
        excludeProdId:existing?.id||''
      });
      if(!chk.ok){toast(chk.error);break;}
      prodFormState.selectedMemberIds.push(v);
      preserveProjectFormAndRender('tagMemberSearch');
      break;
    }
    case 'prodtagrem':{
      if(typeof prodFormState!=='undefined'){
        prodFormState.selectedMemberIds=(prodFormState.selectedMemberIds||[]).filter(id=>id!==v);
        preserveProjectFormAndRender();
      }
      break;
    }
    case 'prodtogglefile':{
      if(typeof prodFormState!=='undefined'){
        const cur=Array.isArray(prodFormState.keepFileIds)?prodFormState.keepFileIds:[];
        if(cur.includes(v))prodFormState.keepFileIds=cur.filter(id=>id!==v);
        else prodFormState.keepFileIds=[...cur,v];
        preserveProjectFormAndRender();
      }
      break;
    }
    case 'prodmode':{
      if(isTeacherSession()&&typeof prodAdminState!=='undefined'){
        prodAdminState.mode=(v==='student'?'student':'activity');
        render();
      }
      break;
    }
    case 'openprod':{
      if(isTeacherSession()&&typeof openReviewProductionModal==='function'){
        openReviewProductionModal(v);
      }
      break;
    }
    case 'prodmemberadd':{
      if(!isTeacherSession()||typeof getProductionById!=='function')break;
      const prod=getProductionById(v);
      const selPid=$('rpAddMemberSel')?.value||'';
      if(!prod||!selPid){toast('Selecciona un estudiante para agregar.');break;}
      const curMems=getProductionMembers(prod.id);
      const chk=validateMemberTagging({
        ownerProfileId:prod.ownerProfileId,
        candidateProfileId:selPid,
        course:prod.course,
        parallel:prod.parallel,
        actId:prod.activityId,
        subId:prod.submissionId||'',
        currentSelectedIds:curMems.filter(m=>m.studentProfileId!==prod.ownerProfileId).map(m=>m.studentProfileId),
        maxMembers:0,
        excludeProdId:prod.id
      });
      if(!chk.ok){toast(chk.error);break;}
      db.productionMembers.push({
        id:makeUniqueId('pm'),
        productionId:prod.id,
        studentProfileId:selPid,
        roleInGroup:'integrante',
        addedBy:currentSession?.username||'docente',
        addedAt:new Date().toISOString()
      });
      prod.modality='grupal';
      prod.updatedAt=new Date().toISOString();
      db.productionAudit.push({
        id:makeUniqueId('aud'),
        productionId:prod.id,
        action:'add_member',
        targetProfileId:selPid,
        byUsername:currentSession?.username||'docente',
        at:new Date().toISOString(),
        note:`Agregó a ${getUserFullNameByProfileId(selPid)} al equipo`
      });
      save();openReviewProductionModal(prod.id);render();
      toast('Integrante agregado a la producción.');
      break;
    }
    case 'prodmemberrem':{
      if(!isTeacherSession()||typeof getProductionById!=='function')break;
      const prod=getProductionById(v);
      const targetPid=w;
      if(!prod||!targetPid)break;
      const curMems=getProductionMembers(prod.id);
      if(curMems.length<=1){toast('La producción debe conservar al menos un integrante.');break;}
      db.productionMembers=db.productionMembers.filter(m=>!(m.productionId===prod.id&&m.studentProfileId===targetPid));
      const remaining=getProductionMembers(prod.id);
      if(prod.ownerProfileId===targetPid&&remaining[0]){
        prod.ownerProfileId=remaining[0].studentProfileId;
        const firstRow=db.productionMembers.find(m=>m.productionId===prod.id&&m.studentProfileId===remaining[0].studentProfileId);
        if(firstRow)firstRow.roleInGroup='responsable';
      }
      if(remaining.length<=1)prod.modality='individual';
      prod.updatedAt=new Date().toISOString();
      db.productionAudit.push({
        id:makeUniqueId('aud'),
        productionId:prod.id,
        action:'remove_member',
        targetProfileId:targetPid,
        byUsername:currentSession?.username||'docente',
        at:new Date().toISOString(),
        note:`Retiró a ${getUserFullNameByProfileId(targetPid)} del equipo`
      });
      save();openReviewProductionModal(prod.id);render();
      toast('Integrante retirado y cambio registrado.');
      break;
    }
    case 'delprodask':{
      const prod=typeof getProductionById==='function'?getProductionById(v):null;
      if(!prod)break;
      if(!isTeacherSession()&&prod.ownerProfileId!==p.id){toast('Solo el responsable o el docente puede eliminar esta producción.');break;}
      openModal('Eliminar producción',`<p>¿Deseas eliminar la producción <strong>${esc(prod.title)}</strong>?</p>
        <div class="actions" style="margin-top:16px;">
          <button type="button" class="btn secondary" data-act="closemodal" autofocus>Cancelar</button>
          <button type="button" class="btn danger" data-act="delprod:${esc(prod.id)}">Eliminar</button>
        </div>`);
      break;
    }
    case 'delprod':{
      const prod=typeof getProductionById==='function'?getProductionById(v):null;
      if(!prod)break;
      if(!isTeacherSession()&&prod.ownerProfileId!==p.id){toast('No tienes permiso para eliminar esta producción.');break;}
      db.productions=db.productions.filter(x=>x.id!==prod.id);
      db.productionMembers=db.productionMembers.filter(m=>m.productionId!==prod.id);
      db.productionFiles=db.productionFiles.filter(f=>f.productionId!==prod.id);
      save();closeModal();render();
      toast('Producción eliminada.');
      break;
    }
    case 'wrongtagask':{
      const prod=typeof getProductionById==='function'?getProductionById(v):null;
      if(!prod)break;
      openModal('Informar etiquetado incorrecto',`<form id="wrongTagForm" data-prodid="${esc(prod.id)}">
        <p>Indica al docente si fuiste etiquetado por error en la producción grupal <strong>${esc(prod.title)}</strong>.</p>
        <div class="field" style="margin-top:10px;">
          <label for="wtReason">Detalle breve (opcional)</label>
          <textarea id="wtReason" rows="2" maxlength="300" placeholder="Ej. No participé en este grupo, pertenezco a otro equipo..."></textarea>
        </div>
        <div class="actions">
          <button type="submit" class="btn primary">Enviar aviso al docente</button>
          <button type="button" class="btn secondary" data-act="closemodal">Cancelar</button>
        </div>
      </form>`);
      break;
    }
    case 'resolvewrongtag':{
      if(!isTeacherSession())break;
      const rep=(db.wrongTagReports||[]).find(r=>r.id===v);
      if(rep){rep.resolved=true;save();render();toast('Aviso de etiquetado marcado como resuelto.');}
      break;
    }
    case 'downloadallprod':{
      if(typeof downloadAllProductionFiles==='function')await downloadAllProductionFiles(v);
      break;
    }
    case 'qbtogglerandom':{
      if(!isTeacherSession())break;
      const actObj=resolveActivityByRef(v,getActiveCourse());
      if(actObj){
        db.challengeConfig=db.challengeConfig||{};
        const curCfg=getActivityChallengeConfig(actObj);
        db.challengeConfig[actObj.id]={...curCfg,quizRandom:!curCfg.quizRandom};
        actObj.quizRandom=!curCfg.quizRandom;
        quiz=null;save();render();
      }
      break;
    }
    case 'qbnew':{
      if(isTeacherSession()&&typeof gameState!=='undefined'){gameState.editingQbId='';render();}
      break;
    }
    case 'qbedit':{
      if(isTeacherSession()&&typeof gameState!=='undefined'){gameState.editingQbId=w||'';render();}
      break;
    }
    case 'qbdel':{
      if(!isTeacherSession())break;
      const actObj=resolveActivityByRef(v,getActiveCourse());
      if(actObj){
        db.questionBanks=db.questionBanks||{};
        const bank=getActivityQuestionBank(actObj);
        if(bank.length>1){
          const filtered=bank.filter((qItem,qi)=>qItem.id!==w&&String(qi)!==String(w));
          if(filtered.length&&filtered.length<bank.length){
            db.questionBanks[actObj.id]=filtered;
            if(typeof gameState!=='undefined'&&gameState.editingQbId===w)gameState.editingQbId='';
            quiz=null;save();render();
            toast('Pregunta eliminada del banco.');
          }
        }
      }
      break;
    }
    case 'ordermove':{
      if(typeof gameState!=='undefined'){
        const idx=Number(v), dir=Number(w), tIdx=idx+dir;
        if(idx>=0&&tIdx>=0&&tIdx<gameState.orderSeq.length){
          [gameState.orderSeq[idx],gameState.orderSeq[tIdx]]=[gameState.orderSeq[tIdx],gameState.orderSeq[idx]];
          gameState.orderChecked=false;render();
        }
      }
      break;
    }
    case 'ordercheck':{
      if(typeof gameState!=='undefined'){
        gameState.orderChecked=true;
        if(gameState.orderSeq.every((id,idx)=>id===GAME_ORDER_STEPS[idx].id)){
          const elapsed=typeof electroTimer!=='undefined'?electroTimer.stop():0;
          recordPersonalBest('order',elapsed);
          const res=awardRewardOnce('order',15,{countWin:true});
          if(res.awarded)toast(`¡Procedimiento ordenado! +${res.xp} XP`);
        }
        render();
      }
      break;
    }
    case 'orderreset':{
      if(typeof electroTimer!=='undefined')electroTimer.stop();
      if(typeof gameState!=='undefined'){
        let sh=fisherYatesShuffle(GAME_ORDER_STEPS.map(s=>s.id));
        if(sh.every((id,idx)=>id===GAME_ORDER_STEPS[idx].id))sh.reverse();
        gameState.orderSeq=sh;
        gameState.orderChecked=false;
        electroTimer.start({mode:'elapsed',contextKey:'order'});
        render();
      }
      break;
    }
    case 'memflip':{
      if(typeof gameState!=='undefined'&&gameState.memDeck){
        if(gameState.memOpen.includes(v))break;
        if(gameState.memOpen.length>=2)gameState.memOpen=[];
        gameState.memOpen.push(v);
        if(gameState.memOpen.length===2){
          const c1=gameState.memDeck.find(x=>x.cid===gameState.memOpen[0]);
          const c2=gameState.memDeck.find(x=>x.cid===gameState.memOpen[1]);
          if(c1&&c2&&c1.key===c2.key){
            if(!gameState.memMatched.includes(c1.key))gameState.memMatched.push(c1.key);
            gameState.memOpen=[];
            if(gameState.memMatched.length===GAME_MEMORY_CARDS.length){
              const elapsed=typeof electroTimer!=='undefined'?electroTimer.stop():0;
              recordPersonalBest('memory',elapsed);
              const res=awardRewardOnce('memory',20,{countWin:true});
              if(res.awarded)toast(`¡Memoria completada! +${res.xp} XP`);
            }
          }
        }
        render();
      }
      break;
    }
    case 'memreset':{
      if(typeof electroTimer!=='undefined')electroTimer.stop();
      if(typeof gameState!=='undefined'){gameState.memDeck=null;gameState.memOpen=[];gameState.memMatched=[];render();}
      break;
    }
    case 'wscell':{
      if(typeof gameState!=='undefined'){
        if(gameState.wsSelected.includes(v))gameState.wsSelected=gameState.wsSelected.filter(x=>x!==v);
        else gameState.wsSelected.push(v);
        render();
      }
      break;
    }
    case 'wscheck':{
      if(typeof gameState!=='undefined'&&gameState.wsBoard){
        const word=gameState.wsSelected.map(pos=>{
          const [r,c]=pos.split('-').map(Number);
          return gameState.wsBoard.grid[r]?.[c]||'';
        }).join('');
        const rev=word.split('').reverse().join('');
        const hit=gameState.wsBoard.words.find(x=>x===word||x===rev);
        if(hit&&!gameState.wsFound.includes(hit)){
          gameState.wsFound.push(hit);
          if(gameState.wsFound.length===gameState.wsBoard.words.length){
            const elapsed=typeof electroTimer!=='undefined'?electroTimer.stop():0;
            recordPersonalBest('wordsearch',elapsed);
            const res=awardRewardOnce('ws_complete',15,{countWin:true});
            toast(`¡Sopa completada!${res.awarded?` +${res.xp} XP`:''}`);
          }else{
            toast('¡Palabra encontrada: '+hit+'!');
          }
        }else{
          toast('Las letras seleccionadas no forman un término pendiente.');
        }
        gameState.wsSelected=[];render();
      }
      break;
    }
    case 'wsclear':{
      if(typeof gameState!=='undefined'){gameState.wsSelected=[];render();}
      break;
    }
    case 'wsreset':{
      if(typeof electroTimer!=='undefined')electroTimer.stop();
      if(typeof gameState!=='undefined'){gameState.wsBoard=null;gameState.wsSelected=[];gameState.wsFound=[];render();}
      break;
    }
    case 'cwdir':{
      if(typeof gameState!=='undefined'){gameState.cwDir=(gameState.cwDir==='V'?'H':'V');render();}
      break;
    }
    case 'cwdelword':{
      if(!isTeacherSession())break;
      const actId=v, idx=Number(w);
      const list=getCrosswordEntriesForActivity(actId).slice();
      if(list.length>2&&idx>=0&&idx<list.length){
        list.splice(idx,1);
        db.crosswordsByAct=db.crosswordsByAct||{};
        db.crosswordsByAct[actId]=list;
        gameState.cwLayout=null;gameState.cwCellValues={};gameState.cwChecked=false;
        save();render();
        toast('Palabra retirada y crucigrama regenerado.');
      }
      break;
    }
    case 'cwcheck':{
      if(typeof gameState!=='undefined'&&gameState.cwLayout){
        gameState.cwChecked=true;
        const lay=gameState.cwLayout;
        let allOk=lay.rows>0;
        for(let r=0;r<lay.rows;r++){
          for(let c=0;c<lay.cols;c++){
            const cell=lay.grid[r][c];
            if(!cell)continue;
            const got=normalizeSpanishWord(gameState.cwCellValues[`${r}-${c}`]||'');
            if(got!==cell.ch)allOk=false;
          }
        }
        if(allOk){
          const elapsed=typeof electroTimer!=='undefined'?electroTimer.stop():0;
          gameState.cwLastTime=elapsed;
          const ck='cw:'+(gameState.cwActId||'global');
          recordPersonalBest(ck,elapsed);
          const res=awardRewardOnce(ck,20,{countWin:true});
          if(res.awarded)toast(`¡Crucigrama técnico resuelto! +${res.xp} XP`);
        }
        render();
      }
      break;
    }
    case 'cwreset':{
      if(typeof electroTimer!=='undefined')electroTimer.stop();
      if(typeof gameState!=='undefined'){
        gameState.cwCellValues={};gameState.cwAnswers={};gameState.cwChecked=false;gameState.cwLastTime=0;
        electroTimer.start({mode:'elapsed',contextKey:'cw:'+(gameState.cwActId||'')});
        render();
      }
      break;
    }
    case 'puzzlecheck':{
      if(typeof gameState!=='undefined'){
        gameState.puzzleChecked=true;
        if(GAME_PUZZLE_PIECES.every(pz=>gameState.puzzlePicks[pz.id]===pz.part)){
          const elapsed=typeof electroTimer!=='undefined'?electroTimer.stop():0;
          recordPersonalBest('puzzle',elapsed);
          const res=awardRewardOnce('puzzle',15,{countWin:true});
          if(res.awarded)toast(`¡Tablero armado correctamente! +${res.xp} XP`);
        }
        render();
      }
      break;
    }
    case 'puzzlereset':{
      if(typeof electroTimer!=='undefined')electroTimer.stop();
      if(typeof gameState!=='undefined'){
        gameState.puzzlePicks={};gameState.puzzleChecked=false;
        electroTimer.start({mode:'elapsed',contextKey:'puzzle'});
        render();
      }
      break;
    }
    case 'gamecustomsel':{
      if(typeof gameState!=='undefined'){gameState.customHtmlId=v;render();}
      break;
    }
    case 'reflection':{
      p.reflections=p.reflections||{};
      const curActId=A[moduleId]?.id||moduleId;
      const txt=($('reflection')?.value||'').slice(0,4000);
      p.reflections[getActiveCourse()+':'+curActId]=txt;
      p.reflections[getActiveCourse()+'-'+moduleId]=txt;
      markExplored('learn',curActId);
      if(save())toast('Reflexión técnica guardada.');
      break;
    }
    case 'diagnose':{
      const el=$('diagnosis');
      const faultVal=$('fault')?.value||'none';
      if(el)el.textContent=({earth:'La ausencia de protección a tierra aumenta el riesgo de choque eléctrico ante fallas de aislamiento.',loose:'Un contacto flojo eleva la resistencia de contacto, genera calor y deterioro. Se corrige sin energía.',none:'No se representa una falla en este caso; recuerda verificar siempre con instrumentos y supervisión.'}[faultVal]||'');
      break;
    }
    case 'sound':{
      if(!$('sw')?.checked||!$('power')?.checked){toast('Activa el pulsador y la alimentación del modelo.');break;}
      try{
        const C=window.AudioContext||window.webkitAudioContext,c=new C(),o=c.createOscillator(),g=c.createGain();
        await c.resume();o.frequency.value=660;g.gain.value=.04;o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.28);o.onended=()=>c.close();
      }catch{toast('Audio no disponible en este navegador.');}
      break;
    }
    case 'quizcheck':{
      const pool=quiz?.pool||[];
      if(!quiz||!quiz.selected||quiz.checked||!pool[quiz.index])break;
      quiz.checked=true;
      const curQ=pool[quiz.index];
      quiz.answers.push(quiz.selected===curQ.correctOptionId);
      render();
      break;
    }
    case 'quiznext':{
      const pool=quiz?.pool||[];
      if(!quiz||!quiz.checked||quiz.done)break;
      if(quiz.index>=pool.length-1){
        const elapsed=typeof electroTimer!=='undefined'?electroTimer.stop():0;
        quiz.done=true;
        quiz.finalTime=elapsed;
        const curActId=A[moduleId]?.id||String(moduleId);
        markExplored('challenge',curActId);
        const hits=quiz.answers.filter(Boolean).length;
        if(hits>0){
          quiz.bestInfo=typeof recordPersonalBest==='function'?recordPersonalBest('quiz:'+curActId,elapsed):null;
          const res=typeof awardRewardOnce==='function'?awardRewardOnce('quiz:'+curActId,25):{awarded:false,xp:0};
          quiz.xpGained=res.awarded?res.xp:0;
        }
        render();
      }else{
        quiz.index++;
        quiz.selected=null;
        quiz.checked=false;
        render();
      }
      break;
    }
    case 'quizreset':{
      if(typeof electroTimer!=='undefined')electroTimer.stop();
      quiz=null;render();break;
    }
    case 'newproject':{
      const actObj=v!==undefined?resolveActivityByRef(v,getActiveCourse()):A[moduleId];
      const targetIdx=actObj?A.findIndex(x=>x.id===actObj.id):moduleId;
      editingProjectIdx=-1;
      editingProdId='';
      activeSubmissionReqId=w||'';
      const reqs=getActivitySubmissions(actObj?.id||targetIdx,getActiveCourse(),getActiveParallel());
      const targetReq=w?reqs.find(r=>r.id===w):reqs.find(r=>evaluateSubmissionStatus(r).canUpload);
      if(!isTeacherUI()){
        const st=evaluateSubmissionStatus(targetReq||reqs[0]);
        if(v!==undefined&&!st.canUpload){
          toast(`${st.label}: ${st.detail}`);
          break;
        }
      }
      if(typeof initProductionFormState==='function')initProductionFormState('',targetReq||reqs[0]);
      moduleId=targetIdx>=0?targetIdx:0;
      navigate('newproject');
      break;
    }
    case 'deleteproject':{p.projects.splice(Number(v),1);save();toast('Proyecto eliminado.');render();break;}
    case 'reviewproj':if(isTeacherSession())openReviewProjectModal(v,Number(w));break;
    case 'guide':{
      const a=A[Number(v)];
      const cap=CAPACITIES[a.capacity]?.label||'';
      download('ElectroMax-guia-'+(Number(v)+1)+'.txt',
        `${a.t}\n${a.sub}\nCapacidad priorizada: ${cap}\n\nAPRENDE\n- Propósito: ${a.challenge}\n- Ideas clave:\n  * ${a.theory.join('\n  * ')}\n- Preguntas guía:\n  * ${a.practice.join('\n  * ')}\n\nEXPERIMENTA\n- Simulador asignado: ${(SIM_CATALOG[a.simType]?.name||a.simType)}\n\nDESAFÍATE\n- Misión: ${a.task.join(' / ')}\n- Reflexión: ${a.reflect}\n- Producto sugerido: ${a.product}\n\nElectroMax · Aprende · Experimenta · Desafíate.`);
      break;
    }
    case 'csv':if(isTeacherSession())exportParticipationCSV();break;
    case 'exportall':if(isTeacherSession())download('electromax-respaldo.json',JSON.stringify(db,null,2),'application/json');break;
    case 'exportfullmedia':{
      if(!isTeacherSession())break;
      const allMedia=await ElectroMediaDB.list();
      const serialized=[];
      for(const rec of allMedia){
        let dataUrl=rec.dataUrl||'';
        if(!dataUrl&&rec.blob&&typeof blobToDataUrl==='function'){
          try{dataUrl=await blobToDataUrl(rec.blob);}catch{}
        }
        const {blob,...rest}=rec;
        serialized.push({...rest,dataUrl});
      }
      const pkg={...db,mediaRecords:serialized,exportedWithMediaAt:new Date().toISOString()};
      download('electromax-respaldo-completo.json',JSON.stringify(pkg,null,2),'application/json');
      toast(`Respaldo completo exportado (${serialized.length} archivo(s) de IndexedDB incluidos).`);
      break;
    }
    case 'exportprofile':download('electromax-portafolio.json',JSON.stringify(p,null,2),'application/json');break;
  }
}

$('menu').addEventListener('click',()=>{
  const open=$('side').classList.toggle('open');
  $('menu')?.setAttribute('aria-expanded',open?'true':'false');
});
const cm=$('closeMenu');
if(cm)cm.addEventListener('click',()=>{
  $('side').classList.remove('open');
  $('menu')?.setAttribute('aria-expanded','false');
});
const colSideBtn=$('collapseSideBtn');
if(colSideBtn)colSideBtn.addEventListener('click',()=>{
  if(!projectorMode){
    sideCollapsed=!sideCollapsed;
    try{localStorage.setItem('electromax-side-collapsed',sideCollapsed?'1':'0');}catch{}
    shell();
  }
});
if(typeof window.matchMedia==='function'){
  const mq=window.matchMedia('(max-width: 820px)');
  const onBpChange=()=>{
    $('side')?.classList.remove('open');
    $('menu')?.setAttribute('aria-expanded','false');
    if(currentSession)shell();
  };
  if(mq.addEventListener)mq.addEventListener('change',onBpChange);
  else if(mq.addListener)mq.addListener(onBpChange);
}
const umBtn=$('userMenuBtn');
if(umBtn)umBtn.addEventListener('click',e=>{e.stopPropagation();toggleUserMenu();});

document.addEventListener('toggle',e=>{
  if(e.target.classList&&e.target.classList.contains('nav-cat')&&e.target.dataset.cat){
    openTeacherCats[e.target.dataset.cat]=!!e.target.open;
  }
},true);

// Barra de herramientas de texto enriquecido sin requerir HTML manual
document.addEventListener('click',e=>{
  if(window.innerWidth<=820&&$('side').classList.contains('open')&&!e.target.closest('#side')&&!e.target.closest('#menu')){
    $('side').classList.remove('open');
    $('menu')?.setAttribute('aria-expanded','false');
  }
  if(!e.target.closest('#userMenuWrap'))closeUserMenu();
  if(!e.target.closest('#notifWrap')&&typeof toggleNotifMenu==='function')toggleNotifMenu(true);
  const rteBtn=e.target.closest('[data-rte]');
  if(rteBtn){
    const surf=$(rteBtn.dataset.rte);
    const cmd=rteBtn.dataset.cmd;
    if(surf){
      surf.focus();
      if(cmd==='createLink'){
        const raw=window.prompt('Ingresa la URL segura (https://...):','https://');
        if(raw&&isSafeHttpUrl(raw))document.execCommand('createLink',false,raw);
        else if(raw)toast('URL no válida. Usa http:// o https://');
      }else if(cmd==='insertImage'){
        const raw=window.prompt('Ingresa la URL segura de la imagen (https://...):','https://');
        if(raw&&isSafeHttpUrl(raw)){
          document.execCommand('insertHTML',false,`<img src="${esc(raw)}" alt="Imagen educativa" style="max-width:100%;border-radius:8px;">`);
        }else if(raw){
          toast('URL de imagen no válida.');
        }
      }else if(cmd==='insertFormula'){
        const expr=window.prompt('Ingresa la fórmula o expresión técnica (ej. V = I × R):','V = I × R');
        if(expr&&expr.trim()){
          document.execCommand('insertHTML',false,`<span class="math-chip">${esc(expr.trim())}</span>&nbsp;`);
        }
      }else if(cmd==='insertTable'){
        const tbl='<table><thead><tr><th>Concepto</th><th>Descripción</th></tr></thead><tbody><tr><td>Dato 1</td><td>Valor</td></tr></tbody></table><p></p>';
        document.execCommand('insertHTML',false,tbl);
      }else{
        document.execCommand(cmd,false,rteBtn.dataset.val||null);
      }
    }
    return;
  }
  const part=e.target.closest('[data-ardtip]');
  if(part){ardState.tipPart=(ardState.tipPart===part.dataset.ardtip)?null:part.dataset.ardtip;ardRenderAll();return;}
  const b=e.target.closest('[data-act]');
  if(b&&!b.disabled){
    if(b.closest('#userDropdown'))closeUserMenu();
    handle(b.dataset.act);
  }
});

// Arrastre 3D en Canvas y reordenamiento accesible (Pointer Events + moveBefore fallback)
let dragReorderState=null;
let canvasDragState=null;

document.addEventListener('pointerdown',e=>{
  if(e.button!==0&&e.pointerType==='mouse')return;
  if(e.target.id==='model3dCanvas'){
    canvasDragState={pid:e.pointerId,lastX:e.clientX,lastY:e.clientY};
    e.target.style.cursor='grabbing';
    return;
  }
  const handleEl=e.target.closest('.drag-handle');
  if(!handleEl||!isTeacherSession())return;
  const kind=handleEl.dataset.dragKind;
  const item=handleEl.closest('[data-reorder-item]');
  const container=handleEl.closest('[data-reorder-list]');
  if(!item||!container)return;
  e.preventDefault();
  dragReorderState={
    pointerId:e.pointerId,
    kind,
    item,
    container,
    handleEl,
    itemId:handleEl.dataset.dragId,
    startY:e.clientY,
    targetRef:null
  };
  try{handleEl.setPointerCapture(e.pointerId);}catch{}
  item.classList.add('is-dragging');
  document.documentElement.classList.add('is-reordering');
});

document.addEventListener('pointermove',e=>{
  if(canvasDragState&&e.pointerId===canvasDragState.pid&&typeof model3dState!=='undefined'){
    const dx=e.clientX-canvasDragState.lastX;
    const dy=e.clientY-canvasDragState.lastY;
    canvasDragState.lastX=e.clientX;canvasDragState.lastY=e.clientY;
    model3dState.yaw+=dx*0.012;
    model3dState.pitch=Math.max(-1.2,Math.min(1.2,model3dState.pitch+dy*0.012));
    if(typeof drawModel3DCanvas==='function')drawModel3DCanvas();
    return;
  }
  if(!dragReorderState||e.pointerId!==dragReorderState.pointerId)return;
  const {container,item,startY}=dragReorderState;
  const dy=e.clientY-startY;
  item.style.translate=`0 ${dy}px`;
  const siblings=[...container.querySelectorAll('[data-reorder-item]')];
  let ref=null;
  for(const sib of siblings){
    if(sib===item)continue;
    const r=sib.getBoundingClientRect();
    const mid=r.top+r.height/2;
    if(e.clientY<mid){ref=sib;break;}
  }
  dragReorderState.targetRef=ref;
  siblings.forEach(s=>s.classList.remove('drop-before-hint'));
  if(ref)ref.classList.add('drop-before-hint');
});

function cleanupDragReorder(cancel=false){
  if(!dragReorderState)return;
  const {item,container,kind,targetRef,pointerId,handleEl}=dragReorderState;
  item.style.translate='';
  item.classList.remove('is-dragging');
  document.documentElement.classList.remove('is-reordering');
  container.querySelectorAll('.drop-before-hint').forEach(s=>s.classList.remove('drop-before-hint'));
  try{if(handleEl.hasPointerCapture?.(pointerId))handleEl.releasePointerCapture(pointerId);}catch{}

  if(!cancel&&targetRef!==item&&targetRef!==item.nextElementSibling){
    if('moveBefore' in Element.prototype){
      try{container.moveBefore(item,targetRef);}catch{targetRef?targetRef.before(item):container.append(item);}
    }else{
      targetRef?targetRef.before(item):container.append(item);
    }
    if(kind==='activity'){
      const newOrder=[...container.querySelectorAll('[data-act-id]')].map(el=>el.dataset.actId);
      const c=getActiveCourse();
      const all=db.activitiesByCourse[c]||[];
      const archived=all.filter(a=>a.archived);
      const reordered=newOrder.map(id=>all.find(a=>a.id===id)).filter(Boolean);
      db.activitiesByCourse[c]=[...reordered,...archived];
      save();render();toast('Actividades reordenadas.');
    }else if(kind==='block'){
      const newOrder=[...container.querySelectorAll('[data-blk-id]')].map(el=>el.dataset.blkId);
      const sel=getSelectedEditorActivity();
      const sec=editorState.section||'aprende';
      if(sel?.blocks?.[sec]){
        sel.blocks[sec]=newOrder.map(id=>sel.blocks[sec].find(b=>b.id===id)).filter(Boolean);
        save();render();toast('Bloques reordenados.');
      }
    }
  }
  dragReorderState=null;
}

document.addEventListener('pointerup',e=>{
  if(canvasDragState&&e.pointerId===canvasDragState.pid){
    const c=$('model3dCanvas');if(c)c.style.cursor='grab';
    canvasDragState=null;
  }
  if(dragReorderState&&e.pointerId===dragReorderState.pointerId)cleanupDragReorder(false);
});
document.addEventListener('pointercancel',e=>{
  canvasDragState=null;
  if(dragReorderState&&e.pointerId===dragReorderState.pointerId)cleanupDragReorder(true);
});

document.addEventListener('keydown',e=>{
  const dd=$('userDropdown');
  if(e.key==='Escape'){
    if(dragReorderState){cleanupDragReorder(true);return;}
    if(projectorMode){projectorMode=false;shell();return;}
    $('side').classList.remove('open');
    if(dd&&!dd.classList.contains('hidden')){
      closeUserMenu();
      $('userMenuBtn')?.focus();
    }
    return;
  }
  if(e.target.dataset&&e.target.dataset.cwcell&&typeof gameState!=='undefined'){
    const r=Number(e.target.dataset.r), c=Number(e.target.dataset.c);
    const focusCell=(nr,nc)=>{
      const el=document.querySelector(`[data-cwcell="${nr}-${nc}"]`);
      if(el){el.focus();el.select();return true;}
      return false;
    };
    if(e.key==='ArrowRight'){e.preventDefault();gameState.cwDir='H';focusCell(r,c+1);return;}
    if(e.key==='ArrowLeft'){e.preventDefault();gameState.cwDir='H';focusCell(r,c-1);return;}
    if(e.key==='ArrowDown'){e.preventDefault();gameState.cwDir='V';focusCell(r+1,c);return;}
    if(e.key==='ArrowUp'){e.preventDefault();gameState.cwDir='V';focusCell(r-1,c);return;}
    if(e.key==='Backspace'&&!e.target.value){
      e.preventDefault();
      const pr=gameState.cwDir==='V'?r-1:r;
      const pc=gameState.cwDir==='H'?c-1:c;
      const prevEl=document.querySelector(`[data-cwcell="${pr}-${pc}"]`);
      if(prevEl){
        prevEl.value='';
        gameState.cwCellValues[`${pr}-${pc}`]='';
        prevEl.focus();
      }
      return;
    }
  }
  if(e.target.closest('#userMenuWrap')&&(e.key==='ArrowDown'||e.key==='ArrowUp')){
    if(!dd)return;
    e.preventDefault();
    if(dd.classList.contains('hidden'))toggleUserMenu();
    const items=[...dd.querySelectorAll('[role="menuitem"]')];
    if(!items.length)return;
    const idx=items.indexOf(document.activeElement);
    const next=e.key==='ArrowDown'?(idx+1)%items.length:(idx-1+items.length)%items.length;
    items[next].focus();
  }
});
$('theme').addEventListener('click',()=>{db.theme=db.theme==='light'?'dark':'light';save();shell();});
$('role').addEventListener('click',()=>handle('role'));
const amClose=$('appModalClose');if(amClose)amClose.addEventListener('click',closeModal);
const amDlg=$('appModal');
if(amDlg&&!('closedBy' in HTMLDialogElement.prototype)){
  let pressedOutside=false;
  const outside=(e,d)=>{const r=d.getBoundingClientRect();return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom;};
  amDlg.addEventListener('pointerdown',e=>{pressedOutside=outside(e,amDlg);});
  amDlg.addEventListener('pointerup',e=>{if(pressedOutside&&outside(e,amDlg))closeModal();});
}

const lf=$('loginForm');
if(lf)lf.addEventListener('submit',e=>{e.preventDefault();login($('loginUser').value,$('loginPass').value);});
const tlp=$('toggleLoginPass');
if(tlp)tlp.addEventListener('click',()=>{
  const inp=$('loginPass');if(!inp)return;
  const show=inp.type==='password';
  inp.type=show?'text':'password';
  tlp.setAttribute('aria-label',show?'Ocultar contraseña':'Mostrar contraseña');
  tlp.innerHTML=show?'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>':'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
});

const isf=$('initialSetupForm');
if(isf)isf.addEventListener('submit',e=>{
  e.preventDefault();
  completeInitialSetup($('setupUser')?.value,$('setupName')?.value,$('setupPass')?.value,$('setupPassConfirm')?.value);
});

document.addEventListener('input',e=>{
  const t=e.target;
  if(t.matches('[data-sim]'))updateSim();
  if(t.dataset.calcInput&&typeof updateCalculatorLive==='function')updateCalculatorLive(t.dataset.calcInput);
  if(t.id==='calcSearchInput'&&typeof calcState!=='undefined'){calcState.search=t.value;render();const el=$('calcSearchInput');if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length);}}
  if(t.id==='actSearch'){search=t.value;render();const el=$('actSearch');if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length);}}
  if(t.id==='labSearch'&&typeof labSearch!=='undefined'){labSearch=t.value;render();const el=$('labSearch');if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length);}}
  if(t.id==='glossarySearch'){search=t.value;render();const el=$('glossarySearch');if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length);}}
  if(t.id==='mediaSearch'&&typeof mediaUiState!=='undefined'){mediaUiState.search=t.value;render();const el=$('mediaSearch');if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length);}}
  if(t.id==='brandLogoSize'){const out=$('brandLogoSizeOut');if(out)out.textContent=t.value;document.documentElement?.style?.setProperty('--logo-size',t.value+'px');}
  if(t.id==='libsearch'&&typeof libUiState!=='undefined'){libUiState.search=t.value;render();const el=$('libsearch');if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length);}}
  if(t.dataset.cw&&typeof gameState!=='undefined'){gameState.cwAnswers[t.dataset.cw]=t.value;gameState.cwChecked=false;}
  if(t.dataset.cwcell&&typeof gameState!=='undefined'){
    const clean=normalizeSpanishWord(t.value).slice(-1);
    t.value=clean;
    gameState.cwCellValues[t.dataset.cwcell]=clean;
    gameState.cwChecked=false;
    if(clean){
      const r=Number(t.dataset.r), c=Number(t.dataset.c);
      const nr=gameState.cwDir==='V'?r+1:r;
      const nc=gameState.cwDir==='H'?c+1:c;
      const nxt=document.querySelector(`[data-cwcell="${nr}-${nc}"]`)
        || document.querySelector(`[data-cwcell="${r}-${c+1}"]`)
        || document.querySelector(`[data-cwcell="${r+1}-${c}"]`);
      if(nxt){nxt.focus();nxt.select();}
    }
  }
  if(t.id==='stSearch'){studentSearch=t.value;render();const el=$('stSearch');if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length);}}
  if(t.id==='tagMemberSearch'&&typeof prodFormState!=='undefined'){prodFormState.memberSearch=t.value;preserveProjectFormAndRender('tagMemberSearch');}
  if(t.id==='ardDelayRange'){
    ardState.delayMs=Number(t.value)||1000;
    if(ardState.running){ardStop();ardToggleRun();}else{ardRenderAll();}
  }
  if(t.dataset.attnote&&isTeacherSession()){
    const pid=t.dataset.attnote;
    const gKey=`${attCourse}-${attParallel}`;
    const dayObj=getAttendanceDay(gKey,attDate);
    const prev=dayObj.records[pid]||{status:'P',method:'manual'};
    dayObj.records[pid]={...prev,note:t.value.slice(0,160),updatedAt:new Date().toISOString()};
    save();
  }
});

// Subida reutilizable a IndexedDB con progreso y metadatos completos
async function storeUploadedMediaFiles(files, meta = {}) {
  const list = Array.from(files || []);
  const created = [];
  if (!list.length) return created;
  if (typeof mediaUiState !== 'undefined') {
    mediaUiState.uploadPct = 10;
    mediaUiState.uploadLabel = 'Preparando carga...';
  }
  for (let idx = 0; idx < list.length; idx++) {
    const file = list[idx];
    const checkRes = classifyMediaFile(file);
    if (!checkRes.ok) {
      toast(`${file.name}: ${checkRes.error}`);
      continue;
    }
    try {
      let blobToStore = file;
      let dataUrl = '';
      if (checkRes.ext === 'svg' || checkRes.mime === 'image/svg+xml') {
        const rawSvg = await readFileAsText(file);
        const cleanSvg = sanitizeSvgText(rawSvg);
        blobToStore = new Blob([cleanSvg], { type: 'image/svg+xml' });
        dataUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(cleanSvg);
      }
      const rec = {
        id: makeUniqueId('med'),
        title: (meta.title || '').trim() || file.name,
        name: file.name,
        desc: (meta.desc || '').trim(),
        kind: checkRes.kind,
        ext: checkRes.ext,
        mime: checkRes.mime,
        size: file.size,
        course: meta.course || 'all',
        topic: (meta.topic || '').trim(),
        activityId: meta.activityId || '',
        section: meta.section || 'library',
        published: meta.published !== false,
        allowDownload: meta.allowDownload !== false,
        blob: blobToStore,
        dataUrl,
        createdAt: new Date().toISOString()
      };
      await ElectroMediaDB.put(rec);
      created.push(rec);
      if (typeof mediaUiState !== 'undefined') {
        mediaUiState.uploadPct = Math.round(((idx + 1) / list.length) * 100);
        mediaUiState.uploadLabel = `Cargado ${idx + 1} de ${list.length}: ${file.name}`;
      }
    } catch (err) {
      toast(`${file.name}: ${err.message || 'No se pudo almacenar el archivo.'}`);
    }
  }
  await refreshMediaList(false);
  if (typeof mediaUiState !== 'undefined') {
    setTimeout(() => { mediaUiState.uploadPct = 0; mediaUiState.uploadLabel = ''; }, 900);
  }
  return created;
}

function inferBlockTypeForUploadedRec(rec, sugBlockType, resKind) {
  if (!rec) return sugBlockType || 'file';
  if (['image', 'infographic', 'diagram', 'pdf', 'presentation', 'book', 'video', 'audio', 'spreadsheet'].includes(sugBlockType)) {
    // Si el docente eligió explícitamente infografía, esquema o libro, respeta su elección; solo adapta si subió un formato incompatible a "guía" o "archivo"
    if (resKind === 'guia' || resKind === 'file' || resKind === 'general_ref') {
      if (rec.kind === 'image') return 'image';
      if (rec.kind === 'video') return 'video';
      if (rec.kind === 'audio') return 'audio';
      if (rec.kind === 'spreadsheet') return 'spreadsheet';
      if (rec.kind === 'presentation') return 'presentation';
      if (rec.kind === 'pdf') return 'pdf';
      return 'file';
    }
    return sugBlockType;
  }
  if (sugBlockType === 'file') {
    if (rec.kind === 'pdf') return 'pdf';
    if (rec.kind === 'image') return 'image';
    if (rec.kind === 'spreadsheet') return 'spreadsheet';
    if (rec.kind === 'video') return 'video';
    if (rec.kind === 'audio') return 'audio';
    if (rec.kind === 'presentation') return 'presentation';
  }
  return sugBlockType || 'file';
}

// Lógica única compartida de publicación y vinculación automática (Gestión docente y subida directa)
async function publishEducationalMaterial(opts = {}) {
  if (!isTeacherSession()) return { ok: false, error: 'Solo el docente puede publicar materiales.' };
  const crs = COURSES[opts.course] ? opts.course : getActiveCourse();
  const resKind = opts.resKind || opts.blockType || 'pdf';
  const sug = typeof getSuggestedSectionForResource === 'function'
    ? getSuggestedSectionForResource(resKind)
    : { id: resKind, blockType: resKind, defaultSection: 'aprende', libCat: 'doc', defaultRefId: '' };
  const sec = opts.section || sug.defaultSection || 'aprende';
  const targetParallels = Array.isArray(opts.parallels) ? opts.parallels : [];
  const rawTitle = String(opts.title || '').trim();
  const desc = String(opts.desc || '').trim();
  const rawUrl = String(opts.url || '').trim();
  const safeUrl = isSafeHttpUrl(rawUrl) ? rawUrl : '';
  const allowDownload = opts.allowDownload !== false;
  const published = opts.published !== false;
  const addToLibrary = Boolean(opts.addToLibrary);
  const thumbMediaId = opts.thumbMediaId || '';
  const refId = opts.refId || sug.defaultRefId || '';
  const files = Array.isArray(opts.files) ? opts.files.filter(Boolean) : [];
  let countAdded = 0;
  let destSummary = '';
  let notifAct = 'nav:library';
  let actLabel = '';

  let targetAct = null;
  let actIdx = -1;
  if (['aprende', 'experimenta', 'desafiate'].includes(sec)) {
    const actsList = getCourseActivities(crs, false);
    actIdx = actsList.findIndex(x => x.id === opts.activityId);
    targetAct = actIdx >= 0 ? actsList[actIdx] : actsList[0];
    if (!targetAct) return { ok: false, error: 'No se encontró la actividad destino.' };
    ensureActivityBlocks(targetAct);
    destSummary = `Actividad ${String(Math.max(0, actIdx) + 1).padStart(2, '0')} · ${targetAct.t} (${sec.toUpperCase()})`;
    actLabel = `${COURSES[crs]?.short || crs} · ${targetAct.t}`;
    notifAct = `module:${Math.max(0, actIdx)}`;
  } else if (sec === 'lab') {
    destSummary = 'Laboratorio virtual';
    notifAct = 'nav:lab';
  } else {
    destSummary = 'Biblioteca digital';
    notifAct = 'nav:library';
  }

  const pushOneEntry = (entryTitle, entryType, entryMediaId, entryHtmlContent, entryAnalysis) => {
    if (targetAct) {
      targetAct.blocks[sec].push({
        id: makeUniqueId('blk'),
        type: entryType,
        title: entryTitle,
        text: desc,
        html: entryType === 'richtext'
          ? (typeof sanitizeRichHtml === 'function' ? sanitizeRichHtml(`<p>${esc(desc || entryTitle)}</p>`) : `<p>${esc(desc || entryTitle)}</p>`)
          : (entryType === 'table' ? '<table><thead><tr><th>Parámetro</th><th>Valor</th></tr></thead><tbody><tr><td>Dato</td><td>Valor</td></tr></tbody></table>' : ''),
        mediaId: entryMediaId || '',
        thumbMediaId,
        refId,
        url: safeUrl,
        htmlContent: entryHtmlContent || '',
        analysis: entryAnalysis || null,
        parallels: targetParallels,
        allowDownload,
        published,
        align: 'left',
        size: 'full',
        layout: 'stack',
        hidden: false
      });
    } else if (sec === 'lab') {
      db.customModules = Array.isArray(db.customModules) ? db.customModules : [];
      if (entryHtmlContent || safeUrl) {
        const modKind = resKind === 'html_game' ? 'game' : 'sim';
        db.customModules.push({
          id: makeUniqueId('cmod'),
          title: entryTitle,
          kind: modKind,
          theme: 'fundamentos',
          catLabel: modKind === 'game' ? 'Juego HTML' : 'Módulo HTML',
          height: 460,
          size: 'full',
          responsive: true,
          desc,
          htmlContent: entryHtmlContent || '',
          analysis: entryAnalysis || null,
          url: safeUrl
        });
      } else if (entryMediaId) {
        db.libraryItems = Array.isArray(db.libraryItems) ? db.libraryItems : [];
        db.libraryItems.push({
          id: makeUniqueId('lib'),
          title: entryTitle,
          category: sug.libCat || 'doc',
          course: crs,
          parallels: targetParallels,
          desc,
          topic: 'Laboratorio',
          mediaId: entryMediaId,
          thumbMediaId,
          url: safeUrl,
          allowDownload,
          published,
          createdAt: new Date().toISOString()
        });
      }
    }

    if (sec === 'library' || (addToLibrary && sec !== 'lab')) {
      db.libraryItems = Array.isArray(db.libraryItems) ? db.libraryItems : [];
      db.libraryItems.push({
        id: makeUniqueId('lib'),
        title: entryTitle,
        category: sug.libCat || 'doc',
        course: crs,
        parallels: targetParallels,
        desc,
        topic: COURSES[crs]?.short || 'Material',
        mediaId: entryMediaId || '',
        thumbMediaId,
        url: safeUrl,
        allowDownload,
        published,
        createdAt: new Date().toISOString()
      });
    }
    countAdded++;
  };

  if (files.length > 0) {
    for (let idx = 0; idx < files.length; idx++) {
      const f = files[idx];
      const baseName = String(f.name || 'Recurso').replace(/\.[^.]+$/, '');
      const itemTitle = rawTitle
        ? (files.length > 1 ? `${rawTitle} · ${baseName}` : rawTitle)
        : baseName;
      const ext = (String(f.name || '').split('.').pop() || '').toLowerCase();
      if (ext === 'html' || ext === 'htm') {
        try {
          const modRes = await readCustomHtmlModuleFile(f);
          pushOneEntry(itemTitle, 'html_embed', '', modRes.html, modRes.analysis);
        } catch (err) {
          toast(`${f.name}: ${err.message || 'No se pudo leer el archivo HTML.'}`);
        }
      } else {
        const saved = await storeUploadedMediaFiles([f], {
          title: itemTitle,
          desc,
          course: crs,
          topic: resKind,
          activityId: targetAct?.id || '',
          section: sec,
          allowDownload,
          published
        });
        if (saved[0]) {
          const effType = inferBlockTypeForUploadedRec(saved[0], sug.blockType, resKind);
          pushOneEntry(itemTitle, effType, saved[0].id, '', null);
        }
      }
    }
  } else {
    const noFileNeeded = ['simulator', 'calculator', 'game', 'crossword', 'wordsearch', 'quiz_bank', 'challenge', 'richtext', 'table', 'formula', 'project_access'].includes(resKind);
    const entryTitle = rawTitle || sug.label || 'Material educativo';
    if (!opts.mediaId && !safeUrl && !noFileNeeded) {
      return { ok: false, error: 'Adjunta uno o varios archivos, selecciona uno de IndexedDB o ingresa una URL segura (https://).' };
    }
    const existingRec = opts.mediaId && typeof mediaUiState !== 'undefined'
      ? mediaUiState.records.find(r => r.id === opts.mediaId)
      : null;
    const effType = existingRec ? inferBlockTypeForUploadedRec(existingRec, sug.blockType, resKind) : sug.blockType;
    pushOneEntry(entryTitle, effType, opts.mediaId || '', '', null);
  }

  if (countAdded > 0 && published) {
    db.resourceAnnouncements = Array.isArray(db.resourceAnnouncements) ? db.resourceAnnouncements : [];
    db.resourceAnnouncements.push({
      id: makeUniqueId('rnot'),
      title: rawTitle || (files[0]?.name || sug.label),
      course: crs,
      parallels: targetParallels,
      actLabel,
      act: notifAct,
      createdAt: new Date().toISOString()
    });
    if (db.resourceAnnouncements.length > 20) db.resourceAnnouncements = db.resourceAnnouncements.slice(-20);
  }

  if (countAdded > 0) {
    save();
    syncCourse();
    render();
  }
  return { ok: countAdded > 0, count: countAdded, targetSec: sec, actId: targetAct?.id || '', destSummary };
}

document.addEventListener('change',async e=>{
  const t=e.target;
  if(t.name==='quiz'&&quiz&&!quiz.checked){quiz.selected=t.value;const b=document.querySelector('[data-act="quizcheck"]');if(b)b.disabled=false;}
  if(t.dataset.calcInput&&typeof updateCalculatorLive==='function')updateCalculatorLive(t.dataset.calcInput);
  if(t.id==='pselect'){reviewStudentProfileId=t.value;render();}
  if(t.id==='projectfilter'){projectFilter=t.value;render();}
  if(t.id==='stFilterCourse'){studentFilterCourse=t.value;render();}
  if(t.id==='stFilterParallel'){studentFilterParallel=t.value;render();}
  if(t.id==='attCourseSel'){attCourse=t.value;render();}
  if(t.id==='attParallelSel'){attParallel=t.value;render();}
  if(t.id==='attDateInput'&&t.value){attDate=t.value;render();}
  if(t.id==='pjAdminCourse'){projectAdminCourse=t.value;render();}
  if(t.id==='pjAdminParallel'){projectAdminParallel=t.value;render();}
  if(t.id==='pjAdminStatus'){projectAdminStatus=t.value;render();}
  if(t.id==='paCourse'&&typeof prodAdminState!=='undefined'){prodAdminState.course=t.value;prodAdminState.activityId='';render();}
  if(t.id==='paParallel'&&typeof prodAdminState!=='undefined'){prodAdminState.parallel=t.value;render();}
  if(t.id==='paActivity'&&typeof prodAdminState!=='undefined'){prodAdminState.activityId=t.value;render();}
  if(t.id==='paStudentSelect'&&typeof prodAdminState!=='undefined'){prodAdminState.studentProfileId=t.value;render();}
  if(t.id==='mediaFilterKind'&&typeof mediaUiState!=='undefined'){mediaUiState.kind=t.value;render();}
  if(t.id==='mediaFilterCourse'&&typeof mediaUiState!=='undefined'){mediaUiState.course=t.value;render();}
  if(t.id==='libCourseFilter'&&typeof libUiState!=='undefined'){libUiState.course=t.value;render();}
  if(t.dataset.puzzle&&typeof gameState!=='undefined'){gameState.puzzlePicks[t.dataset.puzzle]=t.value;}
  if(t.matches('[data-sim]'))updateSim();

  // Carga de archivo HTML aislado para módulo de Laboratorio
  if(t.id==='cmHtmlFile'){
    if(!isTeacherSession())return;
    const file=t.files[0];if(!file)return;
    try{
      labUiState.draftHtmlMod=await readCustomHtmlModuleFile(file);
      render();
      toast('Módulo HTML cargado para vista previa aislada.');
    }catch(err){
      toast(err.message||'No se pudo leer el archivo HTML.');
    }
    return;
  }

  // Carga de imagen para tarjeta de simulador en Laboratorio
  if(t.dataset.labimg){
    if(!isTeacherSession())return;
    const file=t.files[0];if(!file)return;
    const saved=await storeUploadedMediaFiles([file],{
      title:file.name,
      course:getActiveCourse(),
      topic:'Laboratorio',
      section:'lab',
      allowDownload:true,
      published:true
    });
    if(saved[0]&&saved[0].kind==='image'){
      const [modeKind,modeId]=String(t.dataset.labimg).split(':');
      if(modeKind==='native'&&modeId){
        db.nativeLabOverrides=db.nativeLabOverrides||{};
        db.nativeLabOverrides[modeId]={...(db.nativeLabOverrides[modeId]||{}),thumbMediaId:saved[0].id};
        save();
        toast('Imagen actualizada en el simulador.');
      }else{
        labUiState.draftThumbMediaId=saved[0].id;
        toast('Imagen lista para guardar con el módulo.');
      }
      render();
    }else if(saved[0]){
      toast('Selecciona una imagen válida (JPG, PNG, WebP o SVG).');
    }
    t.value='';
    return;
  }

  // Carga directa de archivo multimedia desde editor de bloque
  if(t.dataset.blkfile){
    if(!isTeacherSession())return;
    const file=t.files[0];if(!file)return;
    const checkRes=classifyMediaFile(file);
    if(!checkRes.ok){toast(checkRes.error);t.value='';return;}
    const [actId,sec,blkId]=String(t.dataset.blkfile).split(':');
    const actObj=resolveActivityByRef(actId,getActiveCourse());
    const blk=actObj?.blocks?.[sec]?.find(b=>b.id===blkId);
    if(!blk)return;
    try{
      let blobToStore=file, dataUrl='';
      if(checkRes.ext==='svg'||checkRes.mime==='image/svg+xml'){
        const cleanSvg=sanitizeSvgText(await readFileAsText(file));
        blobToStore=new Blob([cleanSvg],{type:'image/svg+xml'});
        dataUrl='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(cleanSvg);
      }
      const medId=makeUniqueId('med');
      await ElectroMediaDB.put({
        id:medId,name:file.name,kind:checkRes.kind,ext:checkRes.ext,mime:checkRes.mime,
        size:file.size,course:getActiveCourse(),topic:actObj.t,activityId:actObj.id,
        blob:blobToStore,dataUrl,createdAt:new Date().toISOString()
      });
      blk.mediaId=medId;
      await refreshMediaList(false);
      save();render();
      toast('Archivo subido y vinculado al bloque.');
    }catch(err){toast(err.message||'No se pudo subir el archivo.');}
    return;
  }

  // Carga directa de archivo HTML autónomo dentro de bloque html_embed
  if(t.dataset.blkhtml){
    if(!isTeacherSession())return;
    const file=t.files[0];if(!file)return;
    const [actId,sec,blkId]=String(t.dataset.blkhtml).split(':');
    const actObj=resolveActivityByRef(actId,getActiveCourse());
    const blk=actObj?.blocks?.[sec]?.find(b=>b.id===blkId);
    if(!blk)return;
    try{
      const res=await readCustomHtmlModuleFile(file);
      blk.htmlContent=res.html;
      blk.analysis=res.analysis;
      blk.refId='';
      save();render();
      toast('Módulo HTML autónomo vinculado en entorno sandbox.');
    }catch(err){toast(err.message||'No se pudo cargar el HTML.');}
    return;
  }

  // Carga de archivos a Biblioteca multimedia central en IndexedDB
  if(t.id==='mediaFileInput'){
    if(!isTeacherSession()){toast('Solo el docente puede cargar archivos.');return;}
    const files=Array.from(t.files||[]);
    if(!files.length)return;
    const saved=await storeUploadedMediaFiles(files,{
      title:$('mediaTitle')?.value||'',
      desc:$('mediaDesc')?.value||'',
      course:$('mediaCourse')?.value||'all',
      topic:$('mediaTopic')?.value||'',
      activityId:$('mediaActLink')?.value||'',
      section:$('mediaSection')?.value||'library',
      allowDownload:$('mediaAllowDownload')?$('mediaAllowDownload').checked:true,
      published:$('mediaPublished')?$('mediaPublished').checked:true
    });
    t.value='';
    render();
    if(saved.length>0)toast(`${saved.length} archivo(s) almacenado(s) en la Biblioteca multimedia (IndexedDB).`);
    return;
  }

  // Subida directa de imagen de portada de actividad
  if(t.dataset.actcover){
    if(!isTeacherSession())return;
    const file=t.files[0];if(!file)return;
    const saved=await storeUploadedMediaFiles([file],{
      title:`Portada · ${A.find(x=>x.id===t.dataset.actcover)?.t||'Actividad'}`,
      course:getActiveCourse(),
      topic:'Portada',
      activityId:t.dataset.actcover,
      section:'aprende',
      allowDownload:false,
      published:true
    });
    if(saved[0]&&saved[0].kind==='image'){
      if(typeof editorState!=='undefined')editorState.coverDraftId=saved[0].id;
      const actObj=resolveActivityByRef(t.dataset.actcover,getActiveCourse());
      if(actObj)actObj.coverMediaId=saved[0].id;
      save();render();
      toast('Portada subida con vista previa lista. Guarda cambios para confirmar.');
    }else if(saved[0]){
      toast('Selecciona una imagen válida (JPG, PNG, WebP o SVG) como portada.');
    }
    t.value='';
    return;
  }

  if(t.id==='ea_coverMedia'){
    if(!isTeacherSession())return;
    if(typeof editorState!=='undefined')editorState.coverDraftId=t.value||'';
    render();
    return;
  }

  // Subida rápida directa dentro del apartado de la actividad usando la lógica única de publicación
  if(t.dataset.blkdirectup){
    if(!isTeacherSession())return;
    const [actId,sec]=String(t.dataset.blkdirectup).split(':');
    const files=Array.from(t.files||[]);
    if(!files.length)return;
    const res=await publishEducationalMaterial({
      course:getActiveCourse(),
      parallels:[],
      activityId:actId,
      section:sec,
      resKind:sec==='experimenta'?'html_sim':(sec==='desafiate'?'html_game':'guia'),
      files,
      allowDownload:true,
      published:true,
      addToLibrary:false
    });
    t.value='';
    if(res.ok)toast(`${res.count} material(es) añadido(s) automáticamente a ${sec.toUpperCase()}.`);
    else if(res.error)toast(res.error);
    return;
  }

  // Sincronización de controles del tab "Agregar material" (clasificación automática + ajuste manual)
  if(t.id==='rhCourse'||t.id==='rhSection'||t.id==='rhAllParallels'||t.classList.contains('rh-par-chk')||t.id==='rhType'||t.id==='rhRefId'||t.id==='rhMedia'||t.id==='rhThumbMedia'||t.id==='rhPublished'||t.id==='rhAllowDl'||t.id==='rhAddLib'||t.id==='rhActivity'){
    if(typeof resourceHubState!=='undefined'){
      if(t.id==='rhCourse'){resourceHubState.course=t.value;resourceHubState.actId='';}
      if(t.id==='rhSection'){resourceHubState.section=t.value;resourceHubState.manualSection=true;}
      if(t.id==='rhActivity')resourceHubState.actId=t.value;
      if(t.id==='rhAllParallels')resourceHubState.allParallels=Boolean(t.checked);
      if(t.classList.contains('rh-par-chk')){
        const checked=[...document.querySelectorAll('.rh-par-chk:checked')].map(c=>c.value);
        resourceHubState.parallels=checked.length?checked:['A'];
      }
      if(t.id==='rhType'){
        resourceHubState.resKind=t.value;
        const sug=typeof getSuggestedSectionForResource==='function'?getSuggestedSectionForResource(t.value):{defaultSection:'aprende',blockType:t.value,defaultRefId:''};
        resourceHubState.section=sug.defaultSection;
        resourceHubState.blockType=sug.blockType;
        resourceHubState.manualSection=false;
        resourceHubState.refId=sug.defaultRefId||'';
      }
      if(t.id==='rhRefId')resourceHubState.refId=t.value;
      if(t.id==='rhMedia')resourceHubState.mediaId=t.value;
      if(t.id==='rhThumbMedia')resourceHubState.thumbMediaId=t.value;
      if(t.id==='rhPublished')resourceHubState.published=(t.value==='published');
      if(t.id==='rhAllowDl')resourceHubState.allowDownload=Boolean(t.checked);
      if(t.id==='rhAddLib')resourceHubState.addToLibrary=Boolean(t.checked);
      render();
    }
    return;
  }

  if(t.id==='rhFile'){
    if(!isTeacherSession())return;
    const files=Array.from(t.files||[]);
    if(files.length&&typeof resourceHubState!=='undefined'){
      resourceHubState.draftFiles=files.map(f=>({name:f.name,size:f.size,file:f}));
      resourceHubState.draftUpload=resourceHubState.draftFiles[0];
      if(files.length===1&&!($('rhTitle')?.value||'').trim()){
        resourceHubState.title=files[0].name.replace(/\.[^.]+$/,'');
      }
      render();
      toast(`${files.length} archivo(s) listos para publicar.`);
    }
    return;
  }

  // Adaptación inteligente de logotipos con vista previa
  if(t.dataset.logoslot){
    if(!isTeacherSession()){toast('Solo el docente administrador puede modificar logotipos.');return;}
    const file=t.files[0];if(!file)return;
    const trimOpt=Boolean($('brandTrimAlpha')?.checked);
    try{
      const result=await analyzeAndAdaptLogo(file,{trimTransparent:trimOpt});
      brandDraft[t.dataset.logoslot]=result;
      render();
      toast(`Vista previa lista (${result.width}×${result.height} · ${result.shape}). Presiona Guardar para aplicar.`);
    }catch(err){
      toast(err.message||'No se pudo procesar el logotipo.');
    }
    t.value='';
    return;
  }

  if(t.id==='restoreBackupInput'){
    if(!isTeacherSession())return;
    const file=t.files[0];
    if(!file)return;
    const reader=new FileReader();
    reader.onload=async ev=>{
      try{
        const parsed=JSON.parse(ev.target.result);
        if(!parsed||!Array.isArray(parsed.profiles)){toast('El archivo JSON no corresponde a un respaldo válido de ElectroMax.');return;}
        const cleanDb={...parsed};
        const mediaArr=Array.isArray(parsed.mediaRecords)?parsed.mediaRecords:[];
        delete cleanDb.mediaRecords;
        delete cleanDb.exportedWithMediaAt;
        db=migrateDB(cleanDb);
        let restoredMedia=0;
        for(const rec of mediaArr){
          if(!rec||!rec.id)continue;
          const blob=rec.dataUrl&&typeof dataUrlToBlob==='function'?dataUrlToBlob(rec.dataUrl,rec.mime):null;
          await ElectroMediaDB.put({...rec,blob:blob||undefined});
          restoredMedia++;
        }
        await refreshMediaList(false);
        if(save()){
          applyBranding();render();
          toast(restoredMedia>0
            ? `Respaldo completo restaurado (esquema v${db.schemaVersion} + ${restoredMedia} archivo(s) en IndexedDB).`
            : `Respaldo JSON importado y migrado al esquema v${db.schemaVersion} correctamente.`);
        }
      }catch{toast('No se pudo leer el archivo JSON de respaldo.');}
    };
    reader.readAsText(file);
  }

  if(t.id==='avatarUpload'){
    const file=t.files[0];if(!file)return;
    if(!['image/jpeg','image/png','image/webp'].includes(file.type)){toast('Selecciona una imagen válida (JPG, PNG o WebP).');return;}
    if(file.size>5*1024*1024){toast('La imagen es demasiado grande (máximo 5 MB).');return;}
    const reader=new FileReader();
    reader.onload=ev=>{
      const img=new Image();
      img.onload=()=>{
        const size=256,canvas=document.createElement('canvas');canvas.width=size;canvas.height=size;
        const ctx=canvas.getContext('2d'),minSide=Math.min(img.width,img.height);
        ctx.drawImage(img,(img.width-minSide)/2,(img.height-minSide)/2,minSide,minSide,0,0,size,size);
        const cur=profile(),prev=cur.photo;
        cur.photo=canvas.toDataURL('image/jpeg',0.85);
        if(save()){render();toast('Foto de perfil actualizada.');}else{cur.photo=prev;}
      };
      img.onerror=()=>toast('No se pudo procesar la imagen.');
      img.src=ev.target.result;
    };
    reader.readAsDataURL(file);
  }
});

// Color de texto enriquecido sin perder foco
document.addEventListener('input',e=>{
  const cp=e.target.closest('[data-rtecolor]');
  if(cp){
    const surf=$(cp.dataset.rtecolor);
    if(surf){
      surf.focus();
      document.execCommand('foreColor',false,cp.value);
    }
  }
  if(typeof resourceHubState!=='undefined'){
    if(e.target.id==='rhTitle')resourceHubState.title=e.target.value;
    if(e.target.id==='rhDesc')resourceHubState.desc=e.target.value;
    if(e.target.id==='rhUrl')resourceHubState.url=e.target.value;
  }
});

// Pegado seguro en editor enriquecido (limpia scripts/estilos peligrosos de Word/Web)
document.addEventListener('paste',e=>{
  const surf=e.target.closest('[data-rtesurface]');
  if(!surf)return;
  const cd=e.clipboardData;
  if(!cd)return;
  const html=cd.getData('text/html');
  const txt=cd.getData('text/plain');
  e.preventDefault();
  if(html&&typeof sanitizeRichHtml==='function'){
    document.execCommand('insertHTML',false,sanitizeRichHtml(html));
  }else if(txt){
    document.execCommand('insertText',false,txt);
  }
});

// Zona real de arrastrar y soltar (Drag & Drop)
document.addEventListener('dragover',e=>{
  const dz=e.target.closest('[data-dropzone]');
  if(!dz)return;
  e.preventDefault();
  dz.classList.add('drag-over');
});
document.addEventListener('dragleave',e=>{
  const dz=e.target.closest('[data-dropzone]');
  if(!dz)return;
  if(!dz.contains(e.relatedTarget))dz.classList.remove('drag-over');
});
document.addEventListener('drop',async e=>{
  const dz=e.target.closest('[data-dropzone]');
  if(!dz)return;
  e.preventDefault();
  dz.classList.remove('drag-over');
  if(!isTeacherSession()){toast('Solo el docente puede cargar recursos.');return;}
  const files=Array.from(e.dataTransfer?.files||[]);
  if(!files.length)return;
  const target=String(dz.dataset.dropzone||'');
  if(target==='media'){
    const saved=await storeUploadedMediaFiles(files,{
      title:$('mediaTitle')?.value||'',
      desc:$('mediaDesc')?.value||'',
      course:$('mediaCourse')?.value||'all',
      topic:$('mediaTopic')?.value||'',
      activityId:$('mediaActLink')?.value||'',
      section:$('mediaSection')?.value||'library',
      allowDownload:$('mediaAllowDownload')?$('mediaAllowDownload').checked:true,
      published:$('mediaPublished')?$('mediaPublished').checked:true
    });
    render();
    if(saved.length>0)toast(`${saved.length} archivo(s) cargados por arrastre en Biblioteca (IndexedDB).`);
  }else if(target==='reshub'&&typeof resourceHubState!=='undefined'){
    resourceHubState.draftFiles=files.map(f=>({name:f.name,size:f.size,file:f}));
    resourceHubState.draftUpload=resourceHubState.draftFiles[0]||null;
    if(files.length===1&&!resourceHubState.title.trim())resourceHubState.title=files[0].name.replace(/\.[^.]+$/,'');
    render();
    toast(`${files.length} archivo(s) preparado(s) por arrastre.`);
  }else if(target.startsWith('blkdirect:')){
    const [,actId,sec]=target.split(':');
    const res=await publishEducationalMaterial({
      course:getActiveCourse(),
      parallels:[],
      activityId:actId,
      section:sec,
      resKind:sec==='experimenta'?'html_sim':(sec==='desafiate'?'html_game':'guia'),
      files,
      allowDownload:true,
      published:true,
      addToLibrary:false
    });
    if(res.ok)toast(`${res.count} material(es) añadido(s) por arrastre a ${sec.toUpperCase()}.`);
    else if(res.error)toast(res.error);
  }else if(target.startsWith('blk:')){
    const [,actId,sec,blkId]=target.split(':');
    const actObj=resolveActivityByRef(actId,getActiveCourse());
    const blk=actObj?.blocks?.[sec]?.find(b=>b.id===blkId);
    if(!blk)return;
    const saved=await storeUploadedMediaFiles([files[0]],{
      title:blk.title||files[0].name,
      course:getActiveCourse(),
      topic:actObj.t,
      activityId:actObj.id,
      section:sec,
      allowDownload:blk.allowDownload!==false,
      published:blk.published!==false
    });
    if(saved[0]){
      blk.mediaId=saved[0].id;
      save();render();
      toast('Archivo arrastrado y vinculado al bloque.');
    }
  }
});

document.addEventListener('submit',async e=>{
  if(e.target.id==='activityMetaForm'){
    e.preventDefault();
    handle('edsaveact');
    return;
  }

  if(e.target.classList&&e.target.classList.contains('block-edit-form')){
    e.preventDefault();
    if(!isTeacherSession())return;
    const [actId,sec,blkId]=String(e.target.dataset.blkform||'').split(':');
    const actObj=resolveActivityByRef(actId,getActiveCourse());
    const blk=actObj?.blocks?.[sec]?.find(b=>b.id===blkId);
    if(!blk)return;
    blk.title=($('be_title')?.value||'').trim();
    if($('be_align'))blk.align=$('be_align').value||'left';
    if($('be_size'))blk.size=$('be_size').value||'full';
    if($('be_layout'))blk.layout=$('be_layout').value||'stack';
    const rte=$('be_rte');
    if(rte)blk.html=sanitizeRichHtml(rte.innerHTML);
    const txt=$('be_text');
    if(txt)blk.text=txt.value;
    const med=$('be_media');
    if(med)blk.mediaId=med.value;
    const urlEl=$('be_url');
    if(urlEl)blk.url=isSafeHttpUrl(urlEl.value)?urlEl.value.trim():'';
    const refEl=$('be_ref');
    if(refEl)blk.refId=refEl.value;
    const hEl=$('be_height');
    if(hEl)blk.height=Math.max(220,Math.min(900,Number(hEl.value)||440));
    const respEl=$('be_resp');
    if(respEl)blk.responsive=Boolean(respEl.checked);
    const fsEl=$('be_allowFs');
    if(fsEl)blk.allowFullscreen=Boolean(fsEl.checked);
    const pubEl=$('be_pub');
    if(pubEl)blk.published=Boolean(pubEl.checked);
    const allowDlEl=$('be_allowDl');
    if(allowDlEl)blk.allowDownload=Boolean(allowDlEl.checked);
    const galChecks=e.target.querySelectorAll('.be-gal-chk');
    if(galChecks&&galChecks.length){
      blk.galleryMediaIds=[...galChecks].filter(c=>c.checked).map(c=>c.value);
    }
    editorState.editingBlockId=null;
    save();render();
    toast('Bloque actualizado correctamente.');
    return;
  }

  if(e.target.id==='libAddForm'){
    e.preventDefault();
    if(!isTeacherSession())return;
    const title=($('libTitle')?.value||'').trim();
    const cat=$('libCat')?.value||'doc';
    const crs=$('libCourse')?.value||'all';
    const desc=($('libDesc')?.value||'').trim();
    const topic=($('libTopic')?.value||'').trim();
    const rawUrl=($('libUrl')?.value||'').trim();
    const allowDownload=$('libAllowDl')?Boolean($('libAllowDl').checked):true;
    const file=$('libFile')?.files?.[0];
    if(!title){toast('Ingresa el título del material.');return;}
    let mediaId='';
    if(file){
      const saved=await storeUploadedMediaFiles([file],{
        title,desc,course:crs,topic,activityId:'',section:'library',allowDownload,published:true
      });
      if(!saved[0])return;
      mediaId=saved[0].id;
    }else if(!isSafeHttpUrl(rawUrl)){
      toast('Adjunta un archivo válido o ingresa una URL segura (https://).');
      return;
    }
    db.libraryItems=Array.isArray(db.libraryItems)?db.libraryItems:[];
    db.libraryItems.push({
      id:makeUniqueId('lib'),title,category:cat,course:crs,desc,topic,
      mediaId,url:isSafeHttpUrl(rawUrl)?rawUrl:'',allowDownload,published:true,createdAt:new Date().toISOString()
    });
    if(typeof libUiState!=='undefined')libUiState.showAdd=false;
    save();render();
    toast('Material agregado a la Biblioteca digital.');
    return;
  }

  if(e.target.id==='resourceHubForm'){
    e.preventDefault();
    if(!isTeacherSession())return;
    const crs=$('rhCourse')?.value||getActiveCourse();
    const resKind=$('rhType')?.value||resourceHubState.resKind||'pdf';
    const sec=$('rhSection')?.value||resourceHubState.section||'aprende';
    const actId=$('rhActivity')?.value||resourceHubState.actId||'';
    const allPar=$('rhAllParallels')?$('rhAllParallels').checked:true;
    const targetParallels=allPar?[]:[...document.querySelectorAll('.rh-par-chk:checked')].map(c=>c.value);
    const title=($('rhTitle')?.value||'').trim();
    const desc=($('rhDesc')?.value||'').trim();
    const rawUrl=($('rhUrl')?.value||'').trim();
    const mediaId=$('rhMedia')?.value||'';
    const thumbMediaId=$('rhThumbMedia')?.value||'';
    const refId=$('rhRefId')?.value||resourceHubState.refId||'';
    const published=($('rhPublished')?.value||'published')==='published';
    const allowDownload=$('rhAllowDl')?$('rhAllowDl').checked:true;
    const addToLibrary=$('rhAddLib')?$('rhAddLib').checked:false;
    const queued=(Array.isArray(resourceHubState.draftFiles)&&resourceHubState.draftFiles.length)
      ? resourceHubState.draftFiles.map(x=>x.file||x).filter(Boolean)
      : (resourceHubState.draftUpload?.file?[resourceHubState.draftUpload.file]:Array.from($('rhFile')?.files||[]));

    const res=await publishEducationalMaterial({
      course:crs,
      parallels:targetParallels,
      activityId:actId,
      resKind,
      section:sec,
      refId,
      title,
      desc,
      url:rawUrl,
      mediaId,
      thumbMediaId,
      files:queued,
      allowDownload,
      published,
      addToLibrary
    });

    if(!res.ok){
      toast(res.error||'No se pudo publicar el material.');
      return;
    }
    if(typeof resourceHubState!=='undefined'){
      resourceHubState.title='';resourceHubState.desc='';resourceHubState.url='';
      resourceHubState.mediaId='';resourceHubState.thumbMediaId='';
      resourceHubState.draftUpload=null;resourceHubState.draftFiles=[];
      resourceHubState.manualSection=false;
    }
    const inputEl=$('rhFile');
    if(inputEl)inputEl.value='';
    render();
    toast(published
      ? `${res.count} material(es) vinculado(s) automáticamente en ${res.destSummary}.`
      : `${res.count} material(es) guardado(s) como borrador en ${res.destSummary}.`);
    return;
  }

  if(e.target.id==='inboxCreateForm'){
    e.preventDefault();
    const subject=($('ibSubject')?.value||'').trim();
    const body=($('ibBody')?.value||'').trim();
    const actId=$('ibActivity')?.value||'';
    const file=$('ibFile')?.files?.[0];
    if(!subject||!body){toast('Completa el asunto y el mensaje de tu consulta.');return;}
    let attachmentMediaId='', attachmentName='';
    if(file){
      const chk=classifyMediaFile(file);
      if(!chk.ok){toast(chk.error);return;}
      attachmentMediaId=makeUniqueId('med');
      attachmentName=file.name;
      await ElectroMediaDB.put({
        id:attachmentMediaId,name:file.name,kind:chk.kind,ext:chk.ext,mime:chk.mime,
        size:file.size,course:getActiveCourse(),topic:'Buzón',activityId:actId,blob:file,dataUrl:'',createdAt:new Date().toISOString()
      });
      await refreshMediaList(false);
    }
    db.messages=Array.isArray(db.messages)?db.messages:[];
    db.messages.push({
      id:makeUniqueId('msg'),
      studentUsername:currentSession?.username||'',
      studentProfileId:profile()?.id||'',
      studentName:getUserFullNameByProfileId(profile()?.id)||profile()?.name||'Estudiante',
      course:getActiveCourse(),
      parallel:getActiveParallel(),
      activityId:actId,
      subject,
      body,
      attachmentMediaId,
      attachmentName,
      status:'pendiente',
      replies:[],
      createdAt:new Date().toISOString()
    });
    save();render();
    toast('Consulta privada enviada al docente.');
    return;
  }

  if(e.target.classList&&e.target.classList.contains('inbox-reply-form')){
    e.preventDefault();
    const msgId=e.target.dataset.msgid;
    const msg=(db.messages||[]).find(m=>m.id===msgId);
    if(!msg)return;
    const isTeacher=isTeacherSession();
    if(!isTeacher&&msg.studentUsername!==currentSession?.username)return;
    const txt=($('rep_'+msgId)?.value||'').trim();
    if(!txt){toast('Escribe tu respuesta.');return;}
    msg.replies=Array.isArray(msg.replies)?msg.replies:[];
    msg.replies.push({
      fromRole:isTeacher?'teacher':'student',
      fromName:profile()?.name||(isTeacher?'Docente':'Estudiante'),
      text:txt,
      createdAt:new Date().toISOString()
    });
    msg.status=isTeacher?'respondido':'pendiente';
    save();render();
    toast('Respuesta registrada en el buzón.');
    return;
  }

  if(e.target.id==='extLabForm'){
    e.preventDefault();
    if(!isTeacherSession())return;
    if(!Array.isArray(db.externalLabs)||!db.externalLabs.length)db.externalLabs=getDefaultExternalLabs();
    const extId=e.target.dataset.extid;
    const name=($('extName')?.value||'').trim();
    const theme=($('extTheme')?.value||'').trim()||'Externo';
    const url=($('extUrl')?.value||'').trim();
    const desc=($('extDesc')?.value||'').trim();
    const canEmbed=Boolean($('extCanEmbed')?.checked);
    if(!name||!isSafeHttpUrl(url)){toast('Ingresa nombre y una URL válida (https://...).');return;}
    if(extId){
      const item=db.externalLabs.find(x=>x.id===extId);
      if(item){item.name=name;item.theme=theme;item.url=url;item.desc=desc;item.canEmbed=canEmbed;}
    }else{
      db.externalLabs.push({id:makeUniqueId('ext'),name,theme,url,desc,canEmbed,color:'#51d8ed'});
    }
    labUiState.showAddExtLab=false;labUiState.editingExtLabId=null;
    save();render();
    toast('Laboratorio externo guardado.');
    return;
  }

  if(e.target.id==='nativeSimEditForm'){
    e.preventDefault();
    if(!isTeacherSession())return;
    const simId=e.target.dataset.simid;
    if(!simId)return;
    const title=($('nsTitle')?.value||'').trim();
    const desc=($('nsDesc')?.value||'').trim();
    const thumbMediaId=$('nsThumbMedia')?.value||'';
    db.nativeLabOverrides=db.nativeLabOverrides||{};
    db.nativeLabOverrides[simId]={
      ...(db.nativeLabOverrides[simId]||{}),
      title:title||SIM_CATALOG[simId]?.name||simId,
      desc:desc||SIM_CATALOG[simId]?.desc||'',
      thumbMediaId:thumbMediaId||(db.nativeLabOverrides[simId]?.thumbMediaId||'')
    };
    labUiState.editingNativeSimId=null;labUiState.draftThumbMediaId='';
    save();render();
    toast('Simulador actualizado en Laboratorio.');
    return;
  }

  if(e.target.id==='customHtmlModForm'){
    e.preventDefault();
    if(!isTeacherSession())return;
    db.customModules=Array.isArray(db.customModules)?db.customModules:[];
    const modId=e.target.dataset.modid;
    const existing=modId?db.customModules.find(m=>m.id===modId):null;
    const title=($('cmTitle')?.value||'').trim();
    const kind=$('cmKind')?.value||'sim';
    const theme=$('cmTheme')?.value||'fundamentos';
    const height=Math.max(220,Math.min(900,Number($('cmHeight')?.value)||460));
    const size=$('cmSize')?.value||'full';
    const responsive=Boolean($('cmResp')?.checked);
    const desc=($('cmDesc')?.value||'').trim();
    const rawUrl=($('cmUrl')?.value||'').trim();
    const htmlContent=labUiState.draftHtmlMod?.html||existing?.htmlContent||'';
    const analysis=labUiState.draftHtmlMod?.analysis||existing?.analysis||null;
    const thumbMediaId=labUiState.draftThumbMediaId||existing?.thumbMediaId||'';
    if(!title){toast('Ingresa el título del módulo.');return;}
    if(!htmlContent&&!isSafeHttpUrl(rawUrl)){toast('Carga un archivo .html autónomo o ingresa una URL segura (https://).');return;}
    const catLbl=kind==='game'?'Juego HTML':(kind==='calc'?'Calculadora HTML':'Módulo HTML');
    if(existing){
      Object.assign(existing,{title,kind,theme,catLabel:catLbl,height,size,responsive,desc,htmlContent,analysis,thumbMediaId,url:isSafeHttpUrl(rawUrl)?rawUrl:''});
    }else{
      const newMod={id:makeUniqueId('cmod'),title,kind,theme,catLabel:catLbl,height,size,responsive,desc,htmlContent,analysis,thumbMediaId,url:isSafeHttpUrl(rawUrl)?rawUrl:''};
      db.customModules.push(newMod);
      if(kind==='sim')selectedSim=newMod.id;
    }
    labUiState.showAddCustomMod=false;labUiState.editingCustomModId=null;labUiState.draftHtmlMod=null;labUiState.draftThumbMediaId='';
    save();render();
    toast('Módulo HTML aislado guardado en Laboratorio.');
    return;
  }

  if(e.target.id==='qBankConfigForm'){
    e.preventDefault();
    if(!isTeacherSession())return;
    const actId=e.target.dataset.actid;
    const actObj=resolveActivityByRef(actId,getActiveCourse());
    if(!actObj)return;
    db.challengeConfig=db.challengeConfig||{};
    const prev=db.challengeConfig[actObj.id]||{};
    const qRand=Boolean($('qbRandomChk')?.checked);
    db.challengeConfig[actObj.id]={
      ...prev,
      quizCount:Math.max(1,Math.min(10,Number($('qbCount')?.value)||4)),
      quizRandom:qRand,
      timerMode:$('qbTimerMode')?.value==='countdown'?'countdown':'elapsed',
      timerSeconds:Math.max(15,Math.min(600,Number($('qbTimerSec')?.value)||90))
    };
    actObj.quizRandom=qRand;
    quiz=null;
    save();render();
    toast('Configuración del banco y cronómetro guardada.');
    return;
  }

  if(e.target.id==='cwAddWordForm'){
    e.preventDefault();
    if(!isTeacherSession())return;
    const actId=e.target.dataset.actid;
    const word=normalizeSpanishWord($('cwNewWord')?.value||'');
    const clue=($('cwNewClue')?.value||'').trim();
    if(word.length<2||!clue){toast('Ingresa una palabra válida (mínimo 2 letras) y su pista.');return;}
    db.crosswordsByAct=db.crosswordsByAct||{};
    const list=getCrosswordEntriesForActivity(actId).slice();
    if(list.some(x=>normalizeSpanishWord(x.word)===word)){toast('Esa palabra ya existe en el crucigrama.');return;}
    list.push({word,clue});
    db.crosswordsByAct[actId]=list;
    gameState.cwLayout=null;gameState.cwCellValues={};gameState.cwChecked=false;
    save();render();
    toast(`Palabra "${word}" agregada y crucigrama 2D regenerado.`);
    return;
  }

  if(e.target.id==='qBankAddForm'){
    e.preventDefault();
    if(!isTeacherSession())return;
    const actId=e.target.dataset.actid;
    const editQid=e.target.dataset.editqid||'';
    const actObj=resolveActivityByRef(actId,getActiveCourse());
    if(!actObj)return;
    const text=($('qbQ')?.value||'').trim();
    const rawOpts=[
      ($('qbO1')?.value||'').trim(),
      ($('qbO2')?.value||'').trim(),
      ($('qbO3')?.value||'').trim(),
      ($('qbO4')?.value||'').trim()
    ];
    const options=rawOpts.map((t,idx)=>t?{id:'opt_'+idx,text:t}:null).filter(Boolean);
    const feedback=($('qbExplain')?.value||'').trim();
    if(!text||options.length<2||!feedback){toast('Completa el enunciado, al menos dos opciones y la retroalimentación.');return;}
    const wantedIdx=Number($('qbCorrect')?.value)||0;
    const correctOpt=options.find(o=>o.id==='opt_'+wantedIdx)||options[0];
    const topic=($('qbTopic')?.value||'').trim();
    const difficulty=$('qbDiff')?.value||'Intermedio';
    let imageMediaId=($('qbImgMedia')?.value||'').trim();
    const imgFile=$('qbImgFile')?.files?.[0];
    if(imgFile){
      const chk=classifyMediaFile(imgFile);
      if(!chk.ok||chk.kind!=='image'){toast('Selecciona una imagen válida para la pregunta.');return;}
      imageMediaId=makeUniqueId('qbimg');
      try{
        await ElectroMediaDB.put({
          id:imageMediaId,name:imgFile.name,title:`Pregunta · ${text.slice(0,40)}`,
          kind:'image',ext:chk.ext,mime:imgFile.type||'image/png',
          size:imgFile.size,blob:imgFile,course:getActiveCourse(),allowDownload:true,
          createdAt:new Date().toISOString()
        });
        await refreshMediaList(false);
      }catch(err){toast(err.message||'No se pudo guardar la imagen de la pregunta.');return;}
    }
    db.questionBanks=db.questionBanks||{};
    const bank=getActivityQuestionBank(actObj).slice();
    const qRec={
      id:editQid||makeUniqueId('q'),
      text,
      options,
      correctOptionId:correctOpt.id,
      feedback,
      topic,
      difficulty,
      imageMediaId
    };
    if(editQid){
      const idx=bank.findIndex(x=>x.id===editQid);
      if(idx>=0)bank[idx]=qRec;
      else bank.push(qRec);
      if(typeof gameState!=='undefined')gameState.editingQbId='';
      toast('Pregunta actualizada en el banco.');
    }else{
      bank.push(qRec);
      toast('Pregunta agregada al banco de la actividad.');
    }
    db.questionBanks[actObj.id]=bank;
    quiz=null;
    save();render();
    return;
  }

  if(e.target.id==='subNewForm'){
    e.preventDefault();
    if(!isTeacherSession())return;
    const actId=e.target.dataset.actid;
    const title=($('snTitle')?.value||'').trim();
    if(!title){toast('Ingresa el título de la solicitud.');return;}
    const reqs=getActivitySubmissions(actId,getActiveCourse(),getActiveParallel());
    const sd=$('snStart')?.value||'';
    const ed=$('snEnd')?.value||'';
    if(sd&&ed&&sd>ed){toast('La fecha de inicio no puede ser posterior al cierre.');return;}
    reqs.push({
      id:makeUniqueId('sub'),
      title,
      instructions:($('snInst')?.value||'').trim()||'Documenta tus evidencias técnicas.',
      acceptedTypes:($('snTypes')?.value||'').trim()||'Fotografía, Esquema, PDF, Video o Enlace',
      startDate:sd,
      endDate:ed,
      enabled:Boolean($('snEnabled')?.checked),
      allowEdit:Boolean($('snAllowEdit')?.checked),
      modalityMode:$('snModality')?.value||'both',
      maxMembers:Math.max(0,Math.min(15,Number($('snMaxMembers')?.value)||0))
    });
    save();render();
    toast('Nueva solicitud creada en Mi producción.');
    return;
  }

  if(e.target.id==='editUserModalForm'){
    e.preventDefault();
    if(!isTeacherSession())return;
    const targetU=e.target.dataset.target;
    const uRec=db.users?.[targetU];
    if(!uRec){closeModal();return;}
    const fn=($('muFirstName')?.value||'').trim();
    const ps=($('muPatSurname')?.value||'').trim();
    const ms=($('muMatSurname')?.value||'').trim();
    const legacyClean=($('muName')?.value||'').trim();
    const newPass=($('muPass')?.value||'').trim();
    const newRole=$('muRole')?.value||'student';
    const newCourse=$('muCourse')?.value||'6to';
    const newParallel=$('muParallel')?.value||'A';
    const newActive=$('muActive')?($('muActive').value!=='false'):(uRec.active!==false);
    const rawUser=($('muUsername')?.value||targetU).trim();
    const isCoreAccount=(rawUser.toLowerCase()===targetU.toLowerCase()&&(targetU==='cristian medina'||targetU==='estudiante'));
    const newKey=isCoreAccount?targetU:generateUniqueElectromaxUsername(rawUser,targetU);
    const fullName=(fn||ps||ms)?composeUserFullName(fn,ps,ms,uRec.name):(legacyClean||uRec.name);
    if(ps||ms||uRec.firstName||uRec.paternalSurname){
      uRec.firstName=fn;
      uRec.paternalSurname=ps;
      uRec.maternalSurname=ms;
    }
    uRec.name=fullName;
    if(newPass){
      uRec.passHash=hashPassword(newPass);
      delete uRec.pass;
    }
    uRec.role=newRole;
    uRec.course=newCourse;
    uRec.parallel=newParallel;
    if(targetU!==currentSession?.username)uRec.active=newActive;
    uRec.isAdmin=(newRole==='teacher');
    if(newKey!==targetU){
      delete db.users[targetU];
      db.users[newKey]=uRec;
      (db.messages||[]).forEach(m=>{if(m.studentUsername===targetU)m.studentUsername=newKey;});
    }
    const pRec=db.profiles.find(x=>x.id===uRec.profileId);
    if(pRec)pRec.name=getUserFullName(uRec);
    if(targetU===currentSession?.username){
      currentSession.username=newKey;currentSession.name=getUserFullName(uRec);currentSession.role=uRec.role;role=uRec.role;
      if(uRec.role!=='teacher')studentPreview=false;
      try{localStorage.setItem(SESSION_KEY,JSON.stringify(currentSession))}catch{}
    }
    save();closeModal();toast('Usuario actualizado correctamente.');render();
    return;
  }

  if(e.target.id==='glossaryTermForm'){
    e.preventDefault();
    if(!isTeacherSession())return;
    const term=($('glTerm')?.value||'').trim();
    const cat=($('glCat')?.value||'General').trim();
    const sym=($('glSym')?.value||'').trim();
    const def=($('glDef')?.value||'').trim();
    const formula=($('glFormula')?.value||'').trim();
    const example=($('glExample')?.value||'').trim();
    if(!term||!def){toast('Completa el término y su definición.');return;}
    let imageMediaId=($('glImgMedia')?.value||'').trim();
    const imgFile=$('glImgFile')?.files?.[0];
    if(imgFile){
      const chk=classifyMediaFile(imgFile);
      if(!chk.ok||chk.kind!=='image'){toast('Selecciona una imagen válida (JPG, PNG, WebP o SVG).');return;}
      imageMediaId=makeUniqueId('glimg');
      try{
        await ElectroMediaDB.put({
          id:imageMediaId,name:imgFile.name,title:`Glosario · ${term}`,
          kind:'image',ext:chk.ext,mime:imgFile.type||'image/png',
          size:imgFile.size,blob:imgFile,course:'all',allowDownload:true,
          createdAt:new Date().toISOString()
        });
        await refreshMediaList(false);
      }catch(err){toast(err.message||'No se pudo guardar la imagen del glosario.');return;}
    }
    const list=getGlossaryTerms();
    const editId=e.target.dataset.editid||'';
    if(editId){
      const rec=list.find(x=>x.id===editId);
      if(rec){
        rec.term=term;rec.cat=cat;rec.sym=sym;rec.def=def;
        rec.formula=formula;rec.example=example;rec.imageMediaId=imageMediaId;
      }
      if(typeof glossaryUiState!=='undefined')glossaryUiState.editingId='';
      toast('Término actualizado en el glosario.');
    }else{
      list.push({id:makeUniqueId('gl'),term,cat,sym,def,formula,example,imageMediaId});
      toast('Término agregado al glosario técnico.');
    }
    db.glossaryTerms=list;
    save();render();
    return;
  }

  if(e.target.id==='wrongTagForm'){
    e.preventDefault();
    const prodId=e.target.dataset.prodid||'';
    const prod=typeof getProductionById==='function'?getProductionById(prodId):null;
    if(!prod){closeModal();return;}
    const curProf=profile();
    ensureProductionTables();
    db.wrongTagReports.push({
      id:makeUniqueId('wtr'),
      productionId:prod.id,
      studentProfileId:curProf.id,
      studentName:getUserFullNameByProfileId(curProf.id)||curProf.name,
      reason:($('wtReason')?.value||'').trim().slice(0,300),
      resolved:false,
      createdAt:new Date().toISOString()
    });
    save();closeModal();render();
    toast('Se envió el aviso al docente para revisar el etiquetado grupal.');
    return;
  }

  if(e.target.id==='reviewProductionModalForm'){
    e.preventDefault();
    if(!isTeacherSession())return;
    const prod=typeof getProductionById==='function'?getProductionById(e.target.dataset.prodid):null;
    if(!prod){closeModal();return;}
    const rawGrade=($('rpGrade')?.value??'').trim();
    if(rawGrade!==''){
      const gNum=Number(rawGrade);
      if(!Number.isFinite(gNum)||gNum<0||gNum>100){
        toast('Ingresa una calificación válida entre 0 y 100.');
        return;
      }
      prod.grade=Math.round(gNum);
      prod.gradedAt=new Date().toISOString();
      prod.gradedBy=currentSession?.name||currentSession?.username||'Docente';
    }else{
      delete prod.grade;
    }
    prod.feedback=($('rpFeedback')?.value||'').slice(0,1200);
    prod.status=$('rpStatus')?.value||'revisado';
    if(rawGrade!==''&&prod.status==='entregado')prod.status='revisado';
    prod.pubStatus=$('rpPub')?.value||'privado';
    prod.updatedAt=new Date().toISOString();
    save();closeModal();toast(rawGrade!==''?`Calificación (${prod.grade}/100) y revisión guardadas.`:'Revisión y observaciones guardadas.');render();
    return;
  }

  if(e.target.id==='reviewProjectModalForm'){
    e.preventDefault();
    if(!isTeacherSession())return;
    const sp=db.profiles.find(x=>x.id===e.target.dataset.owner);
    const project=sp?.projects?.[Number(e.target.dataset.idx)];
    if(!project){closeModal();return;}
    project.feedback=($('mpFeedback')?.value||'').slice(0,1000);
    project.pubStatus=$('mpPub')?.value||'privado';
    project.status=project.pubStatus==='autorizado'?'Autorizado':'Revisado';
    save();closeModal();toast('Observación y estado de publicación guardados.');render();
    return;
  }

  if(e.target.id==='projectform'){
    e.preventDefault();
    ensureProductionTables();
    const curCourse=getActiveCourse(), curParallel=getActiveParallel();
    const editId=e.target.dataset.editprod||'';
    const subId=e.target.dataset.subid||activeSubmissionReqId||'';
    const actVal=$('pactivity').value;
    const actObj=resolveActivityByRef(actVal,curCourse);
    const actIdx=actObj?A.findIndex(x=>x.id===actObj.id):Number(actVal||0);
    const reqs=getActivitySubmissions(actObj?.id||actIdx,curCourse,curParallel);
    const req=subId?reqs.find(r=>r.id===subId):reqs.find(r=>evaluateSubmissionStatus(r).canUpload);
    if(!isTeacherUI()){
      const upSt=evaluateSubmissionStatus(req||reqs[0]);
      if(!upSt.canUpload){
        toast(`${upSt.label}: ${upSt.detail}`);
        return;
      }
      if(editId&&req&&!req.allowEdit){
        toast('Esta solicitud no permite editar entregas.');
        return;
      }
    }
    const curProf=profile();
    const prevProd=editId?getProductionById(editId):null;
    if(prevProd&&!isTeacherSession()&&prevProd.ownerProfileId!==curProf.id){
      toast('Solo el responsable del envío o el docente puede modificar esta producción.');
      return;
    }
    const title=($('ptitle')?.value||'').trim();
    const desc=($('pdesc')?.value||'').trim();
    if(!title||!desc){toast('Completa el título y la descripción.');return;}

    const modMode=req?.modalityMode||'both';
    let modality=(typeof prodFormState!=='undefined'&&prodFormState.modality==='grupal')?'grupal':'individual';
    if(modMode==='individual')modality='individual';
    if(modMode==='grupal')modality='grupal';

    const ownerPid=prevProd?.ownerProfileId||curProf.id;
    const taggedIds=modality==='grupal'
      ? Array.from(new Set((prodFormState?.selectedMemberIds||[]).filter(pid=>pid&&pid!==ownerPid)))
      : [];

    // Validar que el responsable no esté ya en otra entrega de esta solicitud (si es nueva)
    if(!prevProd&&!isTeacherUI()){
      const selfConflict=isStudentAlreadyInSubmission(ownerPid,curCourse,curParallel,actObj?.id||String(actVal),req?.id||subId,'');
      if(selfConflict){
        toast(`Ya figuras en una entrega previa ("${selfConflict.title}") para esta solicitud.`);
        return;
      }
    }
    // Validar cada compañero etiquetado
    const maxM=Number(req?.maxMembers||0);
    if(modality==='grupal'&&maxM>0&&(1+taggedIds.length)>maxM){
      toast(`El máximo permitido para esta entrega es de ${maxM} integrantes.`);
      return;
    }
    for(const cid of taggedIds){
      const chk=validateMemberTagging({
        ownerProfileId:ownerPid,
        candidateProfileId:cid,
        course:curCourse,
        parallel:curParallel,
        actId:actObj?.id||String(actVal),
        subId:req?.id||subId,
        currentSelectedIds:[],
        maxMembers:0,
        excludeProdId:prevProd?.id||''
      });
      if(!chk.ok){toast(chk.error);return;}
    }

    // Subir evidencias múltiples UNA SOLA VEZ en IndexedDB
    const rawFiles=Array.from($('pevidfiles')?.files||[]);
    const uploadedMeta=[];
    for(const file of rawFiles){
      const chk=classifyMediaFile(file);
      if(!chk.ok){toast(`${file.name}: ${chk.error}`);return;}
      const medId=makeUniqueId('pevid');
      await ElectroMediaDB.put({
        id:medId,name:file.name,title:`Producción · ${title}`,
        kind:chk.kind,ext:chk.ext,mime:chk.mime||file.type,
        size:file.size,course:curCourse,parallel:curParallel,topic:'Producciones estudiantiles',
        activityId:actObj?.id||'',ownerProfileId:ownerPid,
        uploadedBy:currentSession?.username||'',uploadedByName:getUserFullNameByProfileId(ownerPid),
        blob:file,dataUrl:'',allowDownload:true,
        createdAt:new Date().toISOString()
      });
      uploadedMeta.push({mediaId:medId,name:file.name,kind:chk.kind,size:file.size,mime:chk.mime||file.type});
    }
    if(uploadedMeta.length)await refreshMediaList(false);

    const rawVideo=($('pvideo')?.value||'').trim();
    const nowIso=new Date().toISOString();
    const prodId=prevProd?.id||makeUniqueId('prod');
    const prodObj={
      ...(prevProd||{}),
      id:prodId,
      title,
      activity:Math.max(0,actIdx),
      activityId:actObj?.id||String(actVal),
      submissionId:subId||req?.id||prevProd?.submissionId||'',
      course:prevProd?.course||curCourse,
      parallel:prevProd?.parallel||curParallel,
      modality,
      ownerProfileId:ownerPid,
      desc,
      materials:$('pmaterials')?.value||'',
      schematic:$('pschematic')?.value||'',
      process:$('pprocess')?.value||'',
      results:$('presults')?.value||'',
      conclusions:$('pconclusions')?.value||'',
      videoUrl:isSafeHttpUrl(rawVideo)?rawVideo:'',
      feedback:prevProd?.feedback||'',
      status:prevProd?.status||'entregado',
      pubStatus:prevProd?.pubStatus||'privado',
      createdAt:prevProd?.createdAt||nowIso,
      updatedAt:nowIso
    };

    if(prevProd){
      const pIdx=db.productions.findIndex(x=>x.id===prevProd.id);
      if(pIdx>=0)db.productions[pIdx]=prodObj;
      // Actualizar archivos conservados + nuevos
      const keepSet=new Set(Array.isArray(prodFormState?.keepFileIds)?prodFormState.keepFileIds:getProductionFiles(prodId).map(f=>f.id));
      db.productionFiles=db.productionFiles.filter(f=>f.productionId!==prodId||keepSet.has(f.id));
    }else{
      db.productions.push(prodObj);
    }

    // Sincronizar tabla M:N productionMembers (sin duplicar producción ni archivos)
    db.productionMembers=db.productionMembers.filter(m=>m.productionId!==prodId);
    db.productionMembers.push({
      id:makeUniqueId('pm'),
      productionId:prodId,
      studentProfileId:ownerPid,
      roleInGroup:'responsable',
      addedBy:ownerPid,
      addedAt:nowIso
    });
    taggedIds.forEach(cid=>{
      db.productionMembers.push({
        id:makeUniqueId('pm'),
        productionId:prodId,
        studentProfileId:cid,
        roleInGroup:'integrante',
        addedBy:ownerPid,
        addedAt:nowIso
      });
    });

    // Registrar los archivos subidos vinculados una sola vez a prodId
    uploadedMeta.forEach(uf=>{
      db.productionFiles.push({
        id:makeUniqueId('pf'),
        productionId:prodId,
        mediaId:uf.mediaId,
        name:uf.name,
        kind:uf.kind,
        size:uf.size,
        mime:uf.mime,
        createdAt:nowIso
      });
    });

    // Otorgar XP anti-abuso (una sola vez por solicitud)
    let xpMsg='';
    if(!prevProd){
      const claimKey=`prod:${prodObj.course}:${prodObj.activityId}:${prodObj.submissionId||'base'}`;
      const gained=typeof awardRewardOnce==='function'?awardRewardOnce(claimKey,30):false;
      if(gained)xpMsg=' (+30 XP de participación)';
    }
    if(!save())return;
    editingProdId='';
    editingProjectIdx=-1;
    projectFilter='all';projectTab='mine';
    toast(prevProd?'Producción actualizada correctamente.':`Producción ${modality==='grupal'?`grupal (${1+taggedIds.length} integrantes) `:''}enviada${xpMsg}.`);
    navigate('projects');
  }
});

if(typeof updateHeaderClock==='function'){
  updateHeaderClock();
  setInterval(updateHeaderClock,15000);
}
render();
