import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FreelancerService, Freelancer } from 'src/app/services/freelancer.service'; // Assuming FreelancerService handles registration

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

  registerForm: FormGroup;
  formSubmitAttempt: boolean;

  constructor(
    private formBuilder: FormBuilder,
    private freelancerService: FreelancerService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.registerForm = this.formBuilder.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]], // Basic 10-digit validation
      workStatus: ['jobSeeker', Validators.required] // Default to jobSeeker
    });
  }

  // Helper function to check if a form field is invalid
  isFieldInvalid(field: string) {
    return (
      (!this.registerForm.get(field)?.valid && this.registerForm.get(field)?.touched) ||
      (this.registerForm.get(field)?.untouched && this.formSubmitAttempt)
    );
  }

  onSubmit(): void {
    this.formSubmitAttempt = true;

    if (this.registerForm.valid) {
      console.log('Registration form submitted:', this.registerForm.value);

      // Map form data to Freelancer object (assuming Job Seeker/Freelancer map to Freelancer entity)
      const newFreelancer: Freelancer = {
        userName: this.registerForm.value.email,
        firstName: this.registerForm.value.fullName.split(' ')[0] || '',
        lastName: this.registerForm.value.fullName.split(' ').slice(1).join(' ') || '',
        password: this.registerForm.value.password
      };

      this.freelancerService.addFreelancer(newFreelancer).subscribe(
        response => {
          console.log('Registration successful', response);
          alert('Registration successful!');
          this.router.navigate(['/login']); // Redirect to login after successful registration
        },
        error => {
          console.error('Registration failed', error);
          alert('Registration failed. Please try again.'); // Handle errors
        }
      );
    } else {
      console.log('Registration form is invalid');
      // Optionally, highlight invalid fields or show a general error message
    }
  }

}
