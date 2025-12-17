// src/services/api.ts
import {
    mockRooms,
    mockReservations,
    mockBills,
    mockReviews,
    mockServices,
    mockHousekeepingTasks,
    mockFoodOrders,
    mockMaintenanceRequests,
    mockCustomerBookings,
    mockCustomers,
} from './mockData';

const simulateApiCall = (data: any, delay = 500) => {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve(data);
        }, delay);
    });
};

export const getRooms = () => simulateApiCall(mockRooms);
export const getReservations = () => simulateApiCall(mockReservations);
export const getBills = () => simulateApiCall(mockBills);
export const getReviews = () => simulateApiCall(mockReviews);
export const getServices = () => simulateApiCall(mockServices);
export const getHousekeepingTasks = () => simulateApiCall(mockHousekeepingTasks);
export const getFoodOrders = () => simulateApiCall(mockFoodOrders);
export const getMaintenanceRequests = () => simulateApiCall(mockMaintenanceRequests);
export const getCustomerBookings = () => simulateApiCall(mockCustomerBookings);
export const getCustomer = (username: string, password: string) => {
    const customer = mockCustomers.find(c => c.username === username && c.password === password);
    return simulateApiCall(customer);
};

export const updateHousekeepingStatus = (taskId: string, status: string) => {
    const task = mockHousekeepingTasks.find(t => t.id === taskId);
    if (task) {
        task.status = status;
    }
    return simulateApiCall(task);
};

export const updateFoodOrderStatus = (orderId: string, status: string) => {
    const order = mockFoodOrders.find(o => o.id === orderId);
    if (order) {
        order.status = status;
    }
    return simulateApiCall(order);
};

export const updateMaintenanceRequestStatus = (requestId: string, status: string) => {
    const request = mockMaintenanceRequests.find(r => r.id === requestId);
    if (request) {
        request.status = status;
    }
    return simulateApiCall(request);
};

export const cancelBooking = (bookingId: string) => {
    const booking = mockCustomerBookings.find(b => b.id === bookingId);
    if (booking) {
        booking.status = 'cancelled';
    }
    return simulateApiCall(booking);
};
