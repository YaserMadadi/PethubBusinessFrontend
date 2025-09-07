import { lastValueFrom, map, Observable } from "rxjs";
import { MenuSection, MenuSectionService } from "../../../entities/app/menuSection";
import { Injectable } from "@angular/core";
import { ResultData } from "../../../../core/tools";

@Injectable({ providedIn: "root" })
export class MenuSectionServiceExtended extends MenuSectionService {
  constructor() {
    super();
  }

  loadUserMenu(userType: "BusinessOwner" | "Staff"): Observable<MenuSection[]> {

    let url = `/app/menuSection/loadByUserType/${userType == "Staff" ? 1 : 2}`;
    console.log("Load menu url : ", url);
    let resultList$ = this.api_operation.GetByUrl<MenuSection>(url).pipe(
      map(i => i.data)
    );

    return resultList$;
  }
}