# Tecnología con Sentido — Cursos

## Formación docente con propósito

Tecnología con Sentido es una plataforma web de formación docente
orientada a la integración significativa de las tecnologías digitales
en la educación.

El proyecto busca ofrecer un espacio para aprender, crear e innovar
en el aula mediante propuestas de formación vinculadas con la
programación, la robótica educativa, la inteligencia artificial
y la ciudadanía digital.

## Objetivos del proyecto

- Desarrollar una aplicación web utilizando React JS.
- Implementar un catálogo dinámico de cursos.
- Gestionar el estado global mediante Context API.
- Integrar servicios de autenticación y almacenamiento en Firebase.
- Implementar un panel de administración de productos.
- Ofrecer una experiencia de navegación responsive, accesible
  e intuitiva.

## Tecnologías utilizadas

- React JS
- Vite
- JavaScript
- HTML5
- CSS3
- React Router DOM
- Context API
- Firebase Authentication
- Cloud Firestore
- React Bootstrap
- Styled Components
- React Icons
- React Helmet Async
- ESLint
- ImgBB
- Git y GitHub
- Vercel

## Funcionalidades

### Catálogo de cursos

- Obtención de productos desde Cloud Firestore.
- Visualización mediante tarjetas reutilizables.
- Búsqueda de cursos en tiempo real.
- Búsqueda por nombre, categoría y descripción.
- Paginación de resultados.
- Visualización del detalle de cada curso.
- Indicadores de carga y mensajes de error.

### Carrito de compras

- Gestión del estado global mediante Context API.
- Incorporación de cursos al carrito.
- Actualización automática del contador de productos.
- Incremento y disminución de cantidades.
- Eliminación individual de productos.
- Vaciado completo del carrito.
- Cálculo automático de subtotales y total.

### Autenticación de usuarios

- Registro mediante correo electrónico y contraseña.
- Inicio y cierre de sesión.
- Persistencia de la sesión mediante Firebase Authentication.
- Validación de formularios.
- Gestión global de autenticación mediante Context API.
- Rutas protegidas.
- Perfil de usuario.

### Panel de administración

Acceso exclusivo para el usuario administrador.

Permite realizar operaciones CRUD sobre los cursos:

- Create: creación de nuevos cursos.
- Read: consulta de productos existentes.
- Update: modificación de cursos.
- Delete: eliminación de productos.

Incluye formularios controlados, validaciones, confirmación
de eliminación, indicadores de carga y mensajes de error
y confirmación.

### Diseño y experiencia de usuario

- Diseño adaptable a celulares, tablets y computadoras.
- Grilla responsive mediante React Bootstrap.
- Estilos personalizados mediante CSS y Styled Components.
- Iconografía mediante React Icons.
- Etiquetas y atributos de accesibilidad.
- Títulos y metadatos dinámicos mediante React Helmet Async.
- Identidad visual propia.

## Estructura del proyecto

```text
react-curso/
├── public/
│   └── images/
├── src/
│   ├── components/
│   ├── context/
│   ├── firebase/
│   ├── pages/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Instalación y ejecución local

### Requisitos previos

- Node.js compatible con la versión de Vite utilizada.
- npm.
- Git.
- Un proyecto configurado en Firebase.

### 1. Clonar el repositorio

```bash
git clone https://github.com/marianrocca/tecnologia-con-sentido-cursos.git
```

### 2. Ingresar al directorio del proyecto

```bash
cd tecnologia-con-sentido-cursos
```

### 3. Instalar las dependencias

```bash
npm ci
```

### 4. Configurar Firebase

Crear un archivo `.env` en la raíz del proyecto con las
siguientes variables de entorno:

```env
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_auth_domain
VITE_FIREBASE_PROJECT_ID=tu_project_id
VITE_FIREBASE_STORAGE_BUCKET=tu_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_messaging_sender_id
VITE_FIREBASE_APP_ID=tu_app_id
```

Los valores deben obtenerse desde la configuración de la
aplicación web en Firebase Console.

Además, es necesario:

- Habilitar Firebase Authentication mediante correo
  electrónico y contraseña.
- Crear una base de datos Cloud Firestore.
- Configurar la colección `productos`.
- Configurar las reglas de seguridad de Firestore.
- Adaptar el UID del administrador al proyecto Firebase utilizado.

El archivo `.env` no debe incluirse en el repositorio.

### 5. Ejecutar el servidor de desarrollo

```bash
npm run dev
```

Abrir en el navegador:

http://localhost:5173/

En Windows PowerShell, si existen restricciones de ejecución
de scripts, puede utilizarse `npm.cmd` en lugar de `npm`.

## Comandos disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la compilación para producción |
| `npm run preview` | Permite visualizar la compilación |
| `npm run lint` | Analiza el código mediante ESLint |
| `npm audit` | Audita las dependencias del proyecto |

## Seguridad

La aplicación implementa autenticación mediante Firebase
Authentication y restricciones de acceso mediante rutas
protegidas y reglas de seguridad de Cloud Firestore.

La consulta del catálogo es pública, mientras que las
operaciones de creación, modificación y eliminación de
productos están restringidas al administrador autorizado.

## Pruebas y control de calidad

Durante el desarrollo se realizaron pruebas funcionales de:

- Registro y autenticación de usuarios.
- Persistencia y cierre de sesión.
- Acceso a rutas protegidas.
- Gestión del carrito de compras.
- Operaciones CRUD.
- Búsqueda y paginación.
- Diseño responsive.
- Restricciones de acceso a Firestore.

### Compatibilidad

Navegadores verificados:

- Google Chrome.
- Microsoft Edge.

Resoluciones verificadas:

- Celulares.
- Tablets.
- Computadoras de escritorio.

### Resultados de las verificaciones

Al momento de las pruebas realizadas:

- ESLint: 0 errores y 0 advertencias.
- npm audit: 0 vulnerabilidades detectadas.
- Compilación de producción: exitosa.
- Pruebas funcionales posteriores a la actualización
  de dependencias: 8 de 8 superadas.

Se incorporó un override de `@grpc/grpc-js` para resolver
vulnerabilidades de una dependencia indirecta de Firebase.

Esta actualización excede el rango declarado por Firestore,
por lo que deberá revisarse cuando Firebase actualice
oficialmente dicha dependencia.

## Despliegue

El proyecto utiliza GitHub para el control de versiones
y Vercel como plataforma de alojamiento.

- Repositorio:
  https://github.com/marianrocca/tecnologia-con-sentido-cursos

- Aplicación web:
  https://tecnologia-con-sentido-cursos.vercel.app

## Proyecciones futuras

- Integración de medios de pago.
- Implementación de inscripciones a cursos.
- Gestión de contenidos educativos.
- Seguimiento del progreso de los estudiantes.
- Emisión de certificados.
- Optimización de la carga mediante lazy loading.
- Ampliación de las pruebas automatizadas.

## Autora

**Lic. Mariana Rocca**

Licenciada en Enseñanza con Tecnologías Digitales.

Profesora de Educación Secundaria en Informática.

Fundadora de Tecnología con Sentido.

Sitio web: https://tecnologiaconsentido.com

## Sobre el proyecto

Este proyecto fue desarrollado como trabajo integrador final
del curso de React JS, con la intención de evolucionar hacia
una plataforma real de formación docente.

---

**Tecnología con Sentido — Formación docente con propósito.**

La tecnología cobra sentido cuando contribuye a transformar
las prácticas educativas.