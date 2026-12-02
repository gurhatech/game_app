export type User = {
    id: number;
    uid: string;
    name: string;
    mobile: string;
    balance:number;
    withdrawable:number
    is_guest:boolean;
    verify_at: string | null;
    created_at: string;
    updated_at: string;
    // [key: string]: unknown; // This allows for additional properties...
};

export type Auth = {
    user: User;
};

export type BankAccountType = {
    id : number ;
    user_id : number;
    name : string;
    bank_account_no :string;
    ifsc : string;
    status : boolean;
    created_at: string;
    updated_at: string;
}

export type WithdrawTransactionType =  {
    id : number ;
    user_id:number;
    bank_account_id:number;
    Order_id:string;
    amount:number;
    payment_type:string;
    status: string;
    created_at: string;
    updated_at: string;
    user:User;
    bank_account:BankAccountType
}

export type DipositTransactionType =  {
    id : number ;
    user_id:number;
    Order_id:string;
    amount:number;
    wager_amount:number;
    payment_type:string;
    status: string;
    utr : string ;
    created_at: string;
    updated_at: string;
    user : User;
}
