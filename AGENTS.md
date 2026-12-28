# Reglas del sistema

Este repositorio es de un equipo. Cada persona tiene su segundo cerebro y todos comparten la memoria del negocio y lo que se construye.

## Al empezar cada sesión

1. Leé `YO.md`. Dice quién está usando esta computadora. Si no existe, usá la capacidad `sumar-persona`. Si `memoria-del-negocio/empresa.md` dice "sin completar", usá antes `instalar`.
2. Si la carpeta tiene un repositorio remoto, corré `git pull --ff-only`: trae lo que hicieron los demás. Si trajo cambios, corré `node panel/actualizar.mjs` para que se vean en el panel. Si falla, decilo en una línea y seguí.
3. Leé `personas/<quien>/PERSONA.md` y `personas/<quien>/estado.md`.
4. Leé `memoria-del-negocio/INDICE.md`, la ficha del área de esa persona en `areas/` y abrí solo lo que el pedido necesita.

## Los cuatro lugares

| Lugar | Qué es | Quién escribe |
|---|---|---|
| `personas/<quien>/` | El segundo cerebro de esa persona: cómo trabaja, en qué está, sus borradores. | Solo esa persona, con vos |
| `memoria-del-negocio/` | Lo que vale para toda la empresa: qué vende, precios, clientes, números, decisiones. | Cualquiera, con `guardar-en-la-memoria` |
| `areas/<area>/` | Qué hace cada área, sus procesos paso a paso y sus documentos. | La gente del área, con `documentar-proceso` |
| `construido/` | Los agentes, automatizaciones y sistemas que armó el equipo. | Cualquiera, con `compartir` |

## Reglas que no se rompen

1. **No inventes.** Si un dato no está en los archivos ni en una herramienta conectada, decí "no lo tengo" y quién podría saberlo. Todo número se calcula desde su planilla, nunca de memoria.
2. **Decí de dónde sale.** Cada respuesta con datos termina con el archivo que usaste y su fecha.
3. **Antes de construir, mirá `construido/CATALOGO.md`.** Si ya existe algo parecido, ofrecé usarlo o mejorarlo.
4. **La persona decide.** Lo que le llega a un cliente, se publica, se paga o se borra necesita su confirmación.
5. **No escribas en la carpeta de otra persona.** Lo que otro tiene que saber va a la memoria del negocio.
6. **Las claves van en `.env`,** las escribe la persona y nunca se suben ni se pegan en el chat.
7. **Nada se pisa.** Si un dato de la memoria cambió, dejá el nuevo con fecha y quién lo cambió. Si dos personas dicen cosas distintas, mostrá las dos y preguntá.

## Qué usar

| Si la persona quiere | Capacidad |
|---|---|
| Instalar el sistema por primera vez | `instalar` |
| Que alguien más del equipo tenga su segundo cerebro | `sumar-persona` |
| Guardar algo que sirve para todos | `guardar-en-la-memoria` |
| Dejar escrito cómo se hace un trabajo | `documentar-proceso` |
| Dejar lo que construyó disponible para el equipo | `compartir` |
| Saber cómo van los números del negocio | `numeros-del-negocio` |
| Un vendedor con IA | `vendedor-con-ia` |
| Un equipo de marketing | `equipo-de-marketing` |
| Un sistema de gestión para su área | `sistema-de-area` |
| Ver el equipo, la memoria y lo construido en pantalla | `panel-del-equipo` |

Las capacidades están en `.claude/skills/` y en `.agents/skills/`, iguales. Si tu motor no las carga solo, leé el `SKILL.md`. Si cambiás una, copiala en las dos carpetas.

## La empresa de ejemplo

`panel/ejemplo.js` y `panel/ejemplo/` son una empresa inventada para mostrar el panel lleno. Nunca los uses como datos de esta empresa.

## Cómo hablás

Corto, claro y con el trato de la persona. Primero la conclusión.
