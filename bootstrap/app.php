<?php

use App\Http\Middleware\HandleInertiaRequests;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__ . '/../routes/web.php',
        commands: __DIR__ . '/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->web(append: [
            HandleInertiaRequests::class,
            AddLinkHeadersForPreloadedAssets::class,
        ])->alias([
            "verifyguest" => App\Http\Middleware\VerifyGuestAccount::class,
            "adminauth" => App\Http\Middleware\AdminMiddleware::class
        ])->validateCsrfTokens(except: [
            'callback',
            'api/callback',
        ])->redirectGuestsTo(function (Request $request) {
            if (!$request->user()) {
                if ($request->is('admin') || $request->is('admin/*')) {
                    return route('admin.login');
                }
            }
            return route('login');
        })->redirectUsersTo(function (Request $request) {
            if (Auth::guard('admin')->check() && $request->is('admin/*')) {
                return route('admin.index');
            } else {
                return route('home');
            }
            return route('login');
        });
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn(Request $request) => $request->is('api/*') || $request->expectsJson(),
        );
    })->create();
