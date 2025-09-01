import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Freelancer, FreelancerService } from 'src/app/services/freelancer.service';
import { Recruiter, RecruiterService } from 'src/app/services/recruiter.service';
import { AdminService } from 'src/app/services/admin.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  signUpForm: FormGroup;
  signUpFormSubmitAttempt: boolean;
  loginFormSubmitAttempt: boolean;
  selectedRole: string = '';
  
  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private adminService: AdminService,
    private recruiterService: RecruiterService,
    private freelancerService: FreelancerService,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      loginId: ['', Validators.required],
      password: ['', Validators.required],
      role: ['', Validators.required]
    });
    this.signUpForm = this.formBuilder.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      userName: ['', Validators.required],
      password: ['', Validators.required],
      role: ['', Validators.required]
    });
  }

  onRoleChange(event: any): void {
    this.selectedRole = event.target.value;
  }

  isLoginFieldInvalid(field: string): boolean {
    return (
      (!this.loginForm.get(field)?.valid && this.loginForm.get(field)?.touched) ||
      (this.loginForm.get(field)?.untouched && this.loginFormSubmitAttempt)
    );
  }

  onsubmit(): void {
    this.loginFormSubmitAttempt = true;

    if (this.loginForm.valid) {
      const role = this.loginForm.get('role')?.value;
      const loginId = this.loginForm.get('loginId')?.value;
      const password = this.loginForm.get('password')?.value;

      console.log('Attempting login with:', { role, loginId });

      // Admin Role
      if (role === '1') {
        this.adminService.findByName(loginId).subscribe(
          data => {
            console.log('Admin login response:', data);
            if (data && data.password === password) {
              this.toastr.success('Welcome back, Admin!', 'Login Successful');
              this.router.navigate(['/admin-dashboard']);
              localStorage.setItem('loggedIn', "true");
            } else {
              this.toastr.error('Invalid username or password', 'Login Failed');
            }
          },
          error => {
            console.error('Admin login error:', error);
            if (error.status === 400) {
              this.toastr.error(error.error, 'Error');
            } else {
              this.toastr.error('Error connecting to server. Please try again.', 'Server Error');
            }
          }
        );
      }
      // Recruiter Role
      else if (role === '2') {
        this.recruiterService.getByName(loginId).subscribe(
          data => {
            console.log('Recruiter login response:', data);
            if (data && data.password === password) {
              this.toastr.success('Welcome back, Recruiter!', 'Login Successful');
              localStorage.setItem('recruiterUName', loginId);
              localStorage.setItem('recruiterId', data.id);
              this.router.navigate(['/recruiter-dashboard']);
              localStorage.setItem('loggedIn', "true");
            } else {
              this.toastr.error('Invalid username or password', 'Login Failed');
            }
          },
          error => {
            console.error('Recruiter login error:', error);
            if (error.status === 400) {
              this.toastr.error(error.error, 'Error');
            } else {
              this.toastr.error('Error connecting to server. Please try again.', 'Server Error');
            }
          }
        );
      }
      // Freelancer Role
      else if (role === '3') {
        this.freelancerService.getByUserName(loginId).subscribe(
          data => {
            console.log('Freelancer login response:', data);
            if (data && data.password === password) {
              this.toastr.success('Welcome back, Freelancer!', 'Login Successful');
              localStorage.setItem('freelancerUName', loginId);
              localStorage.setItem('freelancerId', data.id);
              this.freelancerService.setFreelancerId(data.id);
              this.router.navigate(['/freelancer-dashboard']);
              localStorage.setItem('loggedIn', "true");
            } else {
              this.toastr.error('Invalid username or password', 'Login Failed');
            }
          },
          error => {
            console.error('Freelancer login error:', error);
            if (error.status === 400) {
              this.toastr.error(error.error, 'Error');
            } else {
              this.toastr.error('Error connecting to server. Please try again.', 'Server Error');
            }
          }
        );
      }
    }
  }

  isSignUpFieldInvalid(field: string) {
    return (
      (!this.signUpForm.get(field).valid && this.signUpForm.get(field).touched) ||
      (this.signUpForm.get(field).untouched && this.signUpFormSubmitAttempt)
    );
  }

  createUser() {
    if (this.signUpForm.valid) {
      console.log("Trying to create a new user");
      const role = this.signUpForm.value.role;
      console.log(role);
      if(role==='1') {
        console.log("Creating new Admin.");
        this.adminService.addAdmin(this.signUpForm.value)
          .subscribe(
            data => {
              console.log(data);
              this.toastr.success('Admin account created successfully!', 'Success');
              this.router.navigate(['login']);
            },
            err => {
              this.toastr.error(err.error, 'Error');
            }
          );
      }
      else if(role === '2') {
        console.log("Creating new Recruiter");
        this.recruiterService.addRecruiter(this.signUpForm.value)
          .subscribe(
            data => {
              console.log(data);
              this.toastr.success('Recruiter account created successfully!', 'Success');
              this.router.navigate(['/login']);
            },
            err => {
              this.toastr.error(err.error, 'Error');
            }
          );
      }
      else if(role === '3') {
        console.log("Creating new Freelancer");
        this.freelancerService.addFreelancer(this.signUpForm.value)
          .subscribe(
            data => {
              console.log(data);
              this.toastr.success('Freelancer account created successfully!', 'Success');
              this.router.navigate(['/login']);
            },
            err => {
              this.toastr.error(err.error, 'Error');
            }
          );
      }
    }
    this.signUpFormSubmitAttempt = true;
  }

  redirect(role: string) {
    this.router.navigate([`${role}`]);
  }
}