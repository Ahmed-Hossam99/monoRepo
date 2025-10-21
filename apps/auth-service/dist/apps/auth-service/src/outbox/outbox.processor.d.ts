import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { OutboxService } from './outbox.service';
export declare class OutboxProcessor {
    private readonly outboxService;
    private readonly configService;
    private readonly httpService;
    private readonly logger;
    private readonly machineServiceUrl;
    private isProcessing;
    constructor(outboxService: OutboxService, configService: ConfigService, httpService: HttpService);
    processOutboxEvents(): Promise<void>;
    private handleUserCreatedEvent;
}
