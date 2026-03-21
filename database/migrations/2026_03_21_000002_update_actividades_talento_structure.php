<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('actividades', function (Blueprint $table) {
            $table->dropColumn(['talento', 'talento_detallado']);
        });

        Schema::table('actividades', function (Blueprint $table) {
            $table->json('talentos_generales')->nullable()->after('manifestacion');
            $table->json('profesionales')->nullable()->after('talentos_generales');
            $table->json('aficionados')->nullable()->after('profesionales');
        });
    }

    public function down(): void
    {
        Schema::table('actividades', function (Blueprint $table) {
            $table->dropColumn(['talentos_generales', 'profesionales', 'aficionados']);
        });

        Schema::table('actividades', function (Blueprint $table) {
            $table->json('talento')->nullable();
            $table->json('talento_detallado')->nullable();
        });
    }
};
