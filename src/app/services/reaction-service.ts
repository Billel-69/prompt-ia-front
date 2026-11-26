import {inject, Service, signal} from '@angular/core';
import {PromptReactionRequest} from '../dto/request/prompt-reaction-request';
import {ReactionEnum} from '../enums/reaction-enum';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../environments/environment';
import {PromptReactionResponse} from '../dto/response/prompt-reaction-response';
import {tap} from 'rxjs';

@Service()
export class ReactionService {
  http = inject(HttpClient);
  private apiUrl = environment.apiUrl;
  private _reaction = signal<PromptReactionResponse[]>([])
  readonly reaction = this._reaction.asReadonly();

  private listReaction: PromptReactionRequest[] = [
    {
      promptId: 1,
      id: 1,
      event: ReactionEnum.LIKE,
      userId: 1
    }
  ];

  getListReaction() {
    return this.http.get<PromptReactionResponse[]>(`${this.apiUrl}/react`).pipe(
      tap(
          reactions => this._reaction.set(reactions)
      )
    )
  }

  addReaction(reaction: PromptReactionRequest) {
    return this.http.post(`${this.apiUrl}/react`, reaction);
  }

  removeReaction(id: number){
    return this.http.delete(`${this.apiUrl}/react/${id}`);
  }
}
