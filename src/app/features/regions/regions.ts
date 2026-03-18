import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegionService, SortDirection } from '../../core/services/region.service';
import { Router, RouterLink } from '@angular/router';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { HttpErrorResponse } from '@angular/common/http';



@Component({
  selector: 'app-regions',
  standalone: true, 
  imports: [
    CommonModule, 
    MatTableModule, 
    MatPaginatorModule, 
    MatSortModule, 
    RouterLink
  ],
  templateUrl: './regions.html',
  styleUrl: './regions.scss',
})
export class Regions implements OnInit, AfterViewInit {
  displayedColumns: string[] = ['id', 'code', 'name', 'actions'];
  dataSource = new MatTableDataSource<Regions>([]); // Usa tu interfaz Region aquí

  totalElements = 0;
  currentPage = 0;
  pageSize = 10;
  sortColumn = 'name';
  sortDirection: SortDirection = 'asc';
  loading = false;
  error: string | null = null;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private regionService: RegionService, 
    private router: Router
  ) {}

  ngOnInit() {
    this.loadData(); // Llamamos a la función de carga
  }

  ngAfterViewInit() {
    // Esto es vital para que la tabla pueda ordenar y paginar
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  // Creamos esta función para no repetir código
  loadData() {
  this.loading = true;
  
  // 2. Pasa los 3 argumentos que pide tu servicio: page, size, sort
  // Nota: Si tu API espera el sort con dirección, podrías usar: `${this.sortColumn},${this.sortDirection}`
  this.regionService.fetchRegions(this.currentPage, this.pageSize, this.sortColumn).subscribe({
    next: (res: any) => {
      // 3. Si el servicio devuelve un objeto tipo "Page", 
      // los datos suelen estar en res.content
      this.dataSource.data = res.content || res; 
      this.totalElements = res.totalElements || res.length;
      this.loading = false;
    },
    error: (err) => {
      this.loading = false;
      this.error = 'Error al cargar los datos';
      if (err.status === 403) this.router.navigate(['/forbidden']);
    },
  });
}

  deleteRegion(id: number, code: string): void {
    const ok = confirm(`¿Seguro que quieres borrar la región ${code} (id=${id})?`);
    if (!ok) return;

    this.loading = true;
    this.error = null;

    this.regionService.deleteRegion(id).subscribe({
      next: () => {
        // Corregido: Llamamos a loadData() en lugar de la función inexistente fetchRegions
        this.loadData();
      },
      error: (err: unknown) => {
        this.loading = false;
        if (err instanceof HttpErrorResponse) {
          if (err.status === 401) { this.router.navigate(['/login']); return; }
          if (err.status === 403) { this.router.navigate(['/forbidden']); return; }
          if (err.status === 404) { this.error = 'La región ya no existe (404)'; return; }
          if (err.status === 409) { this.error = 'No se puede borrar: relación con otros datos'; return; }
        }
        this.error = 'Error al borrar la región';
      }
    });
  }
}