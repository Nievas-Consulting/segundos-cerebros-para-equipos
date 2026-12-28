# Cómo conectar tu agente de IA a WhatsApp, Instagram y Messenger con ManyChat (paso a paso)

Tener un agente de IA no sirve de nada si no está donde te escriben tus clientes. Esta guía es el paso a paso para dejarlo conectado a tus tres canales (WhatsApp, Instagram y Messenger) desde un solo lugar: ManyChat. Sin escribir una línea de código, con las conexiones oficiales de Meta y sin arriesgar tu número.

La idea de fondo es simple: ManyChat es el lugar donde se juntan tus redes y tu agente. Conectás una sola vez cada canal y a partir de ahí manejás todo desde un mismo panel.

---

## Antes de empezar: lo que tenés que tener listo

Si te falta algo de esto, conseguilo antes de abrir ManyChat. Te ahorra dar vueltas.

- **Instagram en cuenta profesional** (Business o Creator). La cuenta personal no se puede conectar. Se cambia gratis desde Configuración, Cuenta, Cambiar a cuenta profesional. Lleva dos minutos.
- **Una página de Facebook del negocio**, con vos como administrador. ManyChat conecta a través de la página, no de tu perfil personal.
- **Para WhatsApp: un número y una cuenta de Meta Business** (Business Manager) donde seas admin. Podés usar el número que ya tenés en la app de WhatsApp Business (con coexistencia) o uno dedicado. Más abajo lo explico.
- **El plan correcto de ManyChat.** WhatsApp y la IA no vienen en el plan gratis ni en el más barato. Arranco por acá porque es donde más gente se confunde.

---

## El plan que sirve (y el que no te alcanza)

ManyChat tiene varios planes. Para un agente con IA que atienda en WhatsApp además de Instagram y Messenger, el plan que sirve es **Pro**.

- **Free:** para probar. Pocos contactos, dos canales, sin WhatsApp y sin IA.
- **Essential:** dos canales, tampoco trae WhatsApp ni IA.
- **Pro:** es el que necesitás. Habilita WhatsApp, suma un tercer canal y da acceso a la IA de ManyChat. Según el plan y la cuenta, esa capa de IA puede venir incluida o sumar un costo aparte: confirmalo antes de pagar.
- **Business y Advanced:** para volumen alto y equipos. No hacen falta para arrancar.

Los precios cambian: miralos en la página oficial, https://manychat.com/pricing.

Dos cosas que conviene saber de entrada:

1. **El plan más barato no cubre.** No tiene WhatsApp ni IA. El piso real para este caso es el Pro.
2. **Los mensajes de WhatsApp se pagan aparte** del plan de ManyChat. Meta cobra los mensajes que manda el negocio, con una tarifa que depende del país y del tipo de mensaje. Mirá la tarifa vigente en la página oficial de WhatsApp Business antes de calcular el costo total.

Mi recomendación: armá y probá todo lo que puedas antes de pagar, y pasá a Pro recién cuando tengas el agente listo para atender.

---

## Por qué ManyChat y no un bot "por afuera"

Esta es la parte que casi nadie te explica y es la que te cuida el número.

ManyChat es **Meta Business Partner oficial** y trabaja con las APIs oficiales de Instagram, Messenger y WhatsApp. Eso significa que tus automatizaciones corren dentro de las reglas de Meta, no por una puerta trasera. Los bots truchos que se conectan por afuera de la API oficial son los que hacen que Meta te limite o te bloquee el número, porque violan las reglas de la plataforma.

La verdad completa: ser partner oficial no es un escudo mágico. Si automatizás de forma agresiva (demasiados mensajes muy rápido, comentarios masivos iguales copiados y pegados, muchas cuentas a la vez), te podés meter en problemas igual. La diferencia real es que con ManyChat usás la vía oficial y jugás dentro de las reglas; cumplirlas sigue siendo tu responsabilidad. Usado con criterio, es la forma segura de automatizar.

---

## El paso a paso

### Paso 1: Crear la cuenta de ManyChat

Entrá a manychat.com y abrí una cuenta. En el onboarding te va a pedir conectar un primer canal. Si recién arrancás, empezá por Instagram, que es el más rápido. Los otros los sumás después desde Settings, Channels.

### Paso 2: Conectar Instagram

Requisito: la cuenta tiene que ser **Business o Creator** (la personal no conecta).

Tenés tres formas de conectarla:

- **Vía Meta (la recomendada):** desbloquea lo último, como responder al que te sigue y el seguimiento por la Conversion API. Necesita que tu Instagram esté dentro de un portfolio de Meta Business.
- **Vía Instagram (la más rápida):** no te pide cuenta de Meta Business, pero algunas funciones avanzadas quedan limitadas. Perfecta para arrancar.
- **Vía Meta Business Suite:** para casos más avanzados.

