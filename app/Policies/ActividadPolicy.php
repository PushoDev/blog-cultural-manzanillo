<?php

namespace App\Policies;

use App\Models\Actividad;
use App\Models\User;

class ActividadPolicy
{
    public function update(User $user, Actividad $actividad): bool
    {
        return $user->id === $actividad->user_id;
    }

    public function delete(User $user, Actividad $actividad): bool
    {
        return $user->id === $actividad->user_id;
    }
}
