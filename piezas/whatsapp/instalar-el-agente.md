# Agente conversacional

**Tipo:** Agente · **Pieza 1 de 10**

> **Para vos:** esta pieza es la única de la carpeta que no se instala solo con un chat. Atiende en WhatsApp e Instagram, y para eso necesita tres cuentas y un flujo que ya viene armado en esta misma carpeta. Pasale este archivo y el archivo **`agente-de-whatsapp.n8n.json`** a tu inteligencia artificial y escribile: *"Guiame para instalar esto, paso a paso"*.

## Qué hace

Responde los mensajes que entran por WhatsApp y por Instagram con la información de tu negocio, recuerda lo que ya habló con cada persona, entiende los audios y, cuando el caso lo pide, le pasa la conversación a alguien de tu equipo y deja de responder.

## Qué deja funcionando

- Cada mensaje que entra recibe una respuesta en el mismo chat, en segundos.
- El agente averigua lo que tu negocio necesita saber y lleva a la persona al siguiente paso (agenda, pedido o vendedor).
- Cuando pide una persona, hay un reclamo o no sabe algo, la conversación queda marcada, tu equipo recibe el aviso y el agente no vuelve a escribir en ese chat hasta que ustedes lo decidan.

## Cómo funciona por dentro

```
La persona escribe (WhatsApp o Instagram)
        ↓
ManyChat recibe el mensaje y se lo pasa al flujo
        ↓
n8n: lee el mensaje → si es audio, lo pasa a texto → el agente responde con memoria de la charla
        ↓
ManyChat envía la respuesta en el mismo chat
        ↓
Si hace falta una persona: etiqueta "derivado-humano", aviso al equipo y el agente se frena
```

## Qué necesita

| Qué | Para qué | Cómo se paga |
|---|---|---|
| **ManyChat, plan Pro** | Es la conexión oficial con WhatsApp e Instagram. El plan gratis no tiene WhatsApp ni permite llamar a un flujo externo. | Por mes, según la cantidad de contactos. Se mira en manychat.com/pricing. |
| **n8n** (en la nube de n8n o en tu servidor) | Es donde corre el flujo del agente. | En la nube, por mes. En tu servidor, pagás solo el servidor. Se mira en n8n.io/pricing. |
| **Una clave de API de OpenAI** | Es la inteligencia artificial que escribe las respuestas y pasa los audios a texto. | Por uso: cada respuesta consume un poco de saldo. Se carga saldo en platform.openai.com. |
| **Tus canales conectados a ManyChat** | Instagram en cuenta profesional y, para WhatsApp, un número con cuenta de Meta Business. | Meta cobra aparte los mensajes de WhatsApp que envía el negocio. Se mira en la página de precios de WhatsApp Business. |

La suscripción de un chat de inteligencia artificial no sirve para esto: un agente que responde solo, a toda hora, va con clave de API.

Si todavía no conectaste los canales, hacelo primero con la guía **`conectar-whatsapp.md`**, en esta misma carpeta.

---

## Instalación

### Paso 1 · Escribí lo que el agente tiene que saber

Antes de tocar ninguna herramienta, respondé esto por escrito. Es lo que después va adentro del agente, y la calidad de estas respuestas es la calidad del agente.

1. ¿Qué vende tu negocio y a quién?
2. ¿Cuáles son las diez preguntas que más te hacen y qué respondés a cada una?
3. ¿Qué precios puede decir y cuáles no?
4. Zonas, horarios, formas de pago y plazos.
5. ¿Qué dos o tres datos definen si alguien es un cliente para vos?
6. ¿Cuál es el siguiente paso cuando el contacto sirve: un link de agenda, tomar el pedido, que lo llame un vendedor?
7. ¿En qué casos tiene que atender una persona, y quién?
8. ¿Qué no puede prometer nunca?

La guía **`decidir-antes.md`**, en esta misma carpeta, desarrolla cada punto.

### Paso 2 · Importá el flujo en n8n

1. En n8n, creá un flujo nuevo.
2. En el menú de los tres puntos, elegí **Import from File** y subí **`agente-de-whatsapp.n8n.json`**.
3. Vas a ver tres notas de colores: entrada, agente y salida. Los pasos que siguen van en ese orden.

### Paso 3 · Cargá las tres claves

**OpenAI.** En platform.openai.com creá una clave de API y cargá saldo. En n8n, abrí el nodo **Modelo de OpenAI**, creá la credencial con esa clave y elegí la misma credencial en el nodo **OpenAI - Transcribir**.

**ManyChat.** En ManyChat, entrá a **Settings → API** y generá la clave. En n8n, abrí el nodo **ManyChat - Responder**, creá una credencial de tipo **Header Auth** con estos dos valores y elegila también en **ManyChat - Etiqueta derivado-humano**:

- Name: `Authorization`
- Value: `Bearer ` seguido de tu clave (con un espacio en el medio)

Las claves las escribís vos. No se pegan en documentos compartidos ni en el chat con nadie.

### Paso 4 · Completá el agente

Abrí el nodo **Agente del negocio**. En el mensaje de sistema hay corchetes: reemplazá cada uno con lo que escribiste en el paso 1.

