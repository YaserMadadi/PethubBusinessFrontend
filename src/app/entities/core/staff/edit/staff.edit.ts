

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { Staff, StaffService } from '..';
import { Gender } from '../../gender';
import { UserCredential } from '../../../app/userCredential';



@Component({
  selector: 'core-staff-edit',
  templateUrl: './staff.edit.html',
  styleUrls: ['./staff.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class StaffEditUI extends EditUI<Staff> {
    
  constructor(public override service: StaffService = inject(StaffService )) {
    super(service); 
    this.genderLinker = new ForeignkeyLinker<Gender>(this.service.genderService, true);
		this.userCredentialLinker = new ForeignkeyLinker<UserCredential>(this.service.userCredentialService, true);
  }

  @Input() 
  set genderLocked(value: boolean) {
    this.genderLinker.locked = value;
  }

	@Input() 
  set userCredentialLocked(value: boolean) {
    this.userCredentialLinker.locked = value;
  }

  public genderLinker: ForeignkeyLinker<Gender>;

	public userCredentialLinker: ForeignkeyLinker<UserCredential>;

}
