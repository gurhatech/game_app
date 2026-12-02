<?php

namespace App\Http\Controllers;

use App\Models\BankAccount;
use App\Models\Diposit;
use App\Models\Withdraw;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Illuminate\Support\Str;

class WithdrawController extends Controller
{
    public function index()
    {
        $auth_id = Auth::user();
        $bank_account = BankAccount::where('user_id', $auth_id->id)->first();
        $diposit = Diposit::where('user_id', $auth_id->id)->latest()->first();

        return Inertia::render("withdraw", ['bank_account' => $bank_account, 'wager' => $diposit->wager_amount ?? 0.00]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'amount' => 'required',
        ]);
        $user = Auth::user();

        if (!$user->withdrawable) {
            return back()->with(['error' => "Insufficient withdrawable amount.", 'unique_id' => Str::ulid()]);
        }

        if (!BankAccount::where('user_id', $user->id)->first()) {
            return back()->with(['success' => "Please add a bank account before making a withdrawal.", 'unique_id' => Str::ulid()]);
        }

        if ($user->balance <= $request->amount) {
            return back()->with(['error' => "Insufficient withdrawable amount.", 'unique_id' => Str::ulid()]);
        }

        $order_id = substr(Str::ulid(),0,15);
        $bank_account_id =  $user->bank_account->id ;
   
        $withdraw = new Withdraw();
        $withdraw->user_id = $user->id;
        $withdraw->bank_account_id = $bank_account_id;
        $withdraw->Order_id = $order_id;
        $withdraw->amount = $request->amount;
        $withdraw->save();

        if ($withdraw->amount) {    
            DB::table('users')->where('id',$user->id)->update(['balance' => bcsub($user->balance, $withdraw->amount)]);
            return back();
        } else {
            return back()->with(['error' => "Connection failed please try again.", 'unique_id' => Str::ulid()]);
        }
    }
}
