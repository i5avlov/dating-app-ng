import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { MessageSendModel } from '../../models/messages/message.send.model';
import { ConversationModel } from '../../models/messages/conversation.model';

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
