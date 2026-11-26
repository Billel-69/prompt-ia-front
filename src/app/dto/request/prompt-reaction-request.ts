import {ReactionEnum} from '../../enums/reaction-enum';

export interface PromptReactionRequest {
  id: number | null;
  promptId: number | null;
  userId: number | null;
  event: ReactionEnum;
}
