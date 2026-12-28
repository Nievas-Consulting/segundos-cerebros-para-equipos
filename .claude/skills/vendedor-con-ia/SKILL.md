---
name: vendedor-con-ia
description: "Arma un vendedor con IA que atiende WhatsApp, cotiza con la lista de precios y hace seguimiento. Usala cuando digan 'quiero un vendedor con IA', 'que atienda WhatsApp', 'que cotice solo'."
---

# Un vendedor con IA

Se arma y se prueba acá, hablando. Después se conecta a WhatsApp.

## Primero, acá

1. Leé `empresa.md`, `precios.csv`, `clientes.csv` y `aprendido/`. Preguntá solo lo que falte: qué datos dicen que alguien es cliente, cuál es el siguiente paso y cuándo atiende una persona.
2. Escribí `construido/vendedor-con-ia/instrucciones.md`: quién es, cómo habla, qué vende, precios y condiciones con su fuente, qué no promete, cuándo deriva y cómo hace el seguimiento (cuántos mensajes, cada cuánto y cuándo para).
3. Probalo en el chat con cinco clientes: el que pide precio, el que regatea más de lo permitido, el que pregunta algo que no está, el que se queja y el que deja de contestar. Mostrá las cinco charlas.
4. Corregí con lo que diga la persona y volvé a probar.

## Después, WhatsApp

5. Los flujos están en `piezas/whatsapp/`. Seguí `conectar-whatsapp.md`, `instalar-el-agente.md` e `instalar-el-seguimiento.md`, de a un paso. Necesita ManyChat, n8n y una clave de API: son cuentas de la empresa y tienen costo. Decíselo antes de empezar.
6. No lo des por funcionando hasta que responda bien desde otro teléfono.
7. Usá `compartir`. Cuando alguien cambie un precio en la memoria, las instrucciones del vendedor se actualizan desde ahí.
