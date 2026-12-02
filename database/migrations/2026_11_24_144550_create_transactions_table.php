<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('transactions', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('member_account');
            $table->foreign('member_account')->references('id')->on('users')->OnDelete('cascade');
            $table->string('provider')->nullable();
            $table->string('game_round')->nullable();
            $table->string('game_uid')->nullable();
            $table->decimal('bet_amount')->nullable();
            $table->decimal('win_amount')->nullable();
            $table->decimal('before_amount')->nullable();
            $table->decimal('after_amount')->nullable();
            $table->string('type')->default('bet');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('transactions');
    }
};
