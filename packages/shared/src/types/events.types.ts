import { LeaveType, LeaveStatus } from './leave.types'
import { UserRole } from './user.types'

export interface UserCreatedEvent {
  eventType: 'UserCreated'
  correlationId: string
  payload: {
    userId: string
    name: string
    email: string
    role: UserRole
    managerId?: string
    createdAt: string
  }
}

export interface LeaveAppliedEvent {
  eventType: 'LeaveApplied'
  correlationId: string
  payload: {
    requestId: string
    employeeId: string
    managerId: string
    leaveType: LeaveType
    startDate: string
    endDate: string
    numberOfDays: number
    reason: string
    createdAt: string
  }
}

export interface LeaveApprovedEvent {
  eventType: 'LeaveApproved'
  correlationId: string
  payload: {
    requestId: string
    employeeId: string
    managerId: string
    approvedAt: string
    status: LeaveStatus
  }
}

export interface LeaveRejectedEvent {
  eventType: 'LeaveRejected'
  correlationId: string
  payload: {
    requestId: string
    employeeId: string
    managerId: string
    rejectionReason: string
    rejectedAt: string
    status: LeaveStatus
  }
}
