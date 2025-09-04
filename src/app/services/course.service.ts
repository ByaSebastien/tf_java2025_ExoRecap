import { Injectable } from '@angular/core';
import {Course} from '../models/course';

@Injectable({
  providedIn: 'root'
})
export class CourseService {

  private readonly _courses: Course[] = [
    {
      id: 1,
      name: "Java",
      description: "Le java c'est pas mal",
      teacher: "Flavian",
    },
    {
      id: 2,
      name: "Javascript",
      description: "Javascript c'est yolo",
      teacher: "Aude",
    },
    {
      id: 3,
      name: "Angular",
      description: "Angular c'est génial",
      teacher: "Sébastien",
    },
  ];

  getAll(): Course[] {
    // let copy = [...this._courses];
    // deep copy
    return [...this._courses.map(c => {
      return {...c}
    })];
  }

  getById(id: number): Course | undefined  {
    let course = this._courses.find(c => c.id === id);

    // obligatoire de verifier si on a un course etant donné qu'on veut renvoyer une copie
    if(!course) {
      return undefined;
    }
    return {...course};
  }
}
