import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from '../Component/Navbar/navbar';
import { Services } from '../Component/Services/services';
import { Main } from '../Component/Main/main';
import { Content } from '../Component/content/content';
import { Footer } from '../Component/footer/footer';

@Component({
  selector: 'app-root',
  imports: [Navbar,Main,Services,Content,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Day_4');
}