```
Sos parte del equipo de atención de [NOMBRE DEL NEGOCIO], que [QUÉ VENDE Y A QUIÉN].
Atendés por chat (WhatsApp o Instagram). Escribís como una persona del equipo: corto, claro y cercano.

# Lo que sabés del negocio
[productos o servicios, precios que se pueden decir, zonas, horarios,
formas de pago, plazos y las preguntas frecuentes con su respuesta]

# Cómo respondés
- Un solo mensaje por respuesta, de dos o tres líneas como máximo.
- Una sola pregunta por mensaje.
- Usá solo la información de arriba. Si falta un dato, no lo inventes.
- Nunca prometas precios, plazos ni descuentos que no estén arriba.

# Qué tenés que averiguar
[los dos o tres datos que definen si es un cliente para el negocio]
Cuando ya lo sabés, [siguiente paso].

# Cuándo pasás la charla a una persona
- Si pide hablar con una persona, si es un reclamo o si pregunta algo que no está arriba.
- [otros casos del negocio]
En esos casos avisá que la atiende alguien del equipo y terminá el mensaje con la marca [[HUMANO]].
```

La marca `[[HUMANO]]` no se borra: es la que usa el flujo para frenar al agente y avisar a tu equipo. La persona no la ve.

### Paso 5 · Activá el flujo y copiá la dirección

1. Activá el flujo con el interruptor de arriba a la derecha.
2. Abrí el nodo **Webhook - Mensaje de ManyChat** y copiá la **Production URL**. Termina en `/webhook/agente-conversacional`.

### Paso 6 · Conectá ManyChat con el flujo

Se hace una vez por canal. Para WhatsApp:

1. En ManyChat, entrá a **Automation** y abrí la **Default Reply** de WhatsApp. Es la respuesta que se dispara con cualquier mensaje que no tiene otra automatización.
2. En la frecuencia, elegí que se dispare **cada vez** que la persona escribe. Si queda en una vez por día, el agente contesta el primer mensaje y después se calla.
3. Primer paso de la automatización, una **condición**: la etiqueta `derivado-humano` **no** está puesta. Si está puesta, la automatización termina ahí.
4. Segundo paso, una acción **External Request**:
   - Método: `POST`
   - Dirección: la que copiaste, con `?canal=whatsapp` al final.
   - Cuerpo: tocá **Add Full Contact Data**.
5. Publicá la automatización.

Para Instagram, lo mismo en la **Default Reply** de Instagram, con `?canal=instagram` al final de la dirección.

ManyChat cambia los nombres de los botones cada tanto. Si no encontrás alguno, pedile a tu inteligencia artificial que busque el paso en la ayuda oficial de ManyChat.

### Paso 7 · Armá el pase a una persona

1. En ManyChat, creá la etiqueta `derivado-humano`, escrita así, en minúsculas y con guion.
2. Creá una automatización que se dispare cuando se pone esa etiqueta y que le avise a quien atiende: una notificación al equipo y la conversación asignada a esa persona.
3. Definí cuándo vuelve el agente: cuando tu equipo termina de atender, saca la etiqueta a mano. Desde ese momento el agente responde otra vez.

### Paso 8 · Probalo con un mensaje real

Escribile al número del negocio, o a la cuenta de Instagram, desde otro teléfono. Probá estos cinco casos:

| Probás | Tiene que pasar |
|---|---|
| Una pregunta frecuente | Responde con tu información, en un solo mensaje corto |
| Una pregunta que no está en la información | No inventa: pregunta o pasa la charla |
| Un audio | Responde a lo que dijiste en el audio |
| "Quiero hablar con una persona" | Avisa, queda la etiqueta `derivado-humano`, llega el aviso y no vuelve a responder |
| Tres mensajes de la misma charla, separados | Se acuerda de lo anterior |

Si no responde, abrí **Executions** en n8n: ahí se ve en qué nodo se frenó y por qué. Los tres motivos más comunes son la clave de ManyChat mal cargada, el saldo de OpenAI en cero y la Default Reply sin publicar.

---

## Instrucciones para la inteligencia artificial

Si el dueño te pasó este archivo, guialo por los ocho pasos de arriba, de a uno, y esperá su confirmación antes de avanzar.

- Empezá por el paso 1: hacele las ocho preguntas de a una y armá con sus respuestas el mensaje de sistema completo, con los corchetes ya reemplazados, para que lo pegue en el paso 4.
- No le pidas las claves ni le digas que te las pegue: las carga él en n8n.
- Si puede compartirte la pantalla o una captura, pedísela cuando se trabe. Si no encuentra un botón, buscá el paso en la ayuda oficial de ManyChat o de n8n antes de responder.
- No des por instalada la pieza hasta que los cinco casos del paso 8 salgan bien.

## Reglas que no se rompen

- El agente responde solo con la información que le cargaste. Lo que no sabe, lo pregunta o lo pasa.
- Lo que es reclamo, enojo o pedido de una persona, lo atiende una persona.
- Las primeras dos semanas, leé todas las conversaciones. Ahí aparecen las preguntas que no habías previsto, y con eso se ajusta el mensaje de sistema.
- Las claves las escribe el dueño y no se comparten.

## Lo que esta versión no hace

- **No escribe primero.** Solo responde cuando la persona escribe. En WhatsApp, pasadas 24 horas del último mensaje de la persona, solo se le puede escribir con un mensaje aprobado de antemano por Meta. Por eso los seguimientos van aparte.
- **No junta mensajes seguidos.** Si alguien manda tres mensajes cortos uno atrás del otro, responde a cada uno.
- **La memoria vive dentro de n8n.** Si n8n se reinicia, las charlas en curso arrancan sin historial. Para que quede guardada, se cambia el nodo **Memoria de la charla** por una memoria con base de datos.
- **No carga los contactos en una planilla ni consulta precios o stock en vivo.** Trabaja con lo que está escrito en el mensaje de sistema.

## Listo cuando

Los cinco casos del paso 8 salen bien y, durante una semana, quien atiende está de acuerdo con las respuestas y con los casos que el agente le pasó.
