 import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { StudentsListComponent } from './students-list/students-list.component';
import { StudentDetailsComponent } from './student-details/student-details.component';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { StudentDetailsFormComponent } from './student-details-form/student-details-form.component';
import { StudentService } from './student.service';
import { StudentAbsenceDaysSumService } from './student-abcense-days-sum.service';
import { StudentGradesAverageService } from './student-grades-avarage.service';
 
@NgModule({
  declarations: [AppComponent, StudentsListComponent, StudentDetailsComponent, StudentDetailsFormComponent],
  imports: [BrowserModule, FormsModule, ReactiveFormsModule],
  providers: [StudentService, StudentAbsenceDaysSumService, StudentGradesAverageService],
  bootstrap: [AppComponent]
})
export class AppModule {}