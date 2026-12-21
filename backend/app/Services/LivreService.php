<?php

namespace App\Services;

use App\Models\Livre;
use Illuminate\Database\Eloquent\Collection;

class LivreService
{
    public function getAll(): Collection
    {
        return Livre::all();
    }

    public function getById(int $id): ?Livre
    {
        return Livre::find($id);   // returns null if not found
    }

    public function create(array $data): Livre
    {
        return Livre::create($data);
    }

    public function update(Livre $livre, array $data): Livre
    {
        $livre->update($data);     // only the keys present in $data are changed

        return $livre->fresh();    // reload the real values from the database
    }

    public function delete(Livre $livre): void
    {
        $livre->delete();
    }
}