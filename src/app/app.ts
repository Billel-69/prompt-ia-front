import {Component, inject, signal} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {ButtonDirective} from 'primeng/button';
import {Dialog} from 'primeng/dialog';
import {Textarea} from 'primeng/textarea';
import {InputText} from 'primeng/inputtext';
import {FileSelectEvent, FileUpload} from 'primeng/fileupload';
import {PromptService} from './services/prompt-service';
import {PromptResponse} from './dto/response/prompt-response';
import {CreatePromptRequest} from './dto/request/create-prompt-request';
import {PlusIcon} from 'primeng/icons';
import {User} from '@primeicons/angular';
import {keycloak} from './core/auth/keycloak.config';

@Component({
  imports: [RouterOutlet, AutoComplete, FormsModule, ButtonDirective, Dialog, Textarea, InputText, ReactiveFormsModule, FileUpload, PlusIcon, User],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('front-end');

  promptService = inject(PromptService);
  selected: string = '';
  filtered: PromptResponse[] = [];
  listPrompt = this.promptService.prompts;

  ngOnInit() {
    this.promptService.getPrompts().subscribe();
  }

  search(event: AutoCompleteCompleteEvent) {
    const query = event.query.toLowerCase();
    this.filtered = query
      ? this.listPrompt().filter((cmd) => cmd.titre.toLowerCase().includes(query))
      : [...this.listPrompt()];
  }

  visibleAddPrompt: boolean = false;
  visibleLogin: boolean = false;

  showDialog() {
    this.visibleAddPrompt = true;
  }

  promptForm = new FormGroup({
    titre: new FormControl('', [Validators.required]),
    description: new FormControl('', [Validators.required]),
    file: new FormControl<File | null>(null, Validators.required)
  });

  newPrompt: CreatePromptRequest | undefined;

  addPrompt() {
    if (this.promptForm.valid) {
      this.newPrompt = {
        titre: this.promptForm.value.titre!,
        description: this.promptForm.value.description!,
        img: this.promptForm.value.file!,
      };
      this.promptService.addPrompt(this.newPrompt).subscribe({
        next:()=>{

        }
      });
      this.visibleAddPrompt = false;
      this.promptForm.reset();
    }

    if (this.promptForm.invalid) {
      this.promptForm.markAllAsTouched();
    }
  }

  selectedFile(event: FileSelectEvent) {
    console.log('Événement déclenché !', event);
    const file = event.files[0];
    this.promptForm.controls.file.setValue(file);
    console.log(file);
  }

  protected showLogin() {
    this.visibleLogin = true;
    return keycloak.login()
  }

  protected showLogout() {
    return keycloak.logout()
  }

  protected login() {
    this.visibleLogin = false;
  }

  protected closeDialog() {
    this.visibleLogin = false;
  }
}
