<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Task;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function __invoke(Request $request)
    {
        $user = $request->user();

        $byStatus = $user->clients()
            ->selectRaw('status, count(*) as total')
            ->groupBy('status')
            ->pluck('total', 'status');

        $pendingTasks = fn () => Task::whereHas('client', fn ($q) => $q->where('user_id', $user->id))
            ->where('is_done', false);

        return response()->json([
            'clients_total' => $user->clients()->count(),
            'clients_by_status' => [
                'prospect' => $byStatus['prospect'] ?? 0,
                'active' => $byStatus['active'] ?? 0,
                'lost' => $byStatus['lost'] ?? 0,
            ],
            'tasks_pending' => $pendingTasks()->count(),
            'tasks_overdue' => $pendingTasks()->whereDate('due_date', '<', today())->count(),
            'tasks_today' => $pendingTasks()->whereDate('due_date', today())->count(),
            'upcoming_tasks' => $pendingTasks()
                ->with('client:id,name')
                ->orderBy('due_date')
                ->limit(5)
                ->get(),
        ]);
    }
}
