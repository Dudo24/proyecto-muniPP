# Proyecto-muniPP

Este es un proyecto monorepo que integra un frontend desarrollado con Vite + React y un backend construido con Laravel. El objetivo es proporcionar una plataforma robusta y escalable para la gestión de servicios municipales y control domótico.

## Tecnologías Utilizadas

### Frontend

*   **Vite**: 7.x
*   **React**: 19.x
*   **Tailwind CSS**: 4.x
*   **TypeScript**
*   **Framer Motion**: Para animaciones fluidas
*   **Lucide React**: Para iconografía moderna

### Backend

*   **Laravel**: 11
*   **PHP**: 8.x

## Arquitectura del Proyecto

El proyecto sigue una estructura de monorepo, lo que significa que tanto el frontend como el backend residen en un único repositorio de Git. Esto facilita la gestión de código, la colaboración y el despliegue.

```
proyecto-muniPP/
├── .git/                  # Archivos de configuración de Git
├── .gitignore             # Archivos y directorios a ignorar por Git
├── README.md              # Este archivo
├── backend/               # Aplicación Laravel (Backend)
└── frontend/              # Aplicación Vite + React (Frontend)
    ├── src/
    │   ├── components/    # Componentes React reutilizables
    │   ├── hooks/        # Custom React Hooks
    │   ├── pages/        # Páginas de la aplicación
    │   ├── services/     # Servicios y llamadas API
    │   ├── styles/       # Estilos globales y utilidades CSS
    │   └── utils/        # Funciones de utilidad
    └── public/           # Archivos estáticos
```

## Guía de Configuración y Levantamiento

Para levantar el proyecto completo, sigue los pasos a continuación:

### Prerrequisitos

Asegúrate de tener instalados los siguientes programas en tu sistema:

*   **Node.js** (versión 18.x o superior) y **npm** (o **Yarn**)
*   **PHP** (versión 8.1 o superior) y **Composer**
*   **Git**
*   Una base de datos (ej: MySQL, PostgreSQL, SQLite)

### 1. Clonar el Repositorio

```bash
git clone [URL_DEL_REPOSITORIO]
cd proyecto-muniPP
```

### 2. Configuración del Frontend (Vite + React)

Navega a la carpeta `frontend` e instala las dependencias:

```bash
cd frontend
npm install
```

Crea un archivo `.env` en la carpeta `frontend` y configura las variables de entorno necesarias:

```env
VITE_API_URL=http://localhost:8000/api
```

Para iniciar el servidor de desarrollo del frontend:

```bash
npm run dev
```

El frontend estará disponible en `http://localhost:5173` (puerto por defecto de Vite)

### 3. Configuración del Backend (Laravel)

Navega a la carpeta `backend` e instala las dependencias de Composer:

```bash
cd ../backend
composer install
```

Crea una copia del archivo de entorno y genera la clave de la aplicación:

```bash
cp .env.example .env
php artisan key:generate
```

Edita el archivo `.env` en la carpeta `backend` para configurar tu conexión a la base de datos y otras variables de entorno (ej: `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`).

Ejecuta las migraciones de la base de datos:

```bash
php artisan migrate
```

Si tienes seeders para poblar la base de datos con datos de prueba, puedes ejecutarlos:

```bash
php artisan db:seed
```

Para iniciar el servidor de desarrollo del backend:

```bash
php artisan serve
```

El backend estará disponible en `http://localhost:8000` (o el puerto configurado por Laravel).

## Arquitectura de Paquetes (Frontend - Next.js)

La aplicación Next.js está organizada de la siguiente manera:

*   `app/`: Contiene las rutas de la aplicación, incluyendo rutas anidadas (`(auth)`, `(dashboard)`) y rutas de API (`api/`).
*   `components/`: Componentes React reutilizables (ej: `Button.tsx`).
*   `hooks/`: Custom React Hooks para lógica reutilizable (ej: `useAuth.ts`).
*   `lib/`: Funciones de utilidad y lógica de negocio (ej: `utils.ts`).
*   `public/`: Archivos estáticos como imágenes y fuentes (ej: `images/`).
*   `styles/`: Archivos CSS globales y personalizados (ej: `globals.css`, `custom.css`).
*   `types/`: Definiciones de tipos de TypeScript (ej: `index.d.ts`).

## Arquitectura de Paquetes (Backend - Laravel)

(Esta sección se detallará una vez que el proyecto Laravel sea inicializado y su estructura sea definida.)
