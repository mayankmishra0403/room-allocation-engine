export type Room = {
    id: string;
    type: string;
    status: "AVAILABLE" | "MAINTENANCE";
};
export type Booking = {
    roomId: string;
    from: string;
    to: string;
};
export type BookingRequest = {
    roomType: string;
    from: string;
    to: string;
};
export type AllocationResult = {
    success: true;
    roomId: string;
} | {
    success: false;
    reason: string;
};
//# sourceMappingURL=types.d.ts.map