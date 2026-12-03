<?php

namespace App\Http\Controllers;

use App\Models\Otp;
use App\Models\User;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

class AuthController extends Controller
{
    public function login()
    {
        return Inertia::render('login');
    }

    public function sendOtp(Request $request)
    {
        $request->validate([
            'mobile' => 'required|digits:10',
        ]);

        try {
            $number = (string) random_int(100000, 999999);
            $http = Http::withToken("otpf_M9Q_AmVA6fqgqbLu6t6EzNw5l44QAVj4Fk8V8Y9q")->post("https://otpflow.in/send-otp", [
                'number' => $request->mobile,
                'purpose' => 'login',
                'ttl' => 10,
                'otp' => $number,
                'otp_length' => 6
            ]);

            Otp::updateOrCreate(
                [
                    'mobile' => $request->mobile
                ],
                [
                    'purpose' => 'login',
                    'mobile' => $request->mobile,
                    'otp' => $number,
                    'otp_id' => $http->json('otp_id'),
                    'expires_at' =>  now()->addMinutes(10)
                ]
            );

            return back();
        } catch (\Throwable $th) {
            return back()->with(["error" => "Connection Failed,Please try again."]);
        }
    }

    public function registerHandler(Request $request)
    {
        $request->validate([
            'mobile' => 'required|digits:10',
            'otp' => 'required|digits:6'
        ]);

        try {
            $number = (string) random_int(10000000, 99999999);
            $otp = Otp::where('mobile', $request->mobile)->orderBy('created_at')->latest()->first();
            if (isset($otp->otp_id) && $otp->otp === $request->otp && !now()->greaterThan(($otp->expires_at))) {
                $user = User::firstOrCreate(
                ['mobile' => $request->mobile],    
                [
                    'uid' => $number,
                    'name' => 'Player' . $number,
                    'ip' => $request->ip(),
                    'mobile' => $request->mobile,
                    'password' => Hash::make($request->otp),
                ]);
                $otp->delete();
                $user->update([
                    'verify_at' => now()
                ]);
                Auth::login($user);
                return redirect()->route('home');
            } else {
                throw new Exception("Invalid or expire otp");
            }
        } catch (\Throwable $th) {
            Log::error($th->getMessage(), []);
            throw ValidationException::withMessages([
                'otp' => $th->getMessage()
            ]);
        }
    }

    public function logout()
    {
        Auth::logout();
        return redirect()->route('home');
    }

    public function profilePage(Request $request)
    {
        return Inertia::render('profilePage', [
            'uid' => $request->uid
        ]);
    }
}
