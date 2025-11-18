import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { Axios, AxiosResponse } from 'axios';
import { firstValueFrom, Observable } from 'rxjs';

@Injectable()
export class AppService {
  constructor(private readonly httpService:HttpService){}
  async getAllUsers(): Promise<any[]> {
    const res=await this.httpService.axiosRef.get("http://localhost:3000/e-learn/api/v1/users");
    return res.data;
  }
}
