import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { tap, catchError, map } from 'rxjs/operators';

export interface Pet {
  idPet?: number;
  nome: string;
  raca: string;
  idade?: number;
  porte?: string;
  statusVacina?: string;
  historico?: string;
}

export interface Tutor {
  idTutor?: number;
  nome: string;
  email: string;
  cpf: string;
  telefone: string;
  morada: string;
  pets?: Pet[];
}

@Injectable({
  providedIn: 'root'
})
export class TutorService {
  private readonly baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  listarTutores(): Observable<Tutor[]> {
    return this.http.get<Tutor[]>(`${this.baseUrl}/tutores`);
  }

  cadastrarTutor(tutor: Tutor): Observable<Tutor> {
    return this.http.post<Tutor>(`${this.baseUrl}/tutores`, tutor).pipe(
      tap(response => {
        console.log('✅ Resposta do backend:', response);
      }),
      catchError(error => {
        console.error('❌ Erro no catchError:', error);
        if (error.error instanceof ErrorEvent) {
          // Erro cliente-side
          console.error('Erro do cliente:', error.error.message);
        } else {
          // Erro servidor-side (ex: 404, 500)
          console.error(`Erro ${error.status}: ${error.message}`);
        }
        return of(null as any);
      })
    );
  }

  deletarTutor(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/tutores/${id}`);
  }

  listarPets(): Observable<Pet[]> {
    return this.http.get<Pet[]>(`${this.baseUrl}/pets`);
  }
}
