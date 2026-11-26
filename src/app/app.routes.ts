import { Routes } from '@angular/router';
import {PromptPage} from './prompt-page/prompt-page';

export const routes: Routes = [
  {
    path:'',
    redirectTo:'prompts',
    pathMatch:'full'
  },
  {
    path:'prompts',
    component:PromptPage
  },
  {
    path:'**',
    redirectTo:'prompts'
  }

];
