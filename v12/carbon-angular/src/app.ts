import { Component } from '@angular/core';
import { ButtonComponent } from '@carbon/angular/button';
import {
  SelectComponent,
  SelectItemComponent,
  SelectItemGroupComponent,
} from '@carbon/angular/select';

@Component({
  selector: 'app-root',
  imports: [
    ButtonComponent,
    SelectComponent,
    SelectItemComponent,
    SelectItemGroupComponent,
  ],
  template: `
    <main style="padding: 2rem">
      <div style="margin-bottom: 2rem; max-width: 320px;">
        <cds-ng-select
          id="example-switcher"
          labelText="Switch Example"
          value="http://localhost:5183"
          (selectSelected)="onSwitchUrl($event)"
        >
          <cds-ng-select-item-group label="Carbon v11">
            <cds-ng-select-item value="http://localhost:5171" label="v11 React (port 5171)"></cds-ng-select-item>
            <cds-ng-select-item value="http://localhost:5172" label="v11 Web Components (port 5172)"></cds-ng-select-item>
            <cds-ng-select-item value="http://localhost:5173" label="v11 Plain HTML (port 5173)"></cds-ng-select-item>
          </cds-ng-select-item-group>
          <cds-ng-select-item-group label="Carbon v12">
            <cds-ng-select-item value="http://localhost:5181" label="v12 React (port 5181)"></cds-ng-select-item>
            <cds-ng-select-item value="http://localhost:5182" label="v12 Web Components (port 5182)"></cds-ng-select-item>
            <cds-ng-select-item value="http://localhost:5183" label="v12 Angular (port 5183)"></cds-ng-select-item>
          </cds-ng-select-item-group>
        </cds-ng-select>
      </div>

      <cds-ng-button (click)="onClick()">Button</cds-ng-button>
    </main>
  `,
})
export class App {
  onClick() {
    alert('Carbon Angular v12 works');
  }

  onSwitchUrl(event: any) {
    const value = event?.detail?.value || event?.target?.value || event;
    if (value && typeof value === 'string') {
      window.location.href = value;
    }
  }
}
