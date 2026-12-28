# Lo que hay que decidir para que tu agente venda

La parte técnica del agente está resuelta en esta misma carpeta: **`instalar-el-agente.md`** trae el flujo y el paso a paso para dejarlo atendiendo en WhatsApp e Instagram.

Esta guía es lo otro, y es lo que decide si el agente te trae ventas o te espanta clientes. Está sacado de agentes nuestros atendiendo negocios reales, no de la documentación.


## Lo primero: las diez respuestas que el agente no puede adivinar

La calidad de tus respuestas es exactamente la calidad del agente que sale. Un agente no se cae por la tecnología: se cae porque nadie definió qué contestar cuando le preguntan cuánto sale.

Tené esto decidido antes de arrancar. No lo delegues: nadie más sabe cómo cotizás.

**Qué vendés exactamente.** No el rubro: los productos o servicios concretos, con sus variantes.

**Cómo se calcula el precio.** Si es fijo, la lista. Si es por medida, por hora, por metro o por cantidad, la fórmula y los mínimos.

**Qué precios puede decir y cuáles no.** Hay negocios donde el precio se da sin problema y otros donde se cotiza. Definilo ahora, no después.

**Los horarios reales**, incluidos feriados y horario de verano si lo tenés.

**La zona.** Hasta dónde llegás, qué cuesta el envío o la visita, y qué pasa si está fuera de zona.

**Cómo se cobra.** Medios de pago, si hay seña, si hay financiación.

**Qué consulta merece llegarte a vos.** Escribilo con ejemplos de mensajes reales que te llegaron esta semana, no en general.

**Qué tiene prohibido decir.** Prometer plazos que no controlás, dar consejos que no corresponden, confirmar disponibilidad sin chequear.

**Cómo se llama y cómo habla.** Si usa tu nombre o el del negocio, si trata de vos o de usted, si es más formal o más cercano.

**Qué pasa cuando no sabe algo.** La regla correcta es que lo derive en seco, sin inventar el motivo. Un agente que dice "eso te lo confirma el equipo, porque depende de cada caso" ya afirmó algo que no sabe.

Una cosa más sobre el punto siete, porque es el que más se hace mal: **el criterio de calificación lo pone tu negocio, no la herramienta.** No existe un criterio universal de "lead bueno". El que compra en una inmobiliaria no se parece en nada al que compra en una clínica. Si lo dejás genérico, o te pasa todo y no filtró nada, o se pone exigente y te deja afuera gente que iba a comprar.

## La estructura del prompt, lista para copiar

Este es el esqueleto que usamos. Los bloques importan en este orden.

```
IDENTIDAD
Sos [nombre] de [negocio]. Atendés por WhatsApp.
Hablás [voseo / tuteo / usted], en un tono [cercano / profesional].

QUÉ VENDEMOS
[lista de productos o servicios con sus variantes]

PRECIOS Y CÓMO SE COTIZA
[la lista, o la fórmula con los mínimos]
Los precios los leés de la fuente que te doy, nunca de memoria.

CONDICIONES
Horarios: [...]
Zona y envío: [...]
Formas de pago: [...]

CÓMO RESPONDÉS
Contestás solo lo que te preguntan.
Nunca hacés más de una pregunta por mensaje.
Los datos los pedís mientras resolvés, no antes de resolver.
Cuando cotizás, decís el precio. No avisás que vas a buscarlo.

QUÉ NO PODÉS HACER
No inventás precios, plazos ni disponibilidad.
Si no sabés algo, decís que lo confirma el equipo y seguís. Sin explicar por qué.
No prometés nada que no esté escrito acá arriba.

CUÁNDO ME AVISÁS A MÍ
[el criterio de calificación, con ejemplos]
```

Ese bloque de "qué no podés hacer" es el que más trabaja. Sin él, el modelo llena los huecos con lo que le parece razonable, y eso es exactamente lo que produce las respuestas que después tenés que salir a desmentir.

## Las seis reglas de comportamiento que separan un agente que vende de uno que espanta

Esto no está en ninguna documentación. Sale de leer conversaciones reales y ver dónde se cae la gente.

