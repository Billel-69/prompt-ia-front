import {Component, effect, inject, input, output, signal} from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import {Toast} from 'primeng/toast';
import {MessageService} from 'primeng/api';
import {Dialog} from 'primeng/dialog';
import {FileSelectEvent, FileUpload} from 'primeng/fileupload';
import {InputText} from 'primeng/inputtext';
import {Textarea} from 'primeng/textarea';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import { FormsModule, ReactiveFormsModule} from '@angular/forms';
import { Pencil } from '@primeicons/angular/pencil';
import { ThumbsUp } from '@primeicons/angular/thumbs-up';
import { ThumbsDown } from '@primeicons/angular/thumbs-down';
import {PromptReactionRequest} from '../dto/request/prompt-reaction-request';
import {ReactionEnum} from '../enums/reaction-enum';
import {ReactionService} from '../services/reaction-service';
import { DatePipe } from '@angular/common';
import {PromptService} from '../services/prompt-service';
import {PromptResponse} from '../dto/response/prompt-response';
import {ModifyPromptRequest} from '../dto/request/modify-prompt-request';
import { Trash } from '@primeicons/angular/trash';



@Component({
  imports: [
    Trash,
    CardModule,
    ButtonModule,
    Toast,
    Dialog,
    FileUpload,
    InputText,
    Textarea,
    ReactiveFormsModule,
    FormsModule,
    Pencil,
    ThumbsUp,
    ThumbsDown,
    DatePipe
  ],
  selector: 'app-prompt-card',
  styleUrl: './prompt-card.css',
  templateUrl: './prompt-card.html',
})
export class PromptCard {
  private reactionService = inject(ReactionService)
  reload = output()

  private promptService = inject(PromptService)


  user= null;


  isLiked=input.required<boolean>()
  isDisliked=input.required<boolean>()
  prompt= input.required<PromptResponse>();


  image = signal<string>('');

  messagerService = inject(MessageService);


  visible: boolean=false;



  modifyPromptForm= new FormGroup({
    titre:new FormControl(''),
    description:new FormControl(''),
    img:new FormControl<File | null>(null)
  });



  constructor() {
    effect(()=>{
      this.refreshImage()
    })
  }



  copierPrompt(texte : string){
    navigator.clipboard.writeText(texte)
    console.log(this.prompt().img)
    try{
      this.messagerService.add(
        {
          severity: 'succes',
          summary: 'Succès',
          detail : 'Votre prompt a bien été copier',
          life : 2000
        }
      )
    }
    catch (e) {
      this.messagerService.add(
        {
          severity: 'Error',
          summary: 'Erreur',
          detail: `Une erreure est survenue: ${e}`,
          life: 2000
        }
      )

    }

  }

  protected modifierPrompt(prompt: PromptResponse) {
    this.modifyPromptForm.controls.titre.setValue(prompt.titre);
    this.modifyPromptForm.controls.description.setValue(prompt.description);
    this.modifyPromptForm.controls.img.setValue(null);
    this.visible = true;
  }

  protected selectedFile(event: FileSelectEvent) {
    const file = event.files[0]
    console.log("evenement declenche",event)
    this.modifyPromptForm.controls.img.setValue(file)

  }
  enregistrerModification() {
    if (this.modifyPromptForm.invalid) {
      this.modifyPromptForm.markAllAsTouched();
      console.log("invalide")
      console.log(this.modifyPromptForm.value)
      return;
    }
    console.log("valide")
    const formData = new FormData();
    formData.append('titre', this.modifyPromptForm.value.titre!);
    formData.append('description', this.modifyPromptForm.value.description!);
    const img = this.modifyPromptForm.value.img!
    if ( img instanceof  File){
      formData.append('file',this.modifyPromptForm.value.img!)
    }
    this.promptService.modifyPrompt(this.prompt().id, formData).subscribe({
      next: () => {
        this.messagerService.add({
          severity: 'success',
          summary: 'Succès',
          detail: 'Le prompt a bien été modifié',
          life: 2000
        });
        this.visible = false;
        this.reload.emit()
      },
      error: (e) => {
        this.messagerService.add({
          severity: 'error',
          summary: 'Erreur',
          detail: `Une erreur est survenue: ${e}`,
          life: 2000
        });
      }
    });
  }





  protected like() {
    const reaction: PromptReactionRequest = {
      id : 1,
      userId: this.user,
      event: ReactionEnum.LIKE,
      promptId: this.prompt().id
    };
    this.reactionService.addReaction(reaction).subscribe({});
  }

  protected disLike() {
    const reaction: PromptReactionRequest = {
      id: 1,
      userId: this.user,
      event: ReactionEnum.DISLIKE,
      promptId: this.prompt().id
    };
    this.reactionService.addReaction(reaction).subscribe({});
  }
  refreshImage(){
    this.promptService.getImage(this.prompt().img).subscribe(
      {
        next: (blob)=>{
          const oldUrl = this.image()
          const newUrl = URL.createObjectURL(blob)
          this.image.set(newUrl)
          if (oldUrl){
            URL.revokeObjectURL(oldUrl)
          }
        }
      }
    )
  }

  protected deletePrompt() {
    console.log("suppression...")
    this.promptService.deletePrompt(this.prompt().id).subscribe(
      {
        next: ()=>{
          this.reload.emit()
        }
      }
    )

  }
}
