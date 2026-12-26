export interface ApiResponse<T>{
    code:number,
    msg:string,
    dataset:T
}

export function ok<T>(dataset:T,msg?:string):ApiResponse<T>{
    return {
        code: 200,
        msg: msg ?? "",
        dataset
    }
}

export function fail(status:number,msg:string):ApiResponse<null>{
    return {
        code:status,
        msg,
        dataset:null
    }
}