

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { Staff, StaffBuilder } from '.';

import { GenderService } from '../gender';
import { UserCredentialService } from '../../app/userCredential';


@Injectable({ providedIn: 'root' })
export class StaffService extends Service<Staff> implements IService<Staff> {

  constructor(){
    super(Staff.Info, inject(StaffBuilder));
  }

  public genderService: GenderService = inject(GenderService);

	public userCredentialService: UserCredentialService = inject(UserCredentialService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<Staff> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<Staff[]> {
    return super.RetrieveAll();
  }

  override Save(staff: Staff): Observable<Staff> {
    if (!Staff.Validate(staff)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(staff);
    }
    return super.Save(staff);
  }

  override SaveAttached(staff: Staff): Observable<Staff> {
    if (!Staff.Validate(staff)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(staff);
    }
    return super.SaveAttached(staff);
  }

  override SaveCollection(staffList: Staff[]): Observable<Result> {
    return super.SaveCollection(staffList);
  }

  override Delete(staff: Staff): Observable<boolean> {
    return super.Delete(staff);
  }

  override Seek(staff: Staff = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<Staff[]> {
    return super.Seek(staff); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(staff: Staff): Observable<Staff> {
    return super.SeekLast(staff);
  }

  override SeekByValue(value: string = ''): Observable<Staff[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
