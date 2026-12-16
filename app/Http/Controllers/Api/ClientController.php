<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class ClientController extends Controller
{
    public function index(Request $request)
    {
        $query = $request->user()->clients()->latest();

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('search')) {
            $query->where('name', 'like', '%' . $request->search . '%');
        }

        return $query->paginate(10);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'nullable|email',
            'phone' => 'nullable|string|max:30',
            'company' => 'nullable|string|max:255',
            'status' => 'nullable|in:prospect,active,lost',
        ]);

        $client = $request->user()->clients()->create($data);

        return response()->json($client, 201);
    }

    public function show(Request $request, string $id)
    {
        return $request->user()->clients()->with(['tasks', 'notes'])->findOrFail($id);
    }

    public function update(Request $request, string $id)
    {
        $client = $request->user()->clients()->findOrFail($id);

        $data = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'email' => 'nullable|email',
            'phone' => 'nullable|string|max:30',
            'company' => 'nullable|string|max:255',
            'status' => 'nullable|in:prospect,active,lost',
        ]);

        $client->update($data);

        return $client;
    }

    public function destroy(Request $request, string $id)
    {
        $request->user()->clients()->findOrFail($id)->delete();

        return response()->noContent();
    }
}