
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { Business } from '../business';
import { Industry } from '../industry';




export class Testimonial extends BaseEntity implements IBaseEntity<Testimonial> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, Testimonial.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'testimonial', 'Testimonial');

  //endregion

  //#region Fields

	public business?: Business = new Business();
	
	public name: string = '';
	
	public position: string = '';
	
	public industry?: Industry = new Industry();
	
	public context: string = '';
	
	public isConfirmed?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  // No Item...

  //#endregion

  public static Validate(testimonial: Testimonial) : boolean {
    let result = 
      Validator.Validate(testimonial.business) &&
		Validator.Validate(testimonial.name) &&
		Validator.Validate(testimonial.position) &&
		Validator.Validate(testimonial.industry) &&
		Validator.Validate(testimonial.context) &&
		Validator.Validate(testimonial.descriptor);

    if(result === false)
      console.log('Testimonial is unvalid : ', testimonial);

    return result;
  }
}
