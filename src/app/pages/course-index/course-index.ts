import {Component, inject} from '@angular/core';
import {Course} from '../../models/course';
import {CourseService} from '../../services/course.service';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-course-index',
  imports: [
    RouterLink
  ],
  templateUrl: './course-index.html',
  styleUrl: './course-index.scss'
})
export class CourseIndex {

  private readonly _courseService: CourseService = inject(CourseService);

  courses: Course[];

  constructor() {
    this.courses = this._courseService.getAll();
  }
}
