import { ConversationPartnerModel } from "./conversation.partner.model";
import { MessageConversationModel } from "./message.conversation.model";

export interface ConversationModel {
  messages: MessageConversationModel[];
  partnerData: ConversationPartnerModel;

}
