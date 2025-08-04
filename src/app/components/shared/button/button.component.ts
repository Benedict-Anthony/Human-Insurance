import { NgClass } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: '[button]',
  imports: [NgClass],
  templateUrl: './button.component.html',
})
export class ButtonComponent {
  @Input({ required: true }) title!: string;
  @Input() variant: 'dark' | 'light' = 'dark';
}
