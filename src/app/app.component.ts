import { Component, CUSTOM_ELEMENTS_SCHEMA, inject, AfterViewInit } from '@angular/core';
import { IonicModule, MenuController } from '@ionic/angular';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [IonicModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppComponent implements AfterViewInit {
  private menu = inject(MenuController);

  constructor() {}

  ngAfterViewInit() {
    this.menu.enable(true, 'main-menu');
  }
}