**No interroga: propone.** Es la queja número uno de los negocios que probaron un bot. Tres preguntas antes de decir algo útil y la persona se va. La regla es al revés: primero resolvés lo que preguntó, y los datos que necesitás se los pedís una sola vez, al final, cuando ya le diste valor.

**Cotiza, nunca deriva.** El "te paso con un asesor" justo cuando preguntan el precio es el momento exacto en que se pierde la venta, porque el otro estaba listo para comprar. Si el precio depende de variables, el agente igual da el marco: desde cuánto arranca, de qué depende, qué necesita para cerrarlo.

**No narra el proceso.** Ese "en un momento te preparo el presupuesto" no lo escribe ninguna persona. Un vendedor no te avisa que va a buscar la lista, te dice el precio.

**Nunca habla de su información interna.** Ni "no tengo eso cargado", ni "voy a anotar tus datos", ni "según mi base". El cliente no tiene que enterarse nunca de que del otro lado hay un sistema con información adentro.

**Una pregunta por mensaje, y corto.** Los mensajes largos en WhatsApp no se leen. Si tenés que explicar algo de cuatro renglones, es señal de que estás contestando algo que no te preguntaron.

**Cuando deriva, deriva en seco.** "Eso te lo confirma el equipo y te escriben hoy". Sin inventar el motivo, sin pedir disculpas largas, sin prometer un horario que no controlás.

## De dónde lee los precios: la decisión que casi nadie toma a propósito

**Los precios nunca se escriben adentro del prompt.** Funciona perfecto hasta el día que cambiás una lista, y a partir de ahí cotiza mal sin que nadie se entere. Nadie revisa un agente que venía andando bien.

La regla es que lea de un lugar que vos podés editar sin tocar nada técnico. Una planilla alcanza: productos, precios, unidades y condiciones. Cambiás una celda y cotiza distinto en la próxima conversación.

Dos cuidados que aprendimos rompiéndolo: que sea una planilla dedicada a eso y no la misma donde trabaja tu equipo todos los días, y que nadie renombre las columnas ni inserte filas en el medio.

Y una decisión de negocio que conviene tomar acá y no después: **qué pasa cuando el agente tiene que hacer algo, no solo decir algo.** Reservar el turno, descontar el stock, mandar la seña. Eso no sale andando de la caja en ningún sistema: es una conexión que se agrega. Lo que sí conviene es decidir desde el arranque cuál de esas acciones vale la pena automatizar, porque suele ser una sola y las demás son adorno.

## Cómo se prueba de verdad, antes de que lo vea un cliente

Acá está la práctica que más nos cambió el resultado, y no la vas a encontrar en un README.

No alcanza con charlar un rato con el agente y decir "anda bien". **Armá una lista de diez conversaciones tipo, escritas, y corrélas enteras cada vez que tocás el prompt.** Siempre las mismas. Cinco son las preguntas que más te llegan a vos, y las otras cinco son las incómodas:

1. La que pide descuento.
2. La que pregunta por algo que no vendés.
3. La que te trata mal.
4. La que pregunta por un plazo que no controlás.
5. La que insiste después de un no.

Anotá qué contestó en cada una. Cuando cambies algo del prompt para arreglar una, volvé a correr las diez: la mitad de las veces vas a descubrir que arreglaste una y rompiste otra. Eso es lo que un cliente descubriría por vos, en producción, sin avisarte.

Un agente sin este set de pruebas no está listo, aunque en la charla suelte parezca perfecto.

## Dónde encaja el agente: el mapa completo

El agente de WhatsApp es una pieza, no el sistema. Este es el recorrido real de un cliente y qué herramienta trabaja en cada tramo.

**El contenido trae gente, pero no a WhatsApp.** Llega a tu Instagram. Ahí el que trabaja es **ManyChat**: dispara por comentario en una publicación, por palabra clave o por mensaje directo, y contesta ahí adentro. Es la puerta de entrada, y es donde se filtra el curioso del que tiene un negocio.

**El agente de WhatsApp toma la conversación que ya vale.** Es la que llega con intención: precio, disponibilidad, turno. Ahí el agente cotiza, resuelve y toma los datos.

