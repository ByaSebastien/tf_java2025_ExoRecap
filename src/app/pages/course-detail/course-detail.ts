import {Component, inject} from '@angular/core';
import {Course} from '../../models/course';
import {CourseService} from '../../services/course.service';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';

@Component({
  selector: 'app-course-detail',
  imports: [
    RouterLink
  ],
  templateUrl: './course-detail.html',
  styleUrl: './course-detail.scss'
})
export class CourseDetail {

  private readonly _courseService: CourseService = inject(CourseService);
  private readonly _ar: ActivatedRoute = inject(ActivatedRoute);
  private readonly _router: Router = inject(Router);

  course?: Course;
  id!: number;

  constructor() {

    console.log("in Constructor");
    this._ar.params.subscribe((params: any) => {
      console.log("in subscribing", params);
      this.id = +params.id;
      this.course = this._courseService.getById(this.id);
    });
  }

  previous() {
    this._router.navigate(['/' + (this.id - 1)]);
  }

  next() {
    this._router.navigate(['/', this.id + 1]);
  }
}
