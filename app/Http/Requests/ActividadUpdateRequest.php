<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ActividadUpdateRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'tipo_actividad' => ['required', 'in:modelo_general,comunidad_transformacion'],
            'institucion' => ['required', 'string', 'max:255'],
            'nombre_actividad' => ['required', 'string', 'max:255'],
            'dia' => ['required', 'date'],
            'hora' => ['required', 'date_format:H:i'],
            'lugar' => ['nullable', 'string', 'max:255'],
            'manifestacion' => ['required', 'string', 'max:255'],
            'talentos_generales' => ['nullable', 'array'],
            'profesionales' => ['nullable', 'array'],
            'aficionados' => ['nullable', 'array'],
            'grupos_etarios' => ['nullable', 'array'],
            'proyectos_socioculturales' => ['nullable', 'array'],
            'programa_tributa' => ['nullable', 'string', 'max:255'],
            'descripcion' => ['nullable', 'string'],
        ];
    }

    public function messages(): array
    {
        return [
            'tipo_actividad.required' => 'El tipo de actividad es obligatorio.',
            'tipo_actividad.in' => 'El tipo de actividad debe ser "Modelo General" o "Comunidad de Transformación".',
            'institucion.required' => 'La institución es obligatoria.',
            'nombre_actividad.required' => 'El nombre de la actividad es obligatorio.',
            'dia.required' => 'La fecha es obligatoria.',
            'dia.date' => 'La fecha debe ser una fecha válida.',
            'hora.required' => 'La hora es obligatoria.',
            'hora.date_format' => 'La hora debe tener el formato HH:MM.',
            'manifestacion.required' => 'La manifestación cultural es obligatoria.',
        ];
    }
}
