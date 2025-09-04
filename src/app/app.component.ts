import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { UserService } from './user.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
constructor(private userService: UserService){}

  title = 'LoginForm';
  stepindex2='basic';
   login=new FormGroup({
Email:new FormControl(' ',[Validators.required,Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]),
Password:new FormControl('',[Validators.required,Validators.pattern('^(?=.*[A-Za-z]).{6,}$')])
})

register=new FormGroup({
  Name:new FormControl('',[Validators.required,Validators.pattern('^[A-Za-z ]+$')]),
  Phone:new FormControl('',[Validators.required,Validators.pattern( '^[6-9][0-9]{9}$')]),
  Emailz:new FormControl('',[Validators.required,Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')]),
Gender:new FormControl('',[Validators.required]),
Dob:new FormControl('',[Validators.required]),

})

education=new FormGroup({
  Highestq:new FormControl('',[Validators.required,]),
  Collegename:new FormControl('',[Validators.required,Validators.pattern('^[A-Za-z ]+$')]),
  GraduationY:new FormControl('',[Validators.required]),
  Skills:new FormControl('',[Validators.required])
})
accountinfo=new FormGroup({
  Username:new FormControl('',[Validators.required,Validators.pattern('^[A-Za-z ]+$')]),
Passwordz:new FormControl('',[Validators.required,Validators.pattern('^(?=.*[A-Za-z]).{6,}$')]),
cPasswordz:new FormControl('',[Validators.required,Validators.pattern('^(?=.*[A-Za-z]).{6,}$')])

})



step:string='login';
stepindex:number=0;
indexer:boolean=true;



gotoregister(){
  this.step='register';
}

changer(){
  if(this.register.valid){
      this.stepindex=1;

  }else if(this.education.valid){
  this.stepindex=2;

  }else if(this.accountinfo.valid){
 this.stepindex=3;
  }else{
    return ;
  }

}

goToStep(step: number) {
  if (step === 1 && !this.register.valid) return;
  if (step === 2 && !this.education.valid) return;

  this.stepindex = step;
}




remover(){
    this.stepindex--;

}

changer2(){
    if(this.register.valid){
 this.stepindex2='education';
  this.changer();
    }else{
return;
    }



}
changer3(){

}
changer4(){

}
changer5(){

this.stepindex2='education';
this.remover();
}
changer6(){
this.stepindex2='accountinfo';
this.remover();
}
changer7(){
this.stepindex2='basic';
this.remover();
}

phase1(){
this.stepindex=0;
}
phase2(){
  this.stepindex=1;
}
phase3(){
  this.stepindex=2;

}
indexerr(){
  this.indexer=!this.indexer;
}
thanker(){
  if(this.login.invalid){
    return;
  }else{
  this.step='thanks';

  }
}


disabledDate = (current: Date): boolean => {
  if (!current) return false;
  const today = new Date('2010-1-1');
    const tom = new Date('2000-1-1');

  const currentDate = new Date(current.toDateString());
  const todayDate = new Date(today.toDateString());
    const tomDate = new Date(tom.toDateString());

  return currentDate > todayDate || currentDate < tomDate;
}
disabledDatez = (current: Date): boolean => {
  if (!current) return false;
  const today = new Date();


  const currentDate = new Date(current.toDateString());
  const todayDate = new Date(today.toDateString());


  return currentDate < todayDate ;
}

formstatus:boolean=false;
userData: any[] =[];


loggedin() {
  if (this.login.invalid) {

    Object.values(this.login.controls).forEach(control => {
      control.markAsTouched();
      control.updateValueAndValidity();
    });
    return;
  } else {
    console.log("Login Success");
    const Emailx=this.login.get('Email')?.value;
    const Passwordx=this.login.value.Password;


    this.userService.register(Emailx,Passwordx).subscribe(response => {
      console.log("User registered successfully:", response);
    }, error => {
      console.error("Error registering user:", error);
    });
 this.step = 'thanks';

 this.userService.usershow().subscribe(response => {
   console.log("User data fetched successfully:", response);
   this.userData = response.Users;
console.log(`array: ${this.userData}`)
 }, error => {
   console.error("Error fetching user data:", error);
 });

  }
}






loggedin2() {
  if (this.register.invalid) {

    Object.values(this.register.controls).forEach(control => {
      control.markAsTouched();
      control.updateValueAndValidity();
    });
    return;
  } else {

 this.stepindex2='education';
  this.changer();

  }
}
loggedin3() {
  if (this.education.invalid) {

    Object.values(this.education.controls).forEach(control => {
      control.markAsTouched();
      control.updateValueAndValidity();
    });
    return;
  } else {
      this.stepindex2='accountinfo';
  this.changer();
  }
}
loggedin4() {
  if (this.accountinfo.invalid) {

    Object.values(this.accountinfo.controls).forEach(control => {
      control.markAsTouched();
      control.updateValueAndValidity();
    });
    return;
  } else {
     this.step='login';
  this.changer();
  }
}







}
