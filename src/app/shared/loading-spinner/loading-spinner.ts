import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  template: `
    <div class="flex flex-col items-center justify-center py-16">
      <div class="w-10 h-10 border-4 border-gray-200 border-t-lu-green-mid rounded-full animate-spin"></div>
      @if (message) {
        <p class="mt-4 text-sm text-gray-500">{{ message }}</p>
      }
    </div>
  `,
})
export class LoadingSpinnerComponent {
  @Input() message = '';
}
