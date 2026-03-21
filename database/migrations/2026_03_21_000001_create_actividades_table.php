<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('actividades', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->enum('tipo_actividad', ['modelo_general', 'comunidad_transformacion'])->default('modelo_general');
            $table->string('institucion');
            $table->string('nombre_actividad');
            $table->date('dia');
            $table->time('hora');
            $table->string('lugar')->nullable();
            $table->string('manifestacion');
            $table->json('talento')->nullable();
            $table->json('talento_detallado')->nullable();
            $table->json('grupos_etarios')->nullable();
            $table->json('proyectos_socioculturales')->nullable();
            $table->string('programa_tributa')->nullable();
            $table->text('descripcion')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('actividades');
    }
};
