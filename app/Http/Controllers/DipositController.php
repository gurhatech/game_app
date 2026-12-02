<?php

namespace App\Http\Controllers;

use App\Models\Diposit;
use App\Models\User;
use App\Models\VerifyUtr;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class DipositController extends Controller
{
    public function index()
    {
        return Inertia::render('diposit');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'amount' => 'required|numeric|min:100|max:100000',
        ], [
            'amount.required' => 'Please enter deposit amount.',
            'amount.numeric' => 'Please enter a valid amount.',
            'amount.min' => 'Minimum deposit amount is ₹100.',
            'amount.max' => 'Maximum deposit amount is ₹100000.',
        ]);

        try {

            $user = Auth::user();

            $orderId = (string) substr(Str::ulid(),0,15);
            $sessionId = (string) Str::uuid();

            $amount = round((float) $validated['amount'], 2);
            $wager = round($amount * 10, 2);

            DB::transaction(function () use (
                $user,
                $orderId,
                $amount,
                $wager
            ) {
                DB::table('diposits')->insert([
                    'user_id' => $user->id,
                    'Order_id' => $orderId,
                    'amount' => $amount,
                    'wager_amount' => $wager,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            });

            return redirect()->route('qr_code', [
                'Order_id' => $orderId,
                'amount' => $amount,
                'template' => 2,
                'session_id' => $sessionId,
            ]);
        } catch (\Throwable $e) {

            Log::error('Deposit creation failed', [
                'user_id' => Auth::id(),
                'error' => $e->getMessage(),
            ]);

            throw ValidationException::withMessages([
                'amount' => 'Unable to process your deposit. Please try again.',
            ]);
        }
    }

    public function qr_code()
    {
        return Inertia::render('qr_code');
    }

    public function sendUtr(Request $request)
    {
        $validated = $request->validate([
            'utr' => ['required', 'string', 'max:100'],
            'Order_id' => ['required', 'string'],
        ], [
            'utr.required' => 'Please enter your valid UTR.',
            'Order_id.required' => 'Order ID is required.',
        ]);

        $userId = Auth::id();

        $result = DB::transaction(function () use ($validated, $userId) {

            // Lock deposit row
            $deposit = Diposit::where('user_id', $userId)
                ->where('Order_id', $validated['Order_id'])
                ->lockForUpdate()
                ->first();

            if (!$deposit) {
                throw ValidationException::withMessages([
                    'utr' => 'Invalid deposit order.',
                ]);
            }

            // Prevent resubmission
            if (!empty($deposit->utr)) {
                throw ValidationException::withMessages([
                    'utr' => 'UTR already submitted for this order.',
                ]);
            }

            // Check UTR globally
            if (Diposit::where('utr', $validated['utr'])->exists()) {
                throw ValidationException::withMessages([
                    'utr' => 'This UTR already exists.',
                ]);
            }

            // Check UTR verification
            $verifyUtr = VerifyUtr::where('utr', $validated['utr'])
                ->first();

            // Save UTR
            $deposit->utr = $validated['utr'];

            if (!$verifyUtr) {
                $deposit->save();

                return [
                    'verified' => false,
                ];
            }

            // Lock user wallet
            $user = User::where('id', $userId)
                ->lockForUpdate()
                ->firstOrFail();

            // Amount calculation (18% bonus)
            $amount = number_format((float) $deposit->amount, 2, '.', '');

            $bonus = bcmul($amount, '0.18', 2);

            $totalAmount = bcadd($amount, $bonus, 2);

            // Update wallet
            $user->balance = bcadd(
                (string) $user->balance,
                $totalAmount,
                2
            );

            $user->save();

            // Mark deposit as completed
            $deposit->status = 'success';
            $deposit->save();

            return [
                'verified' => true,
                'amount' => $totalAmount,
            ];
        }, 3);

        if (!$result['verified']) {
            return redirect()->route('home');
        }

        return redirect()->route('home')
            ->with('success', "₹" . $result['amount'] . ' Successfully Deposit.');
    }

    public function supportUtr(Request $request){
        $request->validate([
            'utr' => 'required|string',
            'Order_id' => 'required|string'
        ]);

        $diposit = Diposit::where('Order_id',$request->Order_id)->update([
            'utr' => $request->utr
        ]);

        if(!$diposit){
            throw ValidationException::withMessages([
                'utr' => 'Unable to submit UTR for this order id.',
            ]);
        }

        return back()->with(['success' => "Utr Submit Successfully",'unique_id' => Str::ulid()]);   
    }
}
