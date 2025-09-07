

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { HubMenu, HubMenuBuilder } from '.';



@Injectable({ providedIn: 'root' })
export class HubMenuService extends Service<HubMenu> implements IService<HubMenu> {

  constructor(){
    super(HubMenu.Info, inject(HubMenuBuilder));
  }

  

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<HubMenu> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<HubMenu[]> {
    return super.RetrieveAll();
  }

  override Save(hubMenu: HubMenu): Observable<HubMenu> {
    if (!HubMenu.Validate(hubMenu)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(hubMenu);
    }
    return super.Save(hubMenu);
  }

  override SaveAttached(hubMenu: HubMenu): Observable<HubMenu> {
    if (!HubMenu.Validate(hubMenu)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(hubMenu);
    }
    return super.SaveAttached(hubMenu);
  }

  override SaveCollection(hubMenuList: HubMenu[]): Observable<Result> {
    return super.SaveCollection(hubMenuList);
  }

  override Delete(hubMenu: HubMenu): Observable<boolean> {
    return super.Delete(hubMenu);
  }

  override Seek(hubMenu: HubMenu = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<HubMenu[]> {
    return super.Seek(hubMenu); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(hubMenu: HubMenu): Observable<HubMenu> {
    return super.SeekLast(hubMenu);
  }

  override SeekByValue(value: string = ''): Observable<HubMenu[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
