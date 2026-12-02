<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\AdminLoginRequest;
use App\Models\Admin;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

class AuthController extends Controller
{
    public function login(){
        return Inertia::render('Admin/Login');
    }

    public function loginHandler(AdminLoginRequest $request){
        $validate = $request->validated();
        $email = $validate['email'];
        $password = $validate['password'];
        try {
            $user = Admin::where('email',$email)->first();
        
        if(!$user){
            throw ValidationException::withMessages(['email' => "this user not register"]);
        }
        if(Hash::check($password,$user->password)){
            Auth::guard('admin')->login($user);
            return redirect()->route('admin.index');
        }else{
            throw ValidationException::withMessages(['password' => "Password Incorrect!!"]);
        }
        } catch (\Throwable $th) {
             throw ValidationException::withMessages(['password' => $th->getMessage()]);
        }
    }
}
