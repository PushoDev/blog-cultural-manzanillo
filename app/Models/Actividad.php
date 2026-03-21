<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Actividad extends Model
{
    use HasFactory;

    protected $table = 'actividades';

    protected $fillable = [
        'user_id',
        'tipo_actividad',
        'institucion',
        'nombre_actividad',
        'dia',
        'hora',
        'lugar',
        'manifestacion',
        'talentos_generales',
        'profesionales',
        'aficionados',
        'grupos_etarios',
        'proyectos_socioculturales',
        'programa_tributa',
        'descripcion',
    ];

    protected $casts = [
        'dia' => 'date',
        'hora' => 'datetime:H:i',
        'talentos_generales' => 'array',
        'profesionales' => 'array',
        'aficionados' => 'array',
        'grupos_etarios' => 'array',
        'proyectos_socioculturales' => 'array',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function scopeByTipo($query, string $tipo)
    {
        return $query->where('tipo_actividad', $tipo);
    }

    public function scopeUpcoming($query)
    {
        return $query->where('dia', '>=', now()->toDateString());
    }

    public function scopePast($query)
    {
        return $query->where('dia', '<', now()->toDateString());
    }
}
