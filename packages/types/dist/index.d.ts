export interface CurrentUser {
    id: string;
    email: string;
    name?: string | null;
    role: Role;
    tenantId?: string | null;
}
export type User = CurrentUser;
export declare enum Role {
    SUPERADMIN = "SUPERADMIN",
    ADMIN = "ADMIN",
    USER = "USER",
    AGENT = "AGENT"
}
export declare class LoginDto {
    email: string;
    password?: string;
}
export declare class RegisterDto {
    email: string;
    password?: string;
    name?: string;
    companyName?: string;
}
export interface AuthResponse {
    accessToken: string;
    user: CurrentUser;
}
export interface Pipeline {
    id: string;
    name: string;
    stages?: Stage[];
    createdAt: Date;
    updatedAt: Date;
}
export interface Stage {
    id: string;
    name: string;
    order: number;
    deals?: Deal[];
    pipelineId: string;
}
export interface Deal {
    id: string;
    title: string;
    value: number;
    priority: string;
    stageId: string;
    assignedTo?: string | null;
    createdAt: Date;
    updatedAt: Date;
}
export declare class CreatePipelineDto {
    name: string;
}
export declare class CreateStageDto {
    name: string;
    order?: number;
    pipelineId: string;
}
export declare class CreateDealDto {
    title: string;
    value?: number;
    priority?: string;
    stageId: string;
}
export declare class UpdateDealStatusDto {
    stageId: string;
}
export interface Contact {
    id: string;
    name: string;
    email?: string | null;
    phone?: string | null;
    tags: string[];
    createdAt: Date;
    updatedAt: Date;
}
export declare class CreateContactDto {
    name: string;
    email?: string;
    phone?: string;
    tags?: string[];
}
export declare class UpdateContactDto {
    name?: string;
    email?: string;
    phone?: string;
    tags?: string[];
}
export interface Message {
    id: string;
    content: string;
    direction: 'INBOUND' | 'OUTBOUND';
    status: 'SENT' | 'DELIVERED' | 'READ' | 'FAILED';
    channel: string;
    contactId: string;
    userId?: string | null;
    createdAt: Date;
    updatedAt: Date;
}
export declare class SendMessageDto {
    contactId: string;
    content: string;
    channel?: string;
}
export declare class CreateMessageDto extends SendMessageDto {
}
