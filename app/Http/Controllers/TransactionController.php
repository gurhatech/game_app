<?php

namespace App\Http\Controllers;

use App\Models\Diposit;
use App\Models\Withdraw;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class TransactionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $type = $request->transactionType ;
        $data = null;
        if($type === "withdraw"){
            $data = Withdraw::where('user_id',Auth::id())->orderBy('created_at','DESC')->get();
        }else{
            $data = Diposit::where('user_id',Auth::id())->orderBy('created_at','DESC')->get();
        }
        return Inertia::render('transaction',['transactions' => $data,'transactionType' => $type]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
