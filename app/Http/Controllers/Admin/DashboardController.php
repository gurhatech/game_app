<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Diposit;
use App\Models\User;
use App\Models\VerifyUtr;
use App\Models\Withdraw;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $users = User::with('diposit')->get();
        return Inertia::render('Admin/Dashboard', ['users' => $users]);
    }

    public function userEdit(Request $request, User $user)
    {
        $request->validate(['amount' => 'required']);
        $user = User::where('id', $user->id)
            ->lockForUpdate()
            ->first();

        $amount = $request->amount;
        $bonus = bcmul($amount, 0.18);
        $afterAmount = bcadd($amount, $bonus);

        $user->balance = bcadd($user->balance, $afterAmount);
        $user->save();
        return back();
    }

    public function diposit(Request $request)
    {
        if ($request->search) {
            $query = $request->search;

            $diposits = Diposit::with('user')->where('status', $request->status)->where('utr', 'like', "%{$query}%")->get();
            return Inertia::render("Admin/Diposit", ['diposits' => $diposits, 's' => $query]);
        } else {
            $diposits = Diposit::with('user')->get();
            return Inertia::render("Admin/Diposit", ['diposits' => $diposits]);
        }
    }

    public function withdraw(Request $request)
    {
        $search = $request->search;

        $withdraws = DB::table('withdraws as w')
            ->leftJoin('users as u', 'u.id', '=', 'w.user_id')
            ->leftJoin('bank_accounts as a', 'a.id', '=', 'w.bank_account_id')
            ->where(function ($query) use ($search) {
                $query->where('w.Order_id', 'LIKE', "%{$search}%")
                    ->orWhere('a.bank_account_no', 'LIKE', "%{$search}%")
                    ->orWhere('a.ifsc', 'LIKE', "%{$search}%")
                    ->orWhere('u.mobile', 'LIKE', "%{$search}%")
                    ->orWhere('w.status', 'LIKE', "%{$search}%");
            })
            ->select(
                'w.*',
                'u.name as user_name',
                'a.bank_account_no',
                'a.ifsc as bank_ifsc',
                'u.mobile as user_mobile',
                'u.balance as user_balance',
                'u.withdrawable' 
            )
            ->orderByDesc('w.created_at')
            ->get();

        return Inertia::render("Admin/Withdraw", ["withdraws" => $withdraws, 'search' => $search]);
    }

    public function utrPage()
    {
        $utrs = VerifyUtr::all();
        return Inertia::render("Admin/UtrPage",['utrs' => $utrs]);
    }

    public function updateDiposit(Diposit $diposit)
    {
        try {
            DB::transaction(function () use ($diposit) {
                $diposit = Diposit::whereKey($diposit->id)
                    ->lockForUpdate()
                    ->firstOrFail();

                if ($diposit->status !== "pending") {
                    throw new Exception("Diposit Already Processed.");
                }

                $user = User::whereKey($diposit->user_id)
                    ->lockForUpdate()
                    ->firstOrFail();

                $diposit->update([
                    "status" => "success"
                ]);

                $amount = $diposit->amount;
                $bonus = bcmul($amount, 0.18);
                $afterAmount = bcadd($amount, $bonus);

                $user->update([
                    'balance' => bcadd($user->balance, $afterAmount)
                ]);
                return back()->with('success', "diposit approve successfully.");
            });
        } catch (\Throwable $th) {
            return back()->with('error', $th->getMessage());
        }
    }

    public function updateWithdraw(Request $request, withdraw $withdraw)
    {
        try {
            DB::transaction(function () use ($withdraw) {
                $withdraw = Withdraw::whereKey($withdraw->id)
                    ->lockForUpdate()
                    ->firstOrFail();

                if ($withdraw->status !== "processing") {
                    throw new Exception("Diposit Already Processed.");
                }

                $withdraw->update([
                    'status' => "success"
                ]);

                return back()->with(['success' => "Withdraw approve successfully", 'unique_id' => Str::ulid()]);
            });
        } catch (\Throwable $th) {
            return back()->with(['error' => $th->getMessage(), 'unique_id' => Str::ulid()]);
        }
    }

    public function addUtr(Request $request) {
        $request->validate([
            'utr' => 'required',
            'status' => 'required'
        ]);
       try {
        VerifyUtr::create($request->all());
        return back()->with('success',"UTR Added Successfully");
       } catch (\Throwable $th) {
        return back()->with(['error' => $th->getMessage()]);
       }
    }
}
