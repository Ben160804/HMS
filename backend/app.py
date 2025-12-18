from flask import Flask, jsonify, request
from flask_cors import CORS
from models import db, Room, Reservation, Bill, Review, Service, HousekeepingTask, FoodOrder, MaintenanceRequest, Customer, CustomerBooking
import os

app = Flask(__name__)
# Use absolute path for DB to avoid confusion
basedir = os.path.abspath(os.path.dirname(__file__))
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(basedir, 'app.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

CORS(app)
db.init_app(app)

@app.route('/rooms', methods=['GET'])
def get_rooms():
    rooms = Room.query.all()
    return jsonify([room.to_dict() for room in rooms])

@app.route('/reservations', methods=['GET'])
def get_reservations():
    reservations = Reservation.query.all()
    return jsonify([res.to_dict() for res in reservations])

@app.route('/bills', methods=['GET'])
def get_bills():
    bills = Bill.query.all()
    return jsonify([bill.to_dict() for bill in bills])

@app.route('/reviews', methods=['GET'])
def get_reviews():
    reviews = Review.query.all()
    return jsonify([r.to_dict() for r in reviews])

@app.route('/services', methods=['GET'])
def get_services():
    services = Service.query.all()
    return jsonify([s.to_dict() for s in services])

@app.route('/housekeeping-tasks', methods=['GET'])
def get_housekeeping_tasks():
    tasks = HousekeepingTask.query.all()
    return jsonify([t.to_dict() for t in tasks])

@app.route('/food-orders', methods=['GET'])
def get_food_orders():
    orders = FoodOrder.query.all()
    return jsonify([o.to_dict() for o in orders])

@app.route('/maintenance-requests', methods=['GET'])
def get_maintenance_requests():
    reqs = MaintenanceRequest.query.all()
    return jsonify([r.to_dict() for r in reqs])

@app.route('/customer-bookings', methods=['GET'])
def get_customer_bookings():
    # In a real app, this would filter by the logged-in user
    bookings = CustomerBooking.query.all()
    return jsonify([b.to_dict() for b in bookings])

@app.route('/customer/login', methods=['POST'])
def login():
    data = request.json
    username = data.get('username')
    password = data.get('password')
    customer = Customer.query.filter_by(username=username, password=password).first()
    if customer:
        return jsonify(customer.to_dict())
    return jsonify(None), 401

# Update endpoints
@app.route('/housekeeping-status', methods=['POST'])
def update_housekeeping_status():
    data = request.json
    task = HousekeepingTask.query.get(data.get('taskId'))
    if task:
        task.status = data.get('status')
        db.session.commit()
        return jsonify(task.to_dict())
    return jsonify({'error': 'Task not found'}), 404

@app.route('/food-order-status', methods=['POST'])
def update_food_order_status():
    data = request.json
    order = FoodOrder.query.get(data.get('orderId'))
    if order:
        order.status = data.get('status')
        db.session.commit()
        return jsonify(order.to_dict())
    return jsonify({'error': 'Order not found'}), 404

@app.route('/maintenance-status', methods=['POST'])
def update_maintenance_status():
    data = request.json
    req = MaintenanceRequest.query.get(data.get('requestId'))
    if req:
        req.status = data.get('status')
        db.session.commit()
        return jsonify(req.to_dict())
    return jsonify({'error': 'Request not found'}), 404

@app.route('/cancel-booking', methods=['POST'])
def cancel_booking():
    data = request.json
    booking = CustomerBooking.query.get(data.get('bookingId'))
    if booking:
        booking.status = 'cancelled'
        db.session.commit()
        return jsonify(booking.to_dict())
    return jsonify({'error': 'Booking not found'}), 404

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True)
