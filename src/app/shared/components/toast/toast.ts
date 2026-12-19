import { Component, inject } from '@angular/core';
import { MessageService } from '../../../services/message-service';

@Component({
  imports: [],
  selector: 'toast',
  styleUrl: './toast.css',
  templateUrl: './toast.html',
})
export class Toast {
  messageService = inject(MessageService)
}
