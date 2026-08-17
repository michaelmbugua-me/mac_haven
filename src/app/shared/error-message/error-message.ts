import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-error-message',
  standalone: true,
  template: `
    <div class="flex flex-col items-center justify-center py-16 text-center">
      <svg class="w-10 h-10 text-red-400 mb-3" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
        <path d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <p class="text-sm text-red-500 mb-4">{{ message || 'Something went wrong. Please try again later.' }}</p>
      @if (showRetry) {
        <button (click)="retry.emit()"
          class="inline-flex items-center gap-2 text-xs font-semibold text-lu-green-mid hover:text-lu-green-dark transition-colors">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          Try again
        </button>
      }
    </div>
  `,
})
export class ErrorMessageComponent {
  @Input() message = '';
  @Input() showRetry = false;
  @Output() retry = new EventEmitter<void>();
}
