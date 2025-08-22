import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { MessageConversationModel } from '../../models/message.conversation.model';
import { MessageSendModel } from '../../models/message.send.model';
import { ConversationModel } from '../../models/conversation.model';

@Injectable({
  providedIn: 'root'
})
export class MessagesService {
  private baseUrl = 'http://localhost:5000';

  constructor(private httpClient: HttpClient) {

  }

  public getConversationMessages(otherUserId: string | null): Observable<ConversationModel> {
    return this.httpClient
      .get<ConversationModel>(this.baseUrl + `/messages/users/${otherUserId}/conversation`);
  }

  public sendMessage(messageData: MessageSendModel, otherUserId: string | null): Observable<ConversationModel> {
    return this.httpClient
      .post<ConversationModel>(this.baseUrl + `/messages/users/${otherUserId}/conversation`, messageData);

  }
}
