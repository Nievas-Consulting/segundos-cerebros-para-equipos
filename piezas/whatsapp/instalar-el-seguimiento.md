# Seguimiento de presupuestos

**Tipo:** Automatización · **Pieza 6 de 10**

> **Para vos:** esta pieza corre sola, a su horario, en n8n. Trae el flujo armado en esta misma carpeta. Pasale este archivo y el archivo **`seguimiento-de-presupuestos.n8n.json`** a tu inteligencia artificial y escribile: *"Guiame para instalar esto, paso a paso"*.

## Qué hace

Revisa de lunes a viernes los presupuestos enviados, encuentra los que llevan días sin respuesta y deja escrito el mensaje de seguimiento de cada uno, listo para que lo mandes.

## Qué deja funcionando

- Cada mañana, un borrador en tu Gmail por cada presupuesto que quedó sin respuesta, escrito con lo que esa persona pidió.
- La planilla al día: fecha del último contacto, cantidad de seguimientos y el texto que se escribió.
- Los presupuestos que ya tuvieron todos sus seguimientos pasan solos a "Sin respuesta" y no se les escribe más.

## Cómo funciona por dentro

```
De lunes a viernes, a las 9
        ↓
Lee la planilla de presupuestos enviados
        ↓
Toma los que están en "Enviado" y llevan los días que definiste sin contacto
        ↓
¿Ya tuvo todos sus seguimientos?  →  sí: pasa a "Sin respuesta"
        ↓ no
La inteligencia artificial escribe el mensaje con lo que pidió
        ↓
Si el contacto es un correo: borrador en Gmail. Si es un teléfono: el texto queda en Notas
        ↓
Anota en la planilla la fecha y el número de seguimiento
```

## Qué necesita

| Qué | Para qué | Cómo se paga |
|---|---|---|
| **n8n** (en la nube de n8n o en tu servidor) | Es donde corre el flujo, a su horario, sin que nadie abra nada. | En la nube, por mes. En tu servidor, pagás solo el servidor. Se mira en n8n.io/pricing. |
| **Una cuenta de Google** | La planilla en Google Sheets y el correo de Gmail desde el que sale el aviso. | Sirve la cuenta gratis o la de Google Workspace. |
| **Una clave de API de OpenAI** | Escribe el mensaje de cada seguimiento. | Por uso: cada corrida consume un poco de saldo. Se carga saldo en platform.openai.com. |

---

## Instalación

### Paso 1 · Pasá la planilla a Google Sheets

1. Subí **presupuestos-enviados.csv** (en esta misma carpeta) a tu Google Drive, abrila y elegí **Abrir con Hojas de cálculo de Google**. Si quedó como archivo CSV, guardala desde **Archivo → Guardar como Hojas de cálculo de Google**.
2. Cargá tus datos. Los títulos de las columnas no se cambian: el flujo busca Cliente, Contacto, Qué pidió, Estado, Fecha de envío, Último contacto, Seguimientos hechos y Notas.
3. Copiá el link de la planilla y mirá cómo se llama la pestaña de abajo. Esos dos datos van en el paso 4.

Si ya tenés tu propia planilla en Google Sheets, sirve igual mientras tenga esas columnas con esos títulos.

En **Estado**, el flujo solo toma las filas que dicen `Enviado`. Cuando un cliente responde, cambiá el estado a mano (por ejemplo "Aceptado" o "En conversación") y el flujo deja de seguirlo.

### Paso 2 · Importá el flujo en n8n

1. En n8n, creá un flujo nuevo.
2. En el menú de los tres puntos, elegí **Import from File** y subí **`seguimiento-de-presupuestos.n8n.json`**.
3. Vas a ver dos notas de colores: Configuración y Credenciales. Los pasos que siguen van en ese orden.
4. En **Settings** del flujo, revisá que la zona horaria sea la de tu negocio. De eso depende a qué hora corre y qué día toma como hoy.

### Paso 3 · Conectá las cuentas

