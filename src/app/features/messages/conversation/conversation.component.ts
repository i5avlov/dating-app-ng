import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MessagesService } from '../../../core/services/messages.service';
import { MessageSendModel } from '../../../models/messages/message.send.model';
import { AuthService } from '../../../core/services/auth.service';
import { ActivatedRoute } from '@angular/router';
import { UsersService } from '../../../core/services/users.service';
import { DatePipe, NgClass } from '@angular/common';
import { ConversationModel } from '../../../models/messages/conversation.model';

@Component({
  selector: 'app-conversation',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, DatePipe],
  templateUrl: './conversation.component.html',
  styleUrl: './conversation.component.scss'
})
export class ConversationComponent implements OnInit {
  public conversationPartnerId: string | null = null;
  public currentUserId: string | undefined;

  public conversationData = signal<ConversationModel | null>(null);
  public messageForm: FormGroup;

  constructor(
    private messagesService: MessagesService,
    private usersService: UsersService,
    private authService: AuthService,
    private formBuilder: FormBuilder,
    private route: ActivatedRoute
  ) {
    this.messageForm = this.formBuilder.group({
      content: ['', [Validators.required]]
    });

  }

  public get content() {
    return this.messageForm.get('content')?.value;
  }

  public ngOnInit() {
    this.conversationPartnerId = this.route.snapshot.paramMap.get('userId');
    this.currentUserId = this.authService.user()?.id;

    this.messagesService
      .getConversationMessages(this.conversationPartnerId)
      .subscribe(response => {
        console.log(response);

        this.conversationData.set(response);
      });

  }

  public onSubmit() {
    if (!this.messageForm.valid) {
      return;
    }

    const { content } = this.messageForm.value;

    const message: MessageSendModel = {
      content: content
    }

    this.messagesService
      .sendMessage(message, this.conversationPartnerId)
      .subscribe(response => {
        this.conversationData.set(response);
      });

    this.messageForm.reset();
  }

  public getUserName(firstName?: string, lastName?: string) {
    return this.usersService.getUserName(firstName, lastName);
  }

  public getUserAge(dateOfBirth?: string) {
    return this.usersService.getUserAge(dateOfBirth);
  }

}
