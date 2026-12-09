# Dr. Luis Diego Carazo

Sitio médico servido por Vercel. La agenda real vive en Huli y Sofi conversa con pacientes desde un único chat.

## Flujo productivo

- Páginas públicas: `index.html`, `ginecologia.html`, `faq.html`, `articulos.html`.
- Agenda nueva: enlace directo al calendario oficial Huli del doctor.
- Revisión de cita: Sofi verifica cédula y correo o teléfono del expediente antes de consultar citas en Huli.
- Disponibilidad: Sofi pregunta el día deseado (por ejemplo, "8 de octubre") y consulta las dos sedes solo para esa fecha. Si se piden "próximos espacios" sin fecha, busca directamente la primera semana con opciones dentro de cuatro semanas.
- Reserva: Sofi solicita nombre, cédula, teléfono y correo; vuelve a comprobar el espacio y crea expediente/cita en Huli tras la confirmación explícita.
- Información general: respuestas frecuentes aprobadas sin OpenAI. Solo preguntas informativas largas utilizan `gpt-5.4-nano`, con salida limitada a 140 tokens y sin datos de pacientes.
- Páginas internas heredadas (`agenda.html`, `login.html`, `admin.html`, `citas.html`) quedaron como referencias operativas sin agenda local ni usuarios locales.

## Variables y secretos

En Vercel, configurar estas variables solo para Production. No incluirlas en Preview: ese ambiente no debe crear expedientes ni citas reales. No commitear valores reales.

- `HULI_API_KEY`: secreto de la API de Huli.
- `HULI_ORGANIZATION_ID`: organización autorizada.
- `HULI_DOCTOR_ID`: doctor autorizado.
- `OPENAI_API_KEY`: opcional; sin ella Sofi responde con contenido aprobado y no consume tokens. La clave compartida anteriormente en un chat debe rotarse antes de volver a usarla.
- `DIAGNOSTICS_TOKEN`: opcional; no activar diagnósticos en producción salvo una revisión puntual.

Variables no sensibles recomendadas:

- `HULI_ORGANIZATION_ID`: `562`
- `HULI_DOCTOR_ID`: `542`
- `HULI_LOOKBACK_DAYS`: `0`
- `HULI_LOOKAHEAD_DAYS`: `14`
- `OPENAI_MODEL`: `gpt-5.4-nano`
- `ENABLE_DIAGNOSTICS`: usar `true` solo temporalmente para pruebas.

## Diagnóstico Huli

El diagnóstico está protegido. Use una de estas opciones:

- Definir `ENABLE_DIAGNOSTICS=true` temporalmente.
- Definir `DIAGNOSTICS_TOKEN` y llamar `/api/appointment-chat?mode=diagnostics&token=TOKEN&query=CEDULA`.

La respuesta nunca debe mostrar el API key, JWT ni cédula completa.

## Desarrollo

```bash
node scripts/build-vercel.mjs
node --check app.js
node --check worker.js
node --check functions/api/appointment-chat.js
node --test tests/appointment-chat.test.mjs tests/vercel-adapter.test.mjs
```

## Deploy en Vercel

`vercel.json` genera `dist/` con los archivos públicos y `api/appointment-chat.js` ejecuta Sofi como Vercel Function. El proyecto se conecta a `alanuza16-dev/dr-carazo-centro-laser`, con `main` como rama productiva, y se asigna a `doctorcarazo.com`. Cloudflare se conserva temporalmente para rollback, pero el dominio nuevo no depende de su Worker.