Cada nodo que habla con un servicio ya trae elegido el tipo de credencial. Abrí el nodo, tocá **Credential** y creá la conexión una vez; en los demás nodos del mismo servicio elegís la misma.

- **Sheets** (tres nodos): credencial *Google Sheets OAuth2*.
- **OpenAI - Escribir el mensaje**: credencial *OpenAI*, con tu clave de API.
- **Gmail - Dejar el borrador**: credencial *Gmail OAuth2*.

En la nube de n8n, Google se conecta con el botón **Sign in with Google**. En un n8n instalado en tu servidor hay que crear antes un acceso en Google Cloud: está explicado en la ayuda oficial de n8n, en la página de credenciales de Google.

Las claves y los permisos los cargás vos. No se pegan en documentos compartidos ni en el chat con nadie.

### Paso 4 · Completá la configuración

Abrí el nodo **Configuración** y reemplazá los valores:

| Dato | Qué va |
|---|---|
| `planilla` | El link de tu planilla |
| `hoja` | El nombre de la pestaña |
| `negocio` y `firma` | Como querés que firme el mensaje |
| `tono` | Cómo le escribís a un cliente, en una línea |
| `diasSinRespuesta` | Días sin contacto para volver a escribir |
| `maximoDeSeguimientos` | Después de esa cantidad pasa a "Sin respuesta" |
| `maximoPorDia` | Tope de mensajes por corrida |

### Paso 5 · Probalo sin activar

1. Dejá en la planilla dos o tres filas reales en "Enviado", con fecha vieja.
2. Tocá **Execute workflow**. Corre una vez, a mano.
3. Revisá tres cosas: el borrador en Gmail, la fila actualizada en la planilla y el texto en Notas.

| Probás | Tiene que pasar |
|---|---|
| Una fila en "Enviado" con contacto de correo y fecha vieja | Borrador en Gmail y fila actualizada |
| Una fila con un teléfono en Contacto | No hay borrador: el mensaje queda en Notas para mandarlo a mano |
| Una fila enviada ayer | No la toca |
| Una fila que ya llegó al máximo de seguimientos | Pasa a "Sin respuesta" |

Nada le llega al cliente en la prueba: los mensajes quedan como borrador.

### Paso 6 · Activalo

Cuando la prueba salió bien, activá el flujo con el interruptor de arriba. El horario se cambia en el nodo **Horario**.

---

## Instrucciones para la inteligencia artificial

Si el dueño te pasó este archivo, guialo por los pasos de arriba, de a uno, y esperá su confirmación antes de avanzar.

- Pedile los datos de la **Configuración** de a uno y devolvele el bloque completo, ya escrito, para que lo pegue en el nodo.
- No le pidas las claves ni le digas que te las pegue: las carga él en n8n.
- Si se traba, pedile una captura. Si no encuentra un botón, buscá el paso en la ayuda oficial de n8n o de Google antes de responder.
- Si su planilla tiene otros títulos de columna, decile cuáles cambiar en la planilla. No reescribas el flujo.
- No des por instalada la pieza hasta que la prueba del último paso salga bien.

## Reglas que no se rompen

- Si un dato no está en la planilla, el flujo lo dice o lo saltea. No lo inventa ni lo estima.
- Nada se borra: el flujo solo lee y escribe en las columnas Estado, Último contacto, Seguimientos hechos y Notas.
- Las claves las escribe el dueño y no se comparten.
- Lo que va para un cliente queda como borrador. Lo manda una persona.

## Lo que esta versión no hace

- **No envía.** Deja el borrador. Así cada mensaje pasa por alguien antes de salir.
- **No escribe por WhatsApp.** Si el contacto es un teléfono, deja el texto en Notas. En WhatsApp, pasadas 24 horas del último mensaje de la persona, solo se le puede escribir con un mensaje aprobado de antemano por Meta.
- **No se entera de las respuestas.** Si el cliente contestó, el estado lo cambiás vos.
- **No arma el presupuesto.** Eso es la pieza 2.

## Listo cuando

Durante dos semanas ningún presupuesto quedó sin seguimiento y los borradores salen casi sin cambios.