**La agenda.** Si tu venta necesita una llamada o un turno, el agente tiene que poder ofrecer horarios reales. Un enlace de agenda como Cal.com alcanza, y lo importante es que la disponibilidad salga de tu calendario de verdad y no de una lista escrita a mano que se desactualiza en una semana.

**El pegamento.** Cuando una consulta tiene que disparar varias cosas a la vez (guardar el lead, avisarte, mandar un correo, mover algo en el calendario), la pieza que las une es una herramienta de automatización como **n8n**. Se puede instalar en tu propio servidor y ahí los datos no salen de tu infraestructura, que es lo que suelen necesitar los negocios que manejan información de terceros.

**La fuente de verdad.** Una sola, editable por vos: la planilla de precios y condiciones. Todo lo demás lee de ahí.

El error clásico es armar el agente primero y pensar el resto después. Sale al revés: el agente contesta perfecto y no hay nadie escribiéndole, o contesta bárbaro y no queda registro de nada.

## La ventana de 24 horas, que rompe casi todos los seguimientos

Esto hay que saberlo antes de diseñar cualquier secuencia, y casi nadie lo sabe.

**WhatsApp solo te deja mandar mensajes de texto libre dentro de las veinticuatro horas posteriores al último mensaje de la persona.** Fuera de esa ventana hace falta una plantilla aprobada por Meta.

Para un agente que contesta, no es un problema: siempre está respondiendo a alguien que acaba de escribir. El problema aparece en el seguimiento, y es grave: **entran dos mensajes automáticos, no cinco.** Si armaste una secuencia de siete a lo largo de una semana, del tercero en adelante no llega ninguno y nadie te avisa. Vas a ver la secuencia "activa" en el panel y a nadie del otro lado.

Después de esas veinticuatro horas queda una sola puerta, que dura siete días y solo sirve para mensajes que escribe una persona a mano desde la bandeja. No es automatizable, y está bien que no lo sea: es exactamente el momento donde conviene que escribas vos.

La consecuencia práctica: diseñá el seguimiento para que los dos mensajes que sí entran hagan todo el trabajo, y lo que quede afuera tratalo como una tarea tuya, no del sistema.

## Cómo saber si el agente está funcionando

El panel de cualquier herramienta te va a mostrar un número lindo. Estos son los que sirven de verdad.

**Cuántas conversaciones llegaron al segundo mensaje.** Que alguien reciba tu primer mensaje no significa nada: hay que ver cuántos contestaron. Si de treinta personas te contestan menos de ocho, el problema es tu primer mensaje, no el resto del sistema.

**Cuántas llegaron al final.** El punto donde pediste el dato, el turno o la venta.

**Cuántas terminaron en algo que pasó de verdad.** Un turno en tu calendario, una visita, un pago. Este es el único número que importa, y se cuenta contra tu agenda o tu cobro, nunca contra el panel del proveedor.

Esa diferencia entre el panel y lo que pasó de verdad es donde se pierde el dinero: el panel cuenta como resultado a gente que nunca te escribió una segunda vez, y si tomás decisiones con ese número estás pagando por humo.

Un tercer número que conviene mirar una vez por semana: **en qué mensaje se caen las conversaciones.** Si la mitad se muere siempre en el mismo punto, ahí hay una frase mal escrita, y arreglarla vale más que cambiar de modelo o de herramienta.

## Qué no delegarle nunca

**Que cobre solo.** Puede decir el precio y mandar el medio de pago. Confirmar que entró la plata es tuyo.

**Que prometa plazos que no controlás.** "Te llega el martes" cuando el que entrega es un tercero es la forma más rápida de convertir una venta en un reclamo.

**Que hable de lo que no está escrito en su prompt.** Si no está definido arriba, la respuesta correcta es derivar, no improvisar.

**Que atienda sin que vos leas.** Al menos las primeras dos semanas, leé todas las conversaciones. No para intervenir: para descubrir las diez preguntas que no habías previsto, que son las que después convierten al agente en algo que de verdad vende.
