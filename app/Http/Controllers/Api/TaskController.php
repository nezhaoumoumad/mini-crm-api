<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Task;
use Illuminate\Http\Request;

class TaskController extends Controller
{
    public function index(Request $request, string $client)
    {
        $client = $request->user()->clients()->findOrFail($client);

        return $client->tasks()->orderBy('is_done')->orderBy('due_date')->get();
    }

    public function store(Request $request, string $client)
    {
        $client = $request->user()->clients()->findOrFail($client);

        $data = $request->validate([
            'title' => 'required|string|max:255',
            'due_date' => 'nullable|date',
        ]);

        return response()->json($client->tasks()->create($data), 201);
    }

    public function update(Request $request, string $task)
    {
        $task = $this->ownedTask($request, $task);

        $data = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'due_date' => 'nullable|date',
            'is_done' => 'sometimes|boolean',
        ]);

        $task->update($data);

        return $task;
    }

    public function destroy(Request $request, string $task)
    {
        $this->ownedTask($request, $task)->delete();

        return response()->noContent();
    }

    // Retrouve une tâche seulement si elle appartient à un client de l'utilisateur connecté
    private function ownedTask(Request $request, string $id): Task
    {
        return Task::whereHas('client', fn ($q) => $q->where('user_id', $request->user()->id))
            ->findOrFail($id);
    }
}