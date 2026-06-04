# Landing Page para Taller Mecánico General — WebPC Demo

## Objetivo del proyecto

Crear una landing page profesional, sencilla, rápida y optimizada para móvil para un taller mecánico local ficticio.

La finalidad de esta landing es servir como demo comercial para WebPC, mostrando a posibles talleres cómo podría ser una web moderna enfocada a conseguir llamadas, WhatsApps y solicitudes de cita.

La web debe estar preparada para desplegarse fácilmente en Vercel.

---

## Stack recomendado

Usar:

- Next.js con App Router
- TypeScript
- Tailwind CSS
- Componentes simples y reutilizables
- Sin base de datos
- Sin backend complejo
- Sin librerías pesadas innecesarias
- Optimización para carga rápida
- Diseño responsive mobile-first

No usar:

- Animaciones pesadas
- Carruseles complejos
- Dependencias innecesarias
- Imágenes muy pesadas
- Sistemas de login
- Pasarelas de pago
- CMS

---

## Nombre ficticio del negocio

Nombre de la demo:

**Taller Motor Norte**

Eslogan:

**Tu taller mecánico de confianza para revisiones, averías y mantenimiento del coche.**

---

## Estilo visual

La web debe tener un diseño limpio, profesional y local.

### Colores

Usar una paleta basada en:

- Blanco: fondo principal
- Gris muy claro: secciones alternas
- Gris oscuro: textos principales
- Negro suave: titulares
- Rojo: color de acento para botones, iconos y llamadas a la acción

Colores sugeridos:

- Fondo principal: `#FFFFFF`
- Fondo secundario: `#F5F5F5`
- Texto principal: `#1F2937`
- Texto secundario: `#4B5563`
- Rojo principal: `#DC2626`
- Rojo oscuro hover: `#B91C1C`
- Bordes suaves: `#E5E7EB`

### Tipografía

Usar una fuente moderna y legible. Puede usarse la fuente por defecto de Next.js o una fuente tipo Inter si ya viene configurada.

La prioridad es que cargue rápido y se lea bien en móvil.

---

## Tono del contenido

El tono debe ser:

- Claro
- Cercano
- Profesional
- Directo
- Orientado a conversión
- Sin frases exageradas
- Sin sonar a empresa gigante

El taller debe parecer local, serio y de confianza.

---

## Objetivo de conversión

La landing debe buscar principalmente que el usuario haga una de estas acciones:

1. Llamar al taller
2. Escribir por WhatsApp
3. Pedir cita mediante formulario
4. Ver ubicación
5. Consultar servicios

En móvil debe ser especialmente fácil contactar.

---

## Estructura de la landing

Crear una única página principal en `/`.

La página debe incluir las siguientes secciones:

---

# 1. Header

Header fijo o semi-fijo en la parte superior.

Debe incluir:

- Logo textual: **Taller Motor Norte**
- Navegación sencilla:
  - Inicio
  - Servicios
  - Opiniones
  - Contacto
- Botón destacado:
  - **Pedir cita**

En móvil, la navegación puede simplificarse. No es obligatorio crear menú hamburguesa si complica demasiado. Priorizar simplicidad y carga rápida.

---

# 2. Hero principal

Sección inicial muy clara.

Contenido:

## Título

**Taller mecánico en tu zona para cuidar tu coche sin complicaciones**

## Subtítulo

**Revisiones, averías, neumáticos, diagnosis y mantenimiento con atención cercana, presupuesto claro y cita rápida.**

## Botones principales

- **Pedir cita**
- **Llamar ahora**

El botón “Llamar ahora” debe usar un enlace tipo:

`tel:+34911111111`

El botón “Pedir cita” debe llevar al formulario de contacto de la misma página.

## Elementos de confianza

Mostrar 3 o 4 pequeños puntos:

- Presupuesto claro antes de reparar
- Atención cercana y profesional
- Cita rápida
- Taller multimarca

## Imagen o bloque visual

Incluir un bloque visual representando un taller mecánico. Puede ser:

- Un placeholder con fondo gris y texto
- Un bloque con icono grande de coche/herramienta
- Una imagen local si se incluye en `/public`

No depender de imágenes externas para evitar problemas.

---

# 3. Barra de acciones rápida

Crear una pequeña sección visible, especialmente útil en móvil, con tres acciones:

- Llamar
- WhatsApp
- Cómo llegar

Enlaces:

- Llamar: `tel:+34911111111`
- WhatsApp: `https://wa.me/34911111111`
- Cómo llegar: enlace genérico a Google Maps

