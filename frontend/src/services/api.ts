// src/services/api.ts

const API_URL = 'http://localhost:5000';

const handleResponse = async (response: Response) => {
    if (!response.ok) {
        throw new Error(`API call failed: ${response.statusText}`);
    }
    return response.json();
};

export const getRooms = () => fetch(`${API_URL}/rooms`).then(handleResponse);
export const getReservations = () => fetch(`${API_URL}/reservations`).then(handleResponse);
export const getBills = () => fetch(`${API_URL}/bills`).then(handleResponse);
export const getReviews = () => fetch(`${API_URL}/reviews`).then(handleResponse);
export const getServices = () => fetch(`${API_URL}/services`).then(handleResponse);
export const getHousekeepingTasks = () => fetch(`${API_URL}/housekeeping-tasks`).then(handleResponse);
export const getFoodOrders = () => fetch(`${API_URL}/food-orders`).then(handleResponse);
export const getMaintenanceRequests = () => fetch(`${API_URL}/maintenance-requests`).then(handleResponse);
export const getCustomerBookings = () => fetch(`${API_URL}/customer-bookings`).then(handleResponse);

export const getCustomer = (username: string, password: string) =>
    fetch(`${API_URL}/customer/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    }).then(handleResponse);

export const updateHousekeepingStatus = (taskId: string, status: string) =>
    fetch(`${API_URL}/housekeeping-status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ taskId, status })
    }).then(handleResponse);

export const updateFoodOrderStatus = (orderId: string, status: string) =>
    fetch(`${API_URL}/food-order-status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, status })
    }).then(handleResponse);

export const updateMaintenanceRequestStatus = (requestId: string, status: string) =>
    fetch(`${API_URL}/maintenance-status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ requestId, status })
    }).then(handleResponse);

export const cancelBooking = (bookingId: string) =>
    fetch(`${API_URL}/cancel-booking`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookingId })
    }).then(handleResponse);
