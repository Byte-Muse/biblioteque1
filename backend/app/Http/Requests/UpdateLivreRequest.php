<?php

namespace App\Http\Requests;

class UpdateLivreRequest extends StoreLivreRequest
{
    public function rules(): array
    {
        $rule = $this->isMethod('PATCH') ? 'filled' : 'required';

        return [
            'titre'    => [$rule, 'string', 'max:255'],
            'auteur'   => [$rule, 'string', 'max:150'],
            'prix'     => [$rule, 'numeric', 'min:0'],
            'quantite' => [$rule, 'integer', 'min:0'],
        ];
    }

    public function messages(): array
    {
        return array_merge(parent::messages(), [
            'titre.filled'    => 'Le titre ne peut pas être vide.',
            'auteur.filled'   => "L'auteur ne peut pas être vide.",
            'prix.filled'     => 'Le prix ne peut pas être vide.',
            'quantite.filled' => 'La quantité ne peut pas être vide.',
        ]);
    }
}