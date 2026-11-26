import {ReactionEnum} from '../../enums/reaction-enum';

export interface PromptReactionResponse {
  id:number,
  promptId : number,
  userId:number,
  event: ReactionEnum
}
