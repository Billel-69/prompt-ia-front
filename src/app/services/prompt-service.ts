import {inject, Service, signal} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../environments/environment';
import {PromptResponse} from '../dto/response/prompt-response';
import {CreatePromptRequest} from '../dto/request/create-prompt-request';
import {ModifyPromptRequest} from '../dto/request/modify-prompt-request';
import {tap} from 'rxjs';

@Service()
export class PromptService {
  private  http = inject(HttpClient)
  private apiUrl = environment.apiUrl
  private _prompts = signal<PromptResponse[]>([]);
  readonly prompts = this._prompts.asReadonly();

  getPrompts(){
      return this.http.get<PromptResponse[]>(`${this.apiUrl}/prompt`).pipe(
        tap (
          prompts=> this._prompts.set(prompts)
        )
      );
  }

  addPrompt(prompt: CreatePromptRequest) {
      const formData = new FormData();
      formData.append('titre', prompt.titre);
      formData.append('description', prompt.description);
      formData.append('file', prompt.img);
      return this.http.post(`${this.apiUrl}/prompt`, formData).pipe(
        tap(() => this.getPrompts().subscribe())
      );
  }

  getImage(id:string){
    return this.http.get(`${this.apiUrl}/prompt/${id}/image`,{
      responseType:'blob'
    });
  }

  modifyPrompt(id: number, request: FormData) {
    return this.http.put(`${this.apiUrl}/prompt/${id}`, request);
  }

  deletePrompt(id:number){
    return this.http.delete(`${this.apiUrl}/prompt/${id}`)
  }


}