Si dudás, empezá por "Vía Instagram" para probar y pasás a "Vía Meta" cuando quieras las funciones completas. Una vez conectada, ManyChat puede automatizar tanto los DMs como los comentarios de tus posts y reels.

Tip: en la app de Instagram, entrá a Configuración, Mensajes, y activá el permiso de acceso a mensajes. Si está apagado, las herramientas no pueden leer tus DMs.

### Paso 3: Conectar Messenger (Facebook)

Requisito: una **página de Facebook** del negocio (no un perfil personal ni un grupo), y que tengas **control total de la página** como administrador. Con permisos parciales no conecta.

En ManyChat entrá a Settings, Channels, Facebook, y seguí el login eligiendo la página del negocio.

Dato clave: cada cuenta de ManyChat se conecta a **una sola** página de Facebook y a **una sola** cuenta de Instagram. Si manejás varias páginas o varios negocios, cada uno necesita su propia cuenta de ManyChat.

### Paso 4: Conectar WhatsApp

Acá hay dos caminos. Elegí según tu situación.

**Camino A: Coexistencia (el mismo número que ya tenés en la app de WhatsApp Business)**

Es la forma nueva y la más cómoda: conectás el número que ya venís usando en la app de WhatsApp Business, sin perder tus contactos, tu historial ni tu insignia verificada. Seguís usando la app normalmente y ManyChat automatiza en paralelo.

Lo que tenés que saber:

- Sirve para números que **ya están en uso** en la app de WhatsApp Business. Un número nuevo, sin actividad previa, no entra por acá.
- Tené la **app de WhatsApp Business actualizada** a la última versión antes de empezar.
- Está disponible en Latinoamérica (Argentina incluida).
- Sigue en **beta**: mientras esté así, las listas de difusión de la app quedan en modo solo lectura (los envíos masivos los hacés desde ManyChat). Y no es retroactiva: si ya conectaste un número por la vía clásica, no lo podés pasar a coexistencia sin arrancar de cero.

**Camino B: Número dedicado por la API oficial (Cloud API)**

Es la vía clásica: conectás un número a través de la plataforma de WhatsApp Business de Meta. Sirve para un número nuevo o para uno tuyo que dediques solo a esto.

Requisitos:

- Estar en un plan pago de ManyChat (Pro en adelante).
- Una cuenta de **Meta Business Manager** donde seas admin con acceso total.
- El número **no puede tener otro proveedor ni otro método de pago de WhatsApp API** asignado. Al conectarlo, ManyChat queda como tu proveedor oficial.

La conexión en sí suele tardar minutos.

**Sobre la verificación de negocio de Meta (para cualquiera de los dos caminos):**

No es obligatoria para conectar, pero sí muy recomendada. Sin verificar tu negocio con Meta quedás limitado a **250 conversaciones por mes**. Verificado, ese tope sube a 1.000 o más. Si esperás volumen, verificá desde el arranque.

### Paso 5: Probar que quedó bien conectado

Antes de darlo por hecho, comprobá cada canal:

- **Instagram:** comentá la palabra clave en un post desde otra cuenta, o mandate un DM de prueba, y confirmá que ManyChat lo recibe.
- **Messenger:** escribile a la página desde otro perfil y verificá que entra al inbox de ManyChat.
- **WhatsApp:** mandá un mensaje al número desde otro teléfono y confirmá que aparece en ManyChat.

Si un canal no responde, casi siempre es un permiso: cuenta que no es profesional, rol que no es administrador, o el acceso a mensajes desactivado.

---

## Errores y trampas que conviene esquivar

1. **Querer WhatsApp en el plan barato.** WhatsApp arranca en Pro. El Free y el Essential no lo tienen.
2. **Olvidar que Meta cobra los mensajes de WhatsApp aparte.** El plan de ManyChat es una cosa; el costo por conversación de Meta es otra.
3. **No verificar el negocio** y chocar con el tope de 250 conversaciones por mes.
4. **Conectar con Instagram personal o con una página donde tenés permisos parciales.** Tiene que ser cuenta profesional y rol de administrador con control total.
5. **Pensar que una cuenta de ManyChat te sirve para varias páginas o negocios.** Es una página y una cuenta de IG por cuenta de ManyChat.
6. **Creer que ser partner de Meta te vuelve intocable.** Si automatizás de forma agresiva, te limitan igual. Usá la herramienta con criterio.

---

## Ya conectaste. ¿Y ahora?

Conectar es la mitad del trabajo. La otra mitad es el agente que responde ahí adentro.

Eso está en esta misma carpeta: **`instalar-el-agente.md`**, con el flujo listo para importar y el paso a paso para unirlo con lo que acabás de conectar.

Conectás tus canales con esta guía e instalás el agente con esa pieza. En ese orden.

---

## Links del recurso

- ManyChat: https://manychat.com
- Planes y precios de ManyChat: https://manychat.com/pricing
