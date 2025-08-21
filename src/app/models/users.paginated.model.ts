import { UserIndexModel } from "./user.index.model";

export interface UsersPaginatedModel {
  elements: UserIndexModel[];

  pageNumber: number;
  perPageCount: number;
  pagesCount: number;
}
