import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import {Page} from '../models/pagination.model';
import { Region } from '../models/region.model';
import { RegionDetail } from '../models/region-detail.model';
import { RegionCreate } from '../models/region-create.model';
import { RegionUpdate } from '../models/region-update.model';
export type SortDirection = 'asc' | 'desc';


@Injectable({
  providedIn: 'root',
})
export class RegionService {
  private readonly baseUrl = `${environment.apiUrl}/api/regions`;

  constructor(private http: HttpClient){}

  // fecthRegions(): Observable<Page<Region>>{
  //   const params = new HttpParams()
  //   .set('page', page)
  //   .set('size', size)
  //   .set('sort', sort);
  //   return this.http.get<Page<Region>>(this.baseUrl, {params})
  // }

  fetchRegions(page: number, size:number,sort:string): Observable<Page<Region>>{
    const params = new HttpParams()
    .set('page', page)
    .set('size', size)
    .set('sort', sort);
    return this.http.get<Page<Region>>(this.baseUrl, {params})
  }

  fetchRegionById(id: number): Observable<RegionDetail>{
    return this.http.get<RegionDetail>(`${environment.apiUrl}/regions(${id})`);
  }

  createRegion(dto: RegionCreate):Observable<Region>{
    return this.http.post<Region>(this.baseUrl, dto);
  }
  updateRegion(id: number, dto: RegionUpdate): Observable<Region>{
    return this.http.put<Region>(`${environment.apiUrl}/api/regions/${id}`, dto);
  }

  deleteRegion(id:number): Observable<void>{
    return this.http.delete<void>(`${environment.apiUrl}/regions/${id}`);
  }
}
