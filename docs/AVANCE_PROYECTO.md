# Avance del Proyecto: Blog Cultural "CulturaViva"

## Estado Actual: ✅ Completado

---

## 1. Migraciones Creadas

Se crearon 5 migraciones en `database/migrations/`:

| Orden | Archivo                                         | Tabla      | Columnas                                                                                                      |
| ----- | ----------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------- |
| 1     | `2026_03_17_000001_create_categories_table.php` | categories | id, name, slug, color, timestamps                                                                             |
| 2     | `2026_03_17_000002_create_posts_table.php`      | posts      | id, user_id (FK), category_id (FK), title, slug, excerpt, body, cover_image, status, published_at, timestamps |
| 3     | `2026_03_17_000003_create_tags_table.php`       | tags       | id, name, slug, timestamps                                                                                    |
| 4     | `2026_03_17_000004_create_post_tag_table.php`   | post_tag   | post_id, tag_id (pivot)                                                                                       |
| 5     | `2026_03_17_000005_create_comments_table.php`   | comments   | id, post_id (FK), user_id (FK), body, timestamps                                                              |

---

## 2. Modelos Creados

Se crearon 4 modelos en `app/Models/`:

### Post.php

```php
- belongsTo: User, Category
- belongsToMany: Tags
- hasMany: Comments
- casts: published_at => datetime
- fillable: user_id, category_id, title, slug, excerpt, body, cover_image, status, published_at
```

### Category.php

```php
- hasMany: Posts
- fillable: name, slug, color
```

### Tag.php

```php
- belongsToMany: Posts
- fillable: name, slug
```

### Comment.php

```php
- belongsTo: Post, User
- fillable: post_id, user_id, body
```

> **Nota:** Todos los modelos usan atributos PHP 8.3+ `#[Fillable]` y `#[Hidden]`

---

## 3. Factories Creadas

Se crearon 4 factories en `database/factories/`:

| Factory               | Descripción                                                                               |
| --------------------- | ----------------------------------------------------------------------------------------- |
| `PostFactory.php`     | Genera posts con título, slug, excerpt, body, cover_image, status published, published_at |
| `CategoryFactory.php` | 5 categorías predefinidas: Arte, Música, Cine, Literatura, Historia con colores hex       |
| `TagFactory.php`      | 8 tags: cultura, clásico, reseña, opinión, tendencias, historia, arte, cine               |
| `CommentFactory.php`  | Genera comentarios asociados a posts y usuarios                                           |

---

## 4. Seeders Creados

Se crearon/modificaron archivos en `database/seeders/`:

### CategorySeeder.php

```php
5 categorías:
- Arte (#E91E63)
- Música (#9C27B0)
- Cine (#3F51B5)
- Literatura (#009688)
- Historia (#795548)
```

### TagSeeder.php

```php
8 tags:
- Cultura, Clásico, Reseña, Opinión
- Tendencias, Historia, Arte, Cine
```

### DatabaseSeeder.php

```php
- Usuario admin: admin@blog.com / password
- 15 posts publicados con contenido cultural real
- Tags asociados a cada post
- 2-5 comentarios por post
```

---

## Contenido de los 15 Posts

| #   | Título                                                      | Categoría  |
| --- | ----------------------------------------------------------- | ---------- |
| 1   | El Renacimiento: Una Revolución Artística                   | Arte       |
| 2   | Jazz: El Ritmo que Conquistó el Mundo                       | Música     |
| 3   | Casablanca: La Película que Definió el Cine Romántico       | Cine       |
| 4   | Cien Años de Soledad: La Saga Familiar                      | Literatura |
| 5   | La Revolución Francesa: Birth of Modern Democracy           | Historia   |
| 6   | El Impressionismo: Cuando la Luz se Convirtió en Arte       | Arte       |
| 7   | Bob Dylan: El Nobel que Transformó la Canción               | Música     |
| 8   | El Director que Revolucionó el Cine de Terror               | Cine       |
| 9   | Harry Potter: El Fenómeno Literario del Siglo XXI           | Literatura |
| 10  | Grecia Clásica: Cuna de la Democracia Occidental            | Historia   |
| 11  | Van Gogh: El Genio que Pintó con el Alma                    | Arte       |
| 12  | El Rock: La Música que Desafió al Sistema                   | Música     |
| 13  | Star Wars: La Saga que Creó un Universo                     | Cine       |
| 14  | Gabriel García Márquez: El Cronista de Macondo              | Literatura |
| 15  | La Segunda Guerra Mundial: El Conflicto que Cambió el Mundo | Historia   |

---

## Próximo Paso: Rutas

El siguiente paso es crear las rutas en `routes/web.php`:

```php
GET  /                      → PostController@index
GET  /posts/{slug}         → PostController@show
GET  /categories/{slug}     → CategoryController@show
GET  /posts/create         → PostController@create  [auth]
POST /posts                → PostController@store   [auth]
GET  /posts/{id}/edit      → PostController@edit    [auth]
PUT  /posts/{id}           → PostController@update  [auth]
DELETE /posts/{id}         → PostController@destroy [auth]
POST /posts/{post}/comments → CommentController@store [auth]
```

También se debe configurar que `/dashboard` redirija a `/`.

---

## Comandos para Ejecutar

```bash
composer setup
php artisan migrate:fresh
php artisan db:seed
npm run build
```
