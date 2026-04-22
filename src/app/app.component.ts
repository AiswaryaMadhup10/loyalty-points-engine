import { Component } from '@angular/core';
import { PointsCalculatorComponent } from './components/points-calculator/points-calculator.component';

@Component({
  selector: 'app-root',
  imports: [PointsCalculatorComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
}