Esta sección debe destacar visualmente, pero sin ser agresiva.

En móvil, opcionalmente crear una barra fija inferior con:

**Llamar | WhatsApp | Cómo llegar**

Si se implementa, debe tener buen contraste y no tapar el contenido principal.

---

# 4. Sección de confianza

Título:

**Un taller local para mantener tu coche en buenas manos**

Texto:

**En Taller Motor Norte trabajamos con un trato directo, explicaciones claras y soluciones adaptadas a cada vehículo. Nuestro objetivo es que sepas qué necesita tu coche antes de realizar cualquier reparación.**

Mostrar tarjetas o bloques con:

1. **Presupuesto previo**
   - Te explicamos la reparación antes de empezar.

2. **Trato cercano**
   - Atención directa y comunicación sencilla.

3. **Mantenimiento completo**
   - Revisiones, averías, neumáticos y diagnosis.

4. **Compromiso local**
   - Servicio pensado para conductores de la zona.

---

# 5. Servicios destacados

Título:

**Servicios de taller**

Subtítulo:

**Todo lo que necesitas para el mantenimiento y reparación de tu vehículo en un mismo lugar.**

Crear una cuadrícula responsive con tarjetas.

Servicios principales:

## Revisión y mantenimiento

Texto:
**Cambio de aceite, filtros, niveles y revisión general para alargar la vida de tu coche.**

## Diagnosis electrónica

Texto:
**Detectamos avisos, fallos de motor y problemas electrónicos mediante equipos de diagnosis.**

## Frenos y suspensión

Texto:
**Revisión y sustitución de pastillas, discos, amortiguadores y elementos de seguridad.**

## Neumáticos

Texto:
**Cambio, equilibrado, reparación de pinchazos y revisión del estado de tus ruedas.**

## Pre-ITV

Texto:
**Revisamos los puntos clave del vehículo antes de pasar la ITV.**

## Aire acondicionado

Texto:
**Carga, revisión y mantenimiento del sistema de climatización.**

## Baterías

Texto:
**Comprobación y sustitución de baterías para evitar averías inesperadas.**

## Averías mecánicas

Texto:
**Localización y reparación de averías para que vuelvas a circular con seguridad.**

Cada tarjeta debe tener:

- Icono simple o emoji técnico
- Título
- Descripción breve

Se pueden usar emojis sencillos si no se quieren añadir librerías de iconos. Ejemplos:

- 🔧
- 🚗
- 🛞
- ⚙️
- ❄️
- 🔋

Si se usa una librería de iconos, preferiblemente `lucide-react`, pero no es obligatorio.

---

# 6. Por qué elegirnos

Título:

**Por qué elegir Taller Motor Norte**

Crear una sección con puntos claros:

- Explicamos el problema antes de reparar.
- Damos presupuesto claro.
- Trabajamos con cita para reducir esperas.
- Atendemos vehículos multimarca.
- Usamos recambios de calidad.
- Cuidamos tanto la reparación como la comunicación con el cliente.

Añadir un botón:

**Solicitar presupuesto**

Debe llevar al formulario.

---

# 7. Proceso de trabajo

Título:

**Pide cita en 3 pasos**

Crear tres pasos visuales:

## 1. Contacta con nosotros

**Llámanos, escríbenos por WhatsApp o completa el formulario.**

## 2. Revisamos tu vehículo

**Analizamos el problema y te explicamos las opciones disponibles.**

## 3. Reparamos con tu aprobación

**Realizamos el trabajo acordado y te avisamos cuando el coche esté listo.**

---

# 8. Sección de campañas o servicios estacionales

Título:

**Revisiones útiles durante todo el año**

Crear una sección sencilla con cuatro bloques:

## Antes de vacaciones

**Revisión de niveles, neumáticos, frenos y aire acondicionado.**

## Antes de la ITV

**Comprobación de luces, frenos, neumáticos, emisiones y seguridad.**

## Invierno

**Batería, anticongelante, luces, escobillas y neumáticos.**

## Verano

**Aire acondicionado, filtros, refrigeración y revisión antes de viajar.**

Esta sección ayuda a mostrar que la web puede usarse para campañas comerciales.

---

# 9. Opiniones de clientes

Título:

**Clientes que confían en nuestro taller**

Incluir 3 reseñas ficticias, dejando claro que son ejemplos de demo si se quiere añadir un pequeño texto como:

**Opiniones de ejemplo para la demo. En una web real se pueden integrar reseñas de Google.**

