import { MessageSenderModel } from "./message.sender.model";

export interface MessageConversationModel {
  content: string;
  sendDate: string;
  sender: MessageSenderModel;
}
