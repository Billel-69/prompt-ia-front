import {Component, inject, signal} from '@angular/core';
import {PromptCard} from '../prompt-card/prompt-card';
import {PromptService} from '../services/prompt-service';
import {PromptResponse} from '../dto/response/prompt-response';
import {ReactionService} from '../services/reaction-service';
@Component({
  imports: [
    PromptCard
  ],
  selector: 'app-prompt-page',
  styleUrl: './prompt-page.css',
  templateUrl: './prompt-page.html',
})
export class PromptPage {
  promptService = inject(PromptService)

  reactionService = inject(ReactionService)

  listPrompt = this.promptService.prompts;

  listReaction=this.reactionService.reaction;

  ngOnInit() {
    this.promptService.getPrompts().subscribe()

  }

  searchLike(id:number){
    const prompt =this.listReaction().find(p => p.id == id && p.event=="LIKE")

    return !!prompt;

  }
  searchDislike(id:number){
    const prompt =this.listReaction().find(p => p.id == id && p.event=="DISLIKE")

    return !!prompt;

  }

}