Reseñas:

1. 
Nombre: **Carlos M.**
Texto:
**Me explicaron la avería con claridad y me dieron presupuesto antes de reparar. Muy buen trato.**

2.
Nombre: **Laura G.**
Texto:
**Llevé el coche para una revisión antes de la ITV y todo fue rápido y sencillo.**

3.
Nombre: **Miguel R.**
Texto:
**Taller cercano, profesional y de confianza. Me atendieron por WhatsApp y pude pedir cita fácilmente.**

Mostrar estrellas visuales con texto:

★★★★★

---

# 10. Formulario de cita o presupuesto

Título:

**Pide cita o solicita presupuesto**

Texto:

**Déjanos tus datos y te contactaremos para confirmar la cita o resolver tu consulta.**

Campos del formulario:

- Nombre
- Teléfono
- Email opcional
- Modelo del vehículo
- Servicio que necesita
- Mensaje

El formulario no necesita backend real en esta demo.

Al enviar, puede:

- Mostrar un mensaje de confirmación en pantalla
- O usar un `alert`
- O preparar el formulario para conectarlo después a Formspree, Resend, EmailJS, Make o API propia

Mensaje tras enviar:

**Gracias. Hemos recibido tu solicitud. Te contactaremos lo antes posible.**

Importante:

- Validar que nombre y teléfono estén completos.
- El formulario debe verse bien en móvil.

---

# 11. Ubicación y contacto

Título:

**Dónde estamos**

Datos ficticios:

- Dirección: Calle del Motor 24, 28000 Madrid
- Teléfono: 911 111 111
- WhatsApp: 911 111 111
- Email: contacto@tallermotornorte.es
- Horario:
  - Lunes a viernes: 8:30 - 19:00
  - Sábados: 9:00 - 13:30
  - Domingo: cerrado

Añadir botones:

- Llamar
- WhatsApp
- Cómo llegar

Incluir un bloque de mapa. Puede ser un iframe simple de Google Maps o un placeholder visual para evitar dependencias.

Si se usa iframe, debe estar optimizado y no afectar demasiado a la carga.

---

# 12. Preguntas frecuentes

Título:

**Preguntas frecuentes**

Incluir preguntas tipo acordeón o listado simple.

Preguntas:

## ¿Puedo pedir presupuesto antes de reparar?

Sí. Revisamos el vehículo y te explicamos el trabajo necesario antes de realizar la reparación.

## ¿Trabajáis con cita previa?

Sí. Recomendamos pedir cita para organizar mejor el trabajo y reducir esperas.

## ¿Hacéis revisión pre-ITV?

Sí. Revisamos los puntos principales para ayudarte a pasar la ITV con más tranquilidad.

## ¿Puedo llevar el coche si no sé qué avería tiene?

Sí. Podemos hacer una diagnosis inicial para localizar el problema.

## ¿Atendéis vehículos de cualquier marca?

Sí. Somos un taller multimarca.

## ¿Puedo contactar por WhatsApp?

Sí. Puedes escribirnos para pedir cita o consultar disponibilidad.

---

# 13. CTA final

Crear una sección final con fondo oscuro o rojo suave.

Título:

**¿Necesitas revisar o reparar tu coche?**

Texto:

**Contacta con Taller Motor Norte y pide cita de forma rápida. Te atenderemos con claridad, cercanía y presupuesto previo.**

Botones:

- Pedir cita
- Llamar ahora
- WhatsApp

---

# 14. Footer

Footer sencillo con:

- Taller Motor Norte
- Texto breve:
  **Demo de landing para taller mecánico creada por WebPC.**
- Enlaces:
  - Servicios
  - Opiniones
  - Contacto
- Teléfono
- Horario
- Texto legal básico:
  **© 2026 Taller Motor Norte. Todos los derechos reservados.**

Opcional:

Añadir una pequeña línea:

**Diseño web para negocios locales por WebPC**

---

## Requisitos técnicos

La web debe ser:

- Responsive
- Mobile-first
- Rápida
- Clara
- Ligera
- Preparada para Vercel
- Sin errores de TypeScript
- Sin dependencias innecesarias
- Con buen contraste
- Con botones grandes en móvil
- Con estructura semántica correcta

---

## Archivos esperados

Crear una estructura sencilla compatible con Next.js:

```txt
/
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
├── public/
│   └── opcional: imágenes locales
├── package.json
├── tailwind.config.ts
├── postcss.config.js
├── tsconfig.json
└── README.md