<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreLivreRequest;
use App\Http\Requests\UpdateLivreRequest;
use App\Http\Resources\LivreResource;
use App\Services\LivreService;

class LivreController extends Controller
{
    public function __construct(private LivreService $service) {}

    public function index()
    {
        return LivreResource::collection($this->service->getAll());
    }

    public function show(int $id)
    {
        $livre = $this->service->getById($id);

        if (!$livre) {
            return response()->json(['message' => 'Livre introuvable'], 404);
        }

        return new LivreResource($livre);
    }

    public function store(StoreLivreRequest $request)
    {
        $livre = $this->service->create($request->validated());

        return (new LivreResource($livre))
            ->response()
            ->setStatusCode(201);
    }

    public function update(UpdateLivreRequest $request, int $id)
    {
        $livre = $this->service->getById($id);

        if (!$livre) {
            return response()->json(['message' => 'Livre introuvable'], 404);
        }

        $livre = $this->service->update($livre, $request->validated());

        return new LivreResource($livre); // 200 OK
    }

    public function destroy(int $id)
    {
        $livre = $this->service->getById($id);

        if (!$livre) {
            return response()->json(['message' => 'Livre introuvable'], 404);
        }

        $this->service->delete($livre);

        return response()->json(['message' => 'Livre supprimé avec succès'], 200);
    }
}