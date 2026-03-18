<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Comment;
use App\Models\Post;
use App\Models\Tag;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $admin = User::create([
            'name' => 'Admin',
            'email' => 'admin@blog.com',
            'password' => bcrypt('password'),
            'email_verified_at' => now(),
        ]);

        $this->call([
            CategorySeeder::class,
            TagSeeder::class,
        ]);

        $categories = Category::all();
        $tags = Tag::all();

        $posts = [
            [
                'title' => 'El Renacimiento: Una Revolución Artística que Transformó el Mundo',
                'slug' => 'el-renacimiento-revolucion-artistica',
                'excerpt' => 'Exploramos cómo el Renacimiento cambió para siempre la forma en que concebimos el arte y la belleza.',
                'body' => '<p>El Renacimiento, que floreció en Italia entre los siglos XIV y XVII, representa una de las épocas más brillantes de la historia cultural humana. Este movimiento artístico e intelectual transformó profundamente la manera en que percibimos el mundo.</p><p>Leonardo da Vinci, Miguel Ángel y Rafael dominan este período, creando obras que continúan fascinando y maravillando a millones de personas en todo el mundo. La atención al detalle, la perspectiva y la belleza anatómica definida en estas obras establecieron estándares que siguen siendo referencia en el arte contemporáneo.</p><p>La influencia del Renacimiento se extendió por toda Europa, dando lugar a movimientos similares en España, Flandes y otros territorios, creando un legado cultural que trasciende fronteras y épocas.</p>',
                'category' => 'Arte',
                'tags' => ['arte', 'historia', 'cultura'],
            ],
            [
                'title' => 'Jazz: El Ritmo que Conquistó el Mundo',
                'slug' => 'jazz-ritmo-conquisto-mundo',
                'excerpt' => 'Desde Nueva Orleans hasta los escenarios internacionales, el jazz ha sido una expresión de libertad y creatividad.',
                'body' => '<p>El jazz nació a finales del siglo XIX en las calles de Nueva Orleans, donde la fusión de música africana, europea y americana dio origen a un género único. Este estilo musical representa mucho más que música: es una expresión de libertad, creatividad y resistencia cultural.</p><p>Artistas como Louis Armstrong, Duke Ellington y Charlie Parker transformaron el jazz en una forma de arte sofisticado, mostrando improvisación y complejidad armónica sin precedentes. El jazz influyó posteriormente en prácticamente todos los géneros musicales modernos, desde el rock hasta el hip hop.</p><p>Hoy, el jazz continúa evolucionando, incorporando elementos electrónicos y fusionándose con músicas del mundo, demostrando su naturaleza fundamentalmente adaptativa y renovadora.</p>',
                'category' => 'Música',
                'tags' => ['cultura', 'tendencias', 'clásico'],
            ],
            [
                'title' => 'Casablanca: La Película que Definió el Cine Romántico',
                'slug' => 'casablanca-pelicula-cine-romantico',
                'excerpt' => 'Un análisis de por qué Casablanca sigue siendo considerada una de las mejores películas de la historia.',
                'body' => '<p>Estrenada en 1942, Casablanca se ha convertido en un ícono del cine mundial. Dirigida por Michael Curtiz y protagonizada por Humphrey Bogart e Ingrid Bergman, esta película transcendió su contexto histórico para convertirse en una historia atemporal sobre el amor y el sacrificio.</p><p>La química entre los protagonistas, combinada con diálogos memorables como "Here\'s looking at you, kid", han asegurado su lugar en el imaginario colectivo. La película también capturó perfectamente la atmósfera de incertidumbre y esperanza de la Segunda Guerra Mundial.</p><p>Casablanca demuestra que los grandes temas del cine —el amor, el sacrificio, la integridad moral— no conocen fronteras temporales ni geográficas.</p>',
                'category' => 'Cine',
                'tags' => ['cine', 'clásico', 'reseña'],
            ],
            [
                'title' => 'Cien Años de Soledad: La Saga Familiar que Conquistó el Mundo',
                'slug' => 'cien-anos-soledad-saga-familiar',
                'excerpt' => 'La obra maestra de Gabriel García Márquez que revolucionó la literatura latinoamericana.',
                'body' => '<p>Publicada en 1967, Cien Años de Soledad de Gabriel García Márquez narra la historia de la familia Buendía en el pueblo ficticio de Macondo. Esta novela no solo cambió la literatura latinoamericana, sino que influyó profundamente en escritores de todo el mundo.</p><p>El realismo mágico empleado por García Márquez —donde lo fantástico se mezcla con lo cotidiano— creó un nuevo paradigma narrativo. La saga familiar, con sus ciclos de amor, guerra y soledad, refleja la historia misma de América Latina.</p><p>La novela ha sido traducida a más de cuarenta idiomas y ha vendido más de cincuenta millones de copias, consolidándose como una de las obras más influyentes del siglo XX.</p>',
                'category' => 'Literatura',
                'tags' => ['literatura', 'clásico', 'reseña'],
            ],
            [
                'title' => 'La Revolución Francesa: Birth of Modern Democracy',
                'slug' => 'revolucion-francesa-nacimiento-democracia',
                'excerpt' => 'Cómo los eventos de 1789 transformaron para siempre el concepto de derechos y ciudadanía.',
                'body' => '<p>La Revolución Francesa, que comenzó en 1789, representa uno de los eventos más transformadores de la historia moderna. Los ideales de libertad, igualdad y fraternidad que emergieron de esta revolución continúan configurando nuestro mundo contemporáneo.</p><p>La toma de la Bastilla, la Declaración de los Derechos del Hombre y del Ciudadano, y el ascenso de Napoleón fueron eventos que redefinieron las relaciones entre el pueblo y el estado. Los ideales revolucionarios se extendieron por Europa, inspirando movimientos democratizadores.</p><p>Sin embargo, la revolución también mostró sus contradicciones, con el Terror de Robespierre y las guerras napoleónicas. Esta complejidad hace que el estudio de la Revolución Francesa siga siendo relevante para comprender los dilemas políticos actuales.</p>',
                'category' => 'Historia',
                'tags' => ['historia', 'politica', 'cultura'],
            ],
            [
                'title' => 'El Impressionismo: Cuando la Luz se Convirtió en Arte',
                'slug' => 'impressionismo-luz-arte',
                'excerpt' => 'Los pintores que desafiaron las convenciones académicas y crearon un nuevo modo de ver el mundo.',
                'body' => '<p>El impresionismo surgió en Francia en la década de 1860 como una reacción contra el academicismo artístico. Artistas como Monet, Renoir y Degas buscaban capturar la luz y el momento presente, en lugar de seguir las reglas tradicionales de representación.</p><p>Pintar al aire libre (en plen air) y representar escenas de la vida cotidiana fueron innovaciones que democratizaron el arte, llevándolo fuera de los salones oficiales y hacia la vida moderna. La técnica de pinceladas sueltas y el interés por los efectos de luz convirtieron la percepción visual en sí misma en tema artístico.</p><p>El impresionismo sentó las bases para el arte moderno, influyendo en movimientos posteriores como el postimpresionismo, el fauvismo y el expresionismo.</p>',
                'category' => 'Arte',
                'tags' => ['arte', 'clásico', 'opinión'],
            ],
            [
                'title' => 'Bob Dylan: El Nobel que Transformó la Canción',
                'slug' => 'bob-dylan-nobel-cancion',
                'excerpt' => 'Cómo un cantautor cambió para siempre la concepción de la música como forma de expresión artística.',
                'body' => '<p>Bob Dylan獲得了2016年諾貝爾文學獎，成為首位獲得該獎項的音樂人。這一決定承認了歌曲作為一種文學形式的地位，並肯定了狄倫數十年來作為藝術家和思想家的影響力。</p><p>從《隨風而逝》到《所有的愛都必須死去》，狄倫的作品探討了人類處境的深層問題。他的歌詞具有詩歌的深度，同時保留了音樂的直接性和情感力量。</p><p>狄倫的職業生涯跨越了半個世紀，他不斷重塑自己的音樂風格，從民謠到搖滾，從鄉村到福音。他的持久影響力證明了真正的藝術可以不斷創新，同時保持其核心訊息的相關性。</p>',
                'category' => 'Música',
                'tags' => ['música', 'clásico', 'cultura'],
            ],
            [
                'title' => 'El Director que Revolucionó el Cine de Terror',
                'slug' => 'director-revoluciono-cine-terror',
                'excerpt' => 'Análisis de la filmografía de Alfred Hitchcock y su influencia en el género de suspense.',
                'body' => '<p>Alfred Hitchcock, conocido como el "Maestro del Suspenso", transformó el cine de terror en una forma de arte sofisticado. Sus películas no solo scares al espectador, sino que lo involucraban intelectualmente en la resolución del misterio.</p><p>Películas como Psicosis, Vértigo y Los Pájaros demuestran su dominio de la narrativa visual y su capacidad para crear tensión psicológica. El "baño de ducha" de Psicosis sigue siendo uno de los momentos más icónicos en la historia del cine.</p><p>La influencia de Hitchcock se extiende a prácticamente todos los directores de suspense y terror posteriores, desde Brian De Palma hasta David Fincher. Su legado demuestra que el género puede ser tanto entretenimiento como arte serio.</p>',
                'category' => 'Cine',
                'tags' => ['cine', 'reseña', 'tendencias'],
            ],
            [
                'title' => 'Harry Potter: El Fenómeno Literario del Siglo XXI',
                'slug' => 'harry-potter-fenomeno-literario',
                'excerpt' => 'Cómo una serie de libros creó una comunidad global y transformó la lectura para una generación.',
                'body' => '<p>Desde la publicación de Harry Potter y la piedra filosofal en 1997, J.K. Rowling ha creado uno de los fenómenos culturales más significativos de la historia. La serie ha vendido más de 500 millones de copias y ha generado una industria multimedia que incluye películas, parques temáticos y obras de teatro.</p><p>Más allá de los números, Harry Potter logró algo remarkable: hizo que una generación entera se apasionara por la lectura. Los niños esperaban con ansiedad cada nuevo libro, formando comunidades de fans que analizaban cada detalle de la saga.</p><p>Los temas centrales de la serie —la amistad, el coraje, el amor familiar y la elección entre el bien y el mal— resuenan con lectores de todas las edades, asegurando su relevancia duradera.</p>',
                'category' => 'Literatura',
                'tags' => ['literatura', 'tendencias', 'reseña'],
            ],
            [
                'title' => 'Grecia Clásica: Cuna de la Democracia Occidental',
                'slug' => 'grecia-clasica-cuna-democracia',
                'excerpt' => 'El legado político y cultural de Atenas en el desarrollo de la civilización occidental.',
                'body' => '<p>Atenas en el siglo V a.C. representó un experimento político sin precedentes: la democracia directa, donde los ciudadanos participaban directamente en las decisiones del estado. Este sistema, aunque limitado en comparación con los estándares modernos, sentó las bases para el desarrollo posterior de las instituciones democráticas.</p><p>Pero la contribución griega al mundo moderno va más allá de la política. Los filósofos Sócrates, Platón y Aristóteles establecieron las bases del pensamiento occidental. Las tragedias de Esquilo, Sófocles y Eurípides exploran la condición humana con una profundidad que sigue siendo relevante.</p><p>La arquitectura y el arte griegos, con su búsqueda de la proporción perfecta y la belleza idealizada, continúan influenciando el diseño y la estética contemporáneos.</p>',
                'category' => 'Historia',
                'tags' => ['historia', 'clásico', 'cultura'],
            ],
            [
                'title' => 'Van Gogh: El Genio que Pintó con el Alma',
                'slug' => 'van-gogh-genio-pintura-alma',
                'excerpt' => 'La vida turbulent y la obra revolucionaria del pintor holandés que transformó el arte.',
                'body' => '<p>Vincent van Gogh (1853-1890) es quizás el artista más reconocido y amado de la historia. Su vida, marcada por la lucha mental y la pobreza, produjo algunas de las obras más emocionantes del arte occidental.</p><p>Durante su breve carrera de diez años, Van Gogh creó más de 2,000 obras, incluyendo iconos como La Noche Estrellada, Los Girasoles y La Habitación en Arles. Su uso audaz del color y sus pinceladas expresivas rompieron con las convenciones del impresionismo.</p><p>Aunque apenas vendió una obra en vida, hoy sus pinturas alcanzan precios récord en subastas. Más importante aún, su ejemplo inspira a artistas de todas partes a perseguir su visión artística con pasión y autenticidad.</p>',
                'category' => 'Arte',
                'tags' => ['arte', 'clásico', 'opinión'],
            ],
            [
                'title' => 'El Rock: La Música que Desafió al Sistema',
                'slug' => 'rock-musica-desafio-sistema',
                'excerpt' => 'Cómo el rock and roll se convirtió en el sonido de la rebeldía generacional.',
                'body' => '<p>El rock and roll emerged en los años 1950s como una fusión de blues, country y música gospel. Artistas como Chuck Berry, Little Richard y Elvis Presley crearon un sonido que escándalo a la sociedad conservadora de la época.</p><p>El rock rápidamente se convirtió en la banda sonora de la juventud rebel. Desde los Beatles y los rolling Stones en los 60s hasta el punk en los 70s y el grunge en los 90s, cada generación encontró en el rock una voz para expresar su disconformidad y aspiraciones.</p><p>Aunque el rock ya no domina las listas de popularidad como antes, su espíritu de rebeldía y autenticidad sigue influyendo en la música contemporánea y en la cultura popular en general.</p>',
                'category' => 'Música',
                'tags' => ['música', 'tendencias', 'opinión'],
            ],
            [
                'title' => 'Star Wars: La Saga que Creó un Universo',
                'slug' => 'star-wars-saga-universo',
                'excerpt' => 'Cómo George Lucas construyó un imperio cinematográfico que trasciende generaciones.',
                'body' => '<p>Star Wars, que comenzó en 1977 con el episodio IV original, creó un fenómeno cultural sin precedentes. La saga espacial de George Lucas ha generado miles de millones de dólares en ingresos y ha creado una comunidad de fans global.</p><p>Más allá del éxito comercial, Star Wars revolucionó la industria del cine con sus efectos especiales innovadores y su enfoque en el marketing de franquicia. La saga también popularizó el concepto de "universo expandido" en el cine.</p><p>Los temas de Star Wars —la lucha entre el bien y el mal, la redención, el poder de la fe y la esperanza— resuenan con audiencias de todas las edades, asegurando que la saga continúe fascinando a nuevas generaciones.</p>',
                'category' => 'Cine',
                'tags' => ['cine', 'tendencias', 'reseña'],
            ],
            [
                'title' => 'Gabriel García Márquez: El Cronista de Macondo',
                'slug' => 'gabriel-garcia-marquez-cronista-macondo',
                'excerpt' => 'El escritor colombiano que llevó el realismo mágico al mundo entero.',
                'body' => '<p>Gabriel García Márquez (1927-2014) es considerado uno de los escritores más importantes del siglo XX. Su obra, profundamente arraigada en la realidad latinoamericana, trascendió fronteras y culturales.</p><p>Además de Cien Años de Soledad, Gabo escribió novelas memorables como El Amor en los Tiempos del Cólera, Crónica de una Muerte Anunciada y El Otoño del Patriarca. Su estilo inconfundible, caracterizado por narrativas circulares y prosa poética, influyó en generaciones de escritores.</p><p>En 1982, García Márquez recibió el Premio Nobel de Literatura. Su discurso, "La soledad de América Latina", sigue siendo una reflexión poderosa sobre la identidad y la literatura latinoamericana.</p>',
                'category' => 'Literatura',
                'tags' => ['literatura', 'clásico', 'cultura'],
            ],
            [
                'title' => 'La Segunda Guerra Mundial: El Conflicto que Cambió el Mundo',
                'slug' => 'segunda-guerra-mundial-conflicto',
                'excerpt' => 'El conflicto más mortífero de la historia y sus consecuencias duraderas.',
                'body' => '<p>La Segunda Guerra Mundial (1939-1945) fue el conflicto más grande y sangriento de la historia humana. Con un estimado de 70-85 millones de víctimas mortales, este guerra transformó radicalmente el orden mundial.</p><p>El conflicto comenzó con la invasión alemana de Polonia y culminó con la rendición de Japón tras los bombardeos atómicos. Entremedio, el mundo fue testigos del Holocausto, la Operación Overlord, la batalla de Stalingrado y muchos otros eventos que definieron el siglo XX.</p><p>Las consecuencias de la guerra siguen siendo relevantes hoy: la creación de la ONU, la Guerra Fría, la configuración de Europa moderna y el papel de Estados Unidos como superpotencia mundial.</p>',
                'category' => 'Historia',
                'tags' => ['historia', 'opinión', 'cultura'],
            ],
        ];

        foreach ($posts as $postData) {
            $category = $categories->firstWhere('slug', str()->slug($postData['category']));
            $post = Post::create([
                'user_id' => $admin->id,
                'category_id' => $category->id,
                'title' => $postData['title'],
                'slug' => $postData['slug'],
                'excerpt' => $postData['excerpt'],
                'body' => $postData['body'],
                'cover_image' => 'https://picsum.photos/seed/' . $postData['slug'] . '/800/600',
                'status' => 'published',
                'published_at' => now()->subDays(rand(1, 180)),
            ]);

            $postTags = $tags->whereIn('slug', $postData['tags']);
            $post->tags()->attach($postTags->pluck('id'));

            Comment::factory(rand(2, 5))->create([
                'post_id' => $post->id,
                'user_id' => $admin->id,
            ]);
        }
    }
}
