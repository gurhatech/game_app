<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use App\Models\User;

#[Fillable(['provider','member_account','game_round','game_uid','bet_amount','win_amount','before_amount','after_amount','type'])]
class Transaction extends Model
{
    public function user(){
        return $this->belongsTo(User::class,'user_id','id');
    }
}
