<?php

namespace App\Filament\Widgets;

use App\Models\Message;
use App\Models\Project;
use App\Models\Experience;
use App\Models\Resume;
use Filament\Widgets\StatsOverviewWidget as BaseWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;

class StatsOverview extends BaseWidget
{
    protected function getStats(): array
    {
        return [
            Stat::make('Total Projects', Project::count())
                ->description('Studi kasus yang dipublikasikan')
                ->descriptionIcon('heroicon-m-briefcase')
                ->color('success'),
            Stat::make('Total Experience', Experience::count())
                ->description('Riwayat karir profesional')
                ->descriptionIcon('heroicon-m-academic-cap')
                ->color('info'),
            Stat::make('New Messages', Message::where('status', 'new')->count())
                ->description('Pesan yang belum dibaca')
                ->descriptionIcon('heroicon-m-envelope')
                ->color('warning'),
            Stat::make('CV Downloads', Resume::sum('download_count'))
                ->description('Total ketertarikan recruiter')
                ->descriptionIcon('heroicon-m-arrow-down-tray')
                ->color('danger'),
        ];
    }
}
