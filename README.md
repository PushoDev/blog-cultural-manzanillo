# Blog Cultural Manzanillo

Portal cultural del municipio Manzanillo, provincia Granma, Cuba. Un espacio digital para la difusión del arte, la literatura, la música, el cine y la historia local.

![Landing Page](./docs/imgs/landing-page.png)

## Acerca del Proyecto

**Blog Cultural Manzanillo** es una aplicación web desarrollada con Laravel 13 y React (Inertia.js) que funciona como portal de la Secretaría de Cultura del municipio. El proyecto integra dos componentes principales:

1. **Blog Cultural** - Publicación de artículos sobre arte, música, cine, literatura e historia
2. **Gestión de Actividades** - Sistema para administrar eventos y actividades culturales de la comunidad

## Tecnologías

| Capa          | Tecnología                       |
| ------------- | -------------------------------- |
| Backend       | Laravel 13, PHP 8.3+             |
| Frontend      | React 19, TypeScript, Inertia.js |
| Estilos       | Tailwind CSS v4, shadcn/ui       |
| Autenticación | Laravel Fortify                  |
| Base de datos | SQLite (desarrollo)              |

## Características

### Blog Público

- Artículos culturales organizados por categorías
- Sistema de comentarios
- Likes en publicaciones
- Búsqueda de contenido
- Diseño responsivo

### Panel de Administración

- Gestión completa de posts (CRUD)
- Gestión de categorías y etiquetas
- Administración de actividades culturales
- Sistema de usuarios con roles

## Capturas de Pantalla

### Página Principal

![Página Principal](./docs/imgs/landing-page.png)

### Inicio de Sesión

![Iniciar Sesión](./docs/imgs/page-login.png)

### Registro de Usuarios

![Registrarse](./docs/imgs/page-register.png)

### Sobre Nosotros

![Sobre Nosotros](./docs/imgs/sobre-nosotros.png)

### Página de Contacto

![Contacto](./docs/imgs/contacto.png)

### Panel de Administración

![Dashboard](./docs/imgs/inicio-dashboard.png)

## Estructura del Proyecto

```
blog-manzanillo/
├── app/
│   ├── Http/Controllers/    # Controladores
│   ├── Models/             # Modelos Eloquent
│   └── Providers/          # Proveedores de servicios
├── database/
│   ├── migrations/         # Migraciones
│   ├── factories/          # Factorías
│   └── seeders/            # Seeders
├── resources/
│   └── js/
│       ├── components/     # Componentes React
│       ├── layouts/        # Layouts Inertia
│       └── pages/          # Páginas Inertia
├── routes/
│   ├── web.php             # Rutas principales
│   └── settings.php        # Rutas de configuración
└── tests/                  # Pruebas Pest
```

## Requisitos del Sistema

- PHP 8.3 o superior
- Node.js 22
- Composer
- SQLite (base de datos por defecto)

## Instalación

### 1. Clonar el repositorio

```bash
git clone <repositorio> blog-manzanillo
cd blog-manzanillo
```

### 2. Instalar dependencias PHP

```bash
composer install
```

### 3. Configurar entorno

```bash
cp .env.example .env
php artisan key:generate
```

### 4. Configurar base de datos

El proyecto está configurado para usar SQLite por defecto. Para crear la base de datos:

```bash
touch database/database.sqlite
```

### 5. Ejecutar migraciones y seeders

```bash
php artisan migrate
php artisan db:seed
```

### 6. Instalar dependencias frontend

```bash
npm install
```

### 7. Compilar assets

```bash
npm run build
```

### 8. Iniciar el servidor

```bash
composer dev
```

La aplicación estará disponible en `http://localhost:8000`

## Cuenta de Administrador

Después de ejecutar los seeders, puedes acceder al panel de administración con:

- **Email**: admin@blog.com
- **Contraseña**: password

## Comandos Útiles

```bash
# Desarrollo con hot reload
composer dev

# Ejecutar pruebas
composer test

# Verificar código (lint)
composer lint:check
npm run lint:check
npm run format:check
npm run types:check

# Construcción para producción
npm run build
```

## Estructura de Base de Datos

### Tablas Principales

| Tabla         | Descripción                                                    |
| ------------- | -------------------------------------------------------------- |
| `users`       | Usuarios del sistema                                           |
| `categories`  | Categorías del blog (Arte, Música, Cine, Literatura, Historia) |
| `posts`       | Artículos del blog                                             |
| `tags`        | Etiquetas para clasificar posts                                |
| `post_tag`    | Relación muchos a muchos posts-tags                            |
| `comments`    | Comentarios en posts                                           |
| `likes`       | Likes en posts                                                 |
| `actividades` | Actividades culturales                                         |

## Rutas

| Ruta                 | Descripción               |
| -------------------- | ------------------------- |
| `/`                  | Página principal del blog |
| `/posts/{slug}`      | Ver artículo completo     |
| `/categories/{slug}` | Ver posts por categoría   |
| `/about`             | Sobre nosotros            |
| `/contact`           | Página de contacto        |
| `/dashboard`         | Panel de administración   |
| `/posts`             | Gestión de posts          |
| `/actividades`       | Gestión de actividades    |
| `/categories`        | Gestión de categorías     |
| `/tags`              | Gestión de etiquetas      |

## Autor

Desarrollado por [Luis Alberto Guisado - PushoDev](https://pushodev.vercel.app)

- [GitHub](https://github.com/PushoDev)
- [LinkedIn](https://www.linkedin.com/in/luis-alberto-pushodev/)

## Licencia

Este proyecto es de uso interno para la Secretaría de Cultura de Manzanillo, Granma.
