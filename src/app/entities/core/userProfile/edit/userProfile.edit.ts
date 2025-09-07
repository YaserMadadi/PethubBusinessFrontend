

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { UserProfile, UserProfileService } from '..';
import { Gender } from '../../gender';



@Component({
  selector: 'core-userProfile-edit',
  templateUrl: './userProfile.edit.html',
  styleUrls: ['./userProfile.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class UserProfileEditUI extends EditUI<UserProfile> {
    
  constructor(public override service: UserProfileService = inject(UserProfileService )) {
    super(service); 
    this.genderLinker = new ForeignkeyLinker<Gender>(this.service.genderService, true);
  }

  @Input() 
  set genderLocked(value: boolean) {
    this.genderLinker.locked = value;
  }

  public genderLinker: ForeignkeyLinker<Gender>;

}
