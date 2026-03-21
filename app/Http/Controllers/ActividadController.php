<?php

namespace App\Http\Controllers;

use App\Http\Requests\ActividadStoreRequest;
use App\Http\Requests\ActividadUpdateRequest;
use App\Models\Actividad;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ActividadController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Actividad::with('user')
            ->orderBy('dia', 'desc')
            ->orderBy('hora', 'desc');

        if ($request->filled('tipo')) {
            $query->where('tipo_actividad', $request->input('tipo'));
        }

        if ($request->filled('buscar')) {
            $search = $request->input('buscar');
            $query->where(function ($q) use ($search) {
                $q->where('nombre_actividad', 'like', "%{$search}%")
                    ->orWhere('institucion', 'like', "%{$search}%")
                    ->orWhere('manifestacion', 'like', "%{$search}%");
            });
        }

        $actividades = $query->paginate(12)->withQueryString();

        return Inertia::render('actividades/index', [
            'actividades' => $actividades,
            'filters' => $request->only(['tipo', 'buscar']),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('actividades/create');
    }

    public function store(ActividadStoreRequest $request): RedirectResponse
    {
        $request->user()->actividades()->create($request->validated());

        return to_route('actividades.index');
    }

    public function show(Actividad $actividad): Response
    {
        $actividad->load('user');

        return Inertia::render('actividades/show', [
            'actividad' => $actividad,
        ]);
    }

    public function edit(Actividad $actividad): Response
    {
        $this->authorize('update', $actividad);

        return Inertia::render('actividades/edit', [
            'actividad' => $actividad,
        ]);
    }

    public function update(ActividadUpdateRequest $request, Actividad $actividad): RedirectResponse
    {
        $this->authorize('update', $actividad);

        $actividad->update($request->validated());

        return to_route('actividades.index');
    }

    public function destroy(Request $request, Actividad $actividad): RedirectResponse
    {
        $this->authorize('delete', $actividad);

        $actividad->delete();

        return to_route('actividades.index');
    }
}
