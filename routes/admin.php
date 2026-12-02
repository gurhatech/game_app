<?php

use App\Http\Controllers\Admin\AuthController;
use App\Http\Controllers\Admin\DashboardController;
use Illuminate\Support\Facades\Route;


Route::prefix('admin')->group(function(){
    Route::middleware('guest:admin')->group(function(){
        Route::get('/login',[AuthController::class,'login'])->name('admin.login');
        Route::post('/loginhanler',[AuthController::class,'loginHandler']);
    });
    Route::middleware(['auth:admin'])->group(function(){
        Route::get('/',[DashboardController::class,'index'])->name('admin.index');
        Route::post('/{user}/edit',[DashboardController::class,'userEdit'])->name('admin.user.store');
        Route::get('/diposit',[DashboardController::class,'diposit'])->name('admin.diposit');
        Route::get('/withdraw',[DashboardController::class,'withdraw'])->name('admin.withdraw');
        Route::get('/utr',[DashboardController::class,'utrPage'])->name('admin.utrPage');
        Route::post('/diposit/{diposit}/edit',[DashboardController::class,'updateDiposit'])->name('admin.diposit.update');
        Route::post('/withdraw/{withdraw}/edit',[DashboardController::class,'updateWithdraw'])->name('admin.withdraw.update');
        Route::post('/utr/add',[DashboardController::class,'addUtr'])->name('admin.bankAccount.update');
    });
});

?>