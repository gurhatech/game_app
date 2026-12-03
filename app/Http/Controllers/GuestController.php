<?php

namespace App\Http\Controllers;

use App\Models\Otp;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class GuestController extends Controller
{
    public function guestLogin(Request $request)
    {
        $number = (string) random_int(10000000, 99999999);

        $user = new User();
        $user->uid = $number;
        $user->name = 'Player' . $number;
        $user->ip = $request->ip();
        $user->is_guest = true;
        $user->password = Hash::make(Str::random(20));
        $user->save();
        Auth::login($user);
        return redirect()->route('home');
    }

    public function bind_mobile(Request $request)
    {
        $request->validate([
            'mobile' => 'required|digits:10|unique:users,mobile',
            'otp' => [
                'required',
                'digits:6',
            ]
        ]);


        try {
            $otp = Otp::where('mobile', $request->mobile)->orderBy('created_at')->latest()->first();
            $user = User::where('id', Auth::id())->first();
            if(!$otp || !$user->is_guest || now()->greaterThan(($otp->expires_at))){
                throw new \Exception("Otp invalid,please enter valid otp.");
            }
            if ($otp->otp == $request->otp) {
                $user->mobile = $request->mobile;
                $user->verify_at = Carbon::now();
                $user->is_guest = false;
                $user->save();

                $otp->delete();

                return redirect()->back();
            }
        } catch (\Throwable $th) {
            Log::error($th->getMessage(), []);
            throw ValidationException::withMessages([
                'otp' => $th->getMessage()
            ]);
        }
    }
}
