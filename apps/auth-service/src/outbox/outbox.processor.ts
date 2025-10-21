import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Interval } from '@nestjs/schedule';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { OutboxService } from './outbox.service';

@Injectable()
export class OutboxProcessor {
  private readonly logger = new Logger(OutboxProcessor.name);
  private readonly machineServiceUrl: string;
  private isProcessing = false;

  constructor(
    private readonly outboxService: OutboxService,
    private readonly configService: ConfigService,
    private readonly httpService: HttpService,
  ) {
    this.machineServiceUrl = this.configService.get<string>('MACHINE_SERVICE_URL');
  }

  @Interval(5000) // Process every 5 seconds
  async processOutboxEvents() {
    if (this.isProcessing) {
      return;
    }

    this.isProcessing = true;

    try {
      const pendingEvents = await this.outboxService.getPendingEvents();

      if (pendingEvents.length === 0) {
        return;
      }

      this.logger.log(`Processing ${pendingEvents.length} outbox events`);

      for (const event of pendingEvents) {
        try {
          await this.outboxService.markEventAsProcessing(event._id.toString());

          // Process the event based on its type
          switch (event.eventType) {
            case 'UserCreated':
              await this.handleUserCreatedEvent(event);
              break;
            // Add more event types as needed
            default:
              this.logger.warn(`Unknown event type: ${event.eventType}`);
          }

          await this.outboxService.markEventAsCompleted(event._id.toString());
          this.logger.log(`Successfully processed event: ${event._id}`);
        } catch (error) {
          this.logger.error(`Failed to process event ${event._id}: ${error.message}`);
          await this.outboxService.markEventAsFailed(event._id.toString(), error.message);
        }
      }
    } catch (error) {
      this.logger.error(`Error in outbox processor: ${error.message}`);
    } finally {
      this.isProcessing = false;
    }
  }

  private async handleUserCreatedEvent(event: any): Promise<void> {
    try {
      // In a real implementation, you would send this event to the Machine Service
      // For now, we'll just log it
      this.logger.log(`User created: ${JSON.stringify(event.payload)}`);
      
      // Example of how to send the event to another service
      // await firstValueFrom(
      //   this.httpService.post(`${this.machineServiceUrl}/internal/users`, event.payload)
      // );
    } catch (error) {
      this.logger.error(`Failed to handle UserCreated event: ${error.message}`);
      throw error;
    }
  }
}
