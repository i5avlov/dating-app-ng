import { UserIndexModel } from "./user.index.model";

export interface UsersPaginatedModel {
  onPageElements: UserIndexModel[];

  pageNumber: number;
  perPageCount: number;
  pagesCount: number;
}
