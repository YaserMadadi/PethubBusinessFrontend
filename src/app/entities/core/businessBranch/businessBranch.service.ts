

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { BusinessBranch, BusinessBranchBuilder } from '.';

import { BusinessService } from '../business';
import { CityService } from '../city';


@Injectable({ providedIn: 'root' })
export class BusinessBranchService extends Service<BusinessBranch> implements IService<BusinessBranch> {

  constructor(){
    super(BusinessBranch.Info, inject(BusinessBranchBuilder));
  }

  public businessService: BusinessService = inject(BusinessService);

	public cityService: CityService = inject(CityService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<BusinessBranch> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<BusinessBranch[]> {
    return super.RetrieveAll();
  }

  override Save(businessBranch: BusinessBranch): Observable<BusinessBranch> {
    if (!BusinessBranch.Validate(businessBranch)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(businessBranch);
    }
    return super.Save(businessBranch);
  }

  override SaveAttached(businessBranch: BusinessBranch): Observable<BusinessBranch> {
    if (!BusinessBranch.Validate(businessBranch)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(businessBranch);
    }
    return super.SaveAttached(businessBranch);
  }

  override SaveCollection(businessBranchList: BusinessBranch[]): Observable<Result> {
    return super.SaveCollection(businessBranchList);
  }

  override Delete(businessBranch: BusinessBranch): Observable<boolean> {
    return super.Delete(businessBranch);
  }

  override Seek(businessBranch: BusinessBranch = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<BusinessBranch[]> {
    return super.Seek(businessBranch); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(businessBranch: BusinessBranch): Observable<BusinessBranch> {
    return super.SeekLast(businessBranch);
  }

  override SeekByValue(value: string = ''): Observable<BusinessBranch[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
