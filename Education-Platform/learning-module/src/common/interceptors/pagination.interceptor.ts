import {CallHandler, ExecutionContext, Injectable, NestInterceptor} from "@nestjs/common"
import {  map, Observable } from "rxjs";

@Injectable()
export class PaginationInterceptor implements NestInterceptor{
    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        // const request=context.switchToHttp().getRequest();
        // request.query={};
        // console.dir(request,{depth:null});
        // console.log("---------------------------------------------------");
        // console.dir(query,{depth:null});
        // const page= query.page || 1;
        // const limit=query.limit || 10;
        // const offset=(page-1)*limit;
// console.log("outside if----------------")
//         if(request.method=='GET'){
//             console.log("inside if----------------")
//             request.query.limit=limit;
//             request.query["offset"] = offset;
//             console.log({query:request.query})
//         }
        return next.handle().pipe(
            map((data) => {
                return data;
            }),
        );
    }
}