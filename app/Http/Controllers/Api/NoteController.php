<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Note;
use Illuminate\Http\Request;

class NoteController extends Controller
{
    public function index(Request $request, string $client)
    {
        $client = $request->user()->clients()->findOrFail($client);

        return $client->notes()->latest()->get();
    }

    public function store(Request $request, string $client)
    {
        $client = $request->user()->clients()->findOrFail($client);

        $data = $request->validate([
            'content' => 'required|string',
        ]);

        return response()->json($client->notes()->create($data), 201);
    }

    public function update(Request $request, string $note)
    {
        $note = $this->ownedNote($request, $note);

        $data = $request->validate([
            'content' => 'required|string',
        ]);

        $note->update($data);

        return $note;
    }

    public function destroy(Request $request, string $note)
    {
        $this->ownedNote($request, $note)->delete();

        return response()->noContent();
    }

    private function ownedNote(Request $request, string $id): Note
    {
        return Note::whereHas('client', fn ($q) => $q->where('user_id', $request->user()->id))
            ->findOrFail($id);
    }
}
