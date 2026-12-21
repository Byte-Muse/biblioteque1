<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StoreLivreRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }


    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    
    public function rules(): array
    {
        return [
            'titre'    => ['required', 'string', 'max:255'],
            'auteur'   => ['required', 'string', 'max:150'],
            'prix'     => ['required', 'numeric', 'min:0'],
            'quantite' => ['required', 'integer', 'min:0'],
        ];
    }

    public function messages(): array  //to check data before the controller runss
    {
        return [
            'titre.required'    => 'Le titre est obligatoire.',
            'auteur.required'   => "L'auteur est obligatoire.",
            'prix.required'     => 'Le prix est obligatoire.',
            'prix.numeric'      => 'Le prix doit être un nombre.',
            'prix.min'          => 'Le prix doit être positif ou nul.',
            'quantite.required' => 'La quantité est obligatoire.',
            'quantite.integer'  => 'La quantité doit être un entier.',
            'quantite.min'      => 'La quantité doit être positive ou nulle.',
        ];
    }}
