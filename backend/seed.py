from app import app, db
from models import Room, Reservation, Bill, Review, Service, HousekeepingTask, FoodOrder, MaintenanceRequest, Customer, CustomerBooking
import json
from datetime import datetime, timedelta

def seed_data():
    with app.app_context():
        db.create_all()
        
        # Clear existing data
        meta = db.metadata
        for table in reversed(meta.sorted_tables):
            db.session.execute(table.delete())

        print("Cleared existing data.")

        # --- SEED DATA ---

        # 1. Rooms (Expanded)
        rooms = [
            Room(id='101', name='Deluxe King Suite', type='Suite', price=5000, maxGuests=2, amenities=json.dumps(['Free Wifi', 'Coffee Machine', 'Ocean View', 'Mini Bar', 'Smart TV']), image='https://images.unsplash.com/photo-1560200353-ce0a4a27d157?w=500&h=400&fit=crop'),
            Room(id='102', name='Executive Double Room', type='Double', price=3500, maxGuests=2, amenities=json.dumps(['Free Wifi', 'Room Service', 'City View', 'Work Desk']), image='https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=500&h=400&fit=crop'),
            Room(id='103', name='Standard Single Room', type='Single', price=2000, maxGuests=1, amenities=json.dumps(['Free Wifi', 'Basic Toiletries']), image='https://images.unsplash.com/photo-1618773928121-c6993d943b35?w=500&h=400&fit=crop'),
            Room(id='201', name='Ocean View Family Suite', type='Suite', price=6500, maxGuests=4, amenities=json.dumps(['Free Wifi', 'Ocean View', 'Kitchenette', 'Two Bathrooms']), image='https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500&h=400&fit=crop'),
            Room(id='202', name='Cozy Twin Room', type='Double', price=3000, maxGuests=2, amenities=json.dumps(['Free Wifi', 'Garden View']), image='https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=500&h=400&fit=crop'),
            Room(id='301', name='Presidential Penthouse', type='Suite', price=15000, maxGuests=6, amenities=json.dumps(['Free Wifi', 'Panoramic View', 'Private Pool', 'Butler Service', 'Jacuzzi']), image='https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=500&h=400&fit=crop'),
        ]
        db.session.add_all(rooms)

        # 2. Customers
        customers = [
            Customer(id='cust1', username='user', password='password', name='John Doe'),
            Customer(id='cust2', username='jane', password='password', name='Jane Smith'),
            Customer(id='cust3', username='mike', password='password', name='Mike Johnson'),
            Customer(id='cust4', username='sarah', password='password', name='Sarah Williams'),
        ]
        db.session.add_all(customers)

        # 3. Reservations (Mix of past, current, future)
        today = datetime.now()
        reservations = [
            # Current / Active
            Reservation(id='res1', guestName='John Doe', roomId='101', checkIn=(today - timedelta(days=2)).strftime('%Y-%m-%d'), checkOut=(today + timedelta(days=3)).strftime('%Y-%m-%d'), guests=2, status='checked-in'),
            Reservation(id='res2', guestName='Peter Jones', roomId='103', checkIn=(today - timedelta(days=1)).strftime('%Y-%m-%d'), checkOut=(today + timedelta(days=1)).strftime('%Y-%m-%d'), guests=1, status='checked-in'),
            
            # Future
            Reservation(id='res3', guestName='Jane Smith', roomId='102', checkIn=(today + timedelta(days=5)).strftime('%Y-%m-%d'), checkOut=(today + timedelta(days=7)).strftime('%Y-%m-%d'), guests=2, status='confirmed'),
            Reservation(id='res4', guestName='Mike Johnson', roomId='201', checkIn=(today + timedelta(days=10)).strftime('%Y-%m-%d'), checkOut=(today + timedelta(days=15)).strftime('%Y-%m-%d'), guests=4, status='confirmed'),
            Reservation(id='res5', guestName='Sarah Williams', roomId='301', checkIn=(today + timedelta(days=20)).strftime('%Y-%m-%d'), checkOut=(today + timedelta(days=25)).strftime('%Y-%m-%d'), guests=2, status='pending'),
            
            # Past
            Reservation(id='res6', guestName='Alice Brown', roomId='102', checkIn=(today - timedelta(days=20)).strftime('%Y-%m-%d'), checkOut=(today - timedelta(days=18)).strftime('%Y-%m-%d'), guests=2, status='checked-out'),
        ]
        db.session.add_all(reservations)

        # 4. Bills
        bills = [
            Bill(id='bill1', guestName='John Doe', roomNumber='101', total=25000, subtotal=22500, tax=2500, createdAt=(today - timedelta(days=1)).strftime('%Y-%m-%d'), dueDate=(today + timedelta(days=3)).strftime('%Y-%m-%d'), status='unpaid', items=json.dumps([{'id': 'item1', 'description': 'Room Charge (5 nights)', 'quantity': 5, 'unitPrice': 5000, 'total': 25000}])),
            Bill(id='bill2', guestName='Alice Brown', roomNumber='102', total=7000, subtotal=6300, tax=700, createdAt=(today - timedelta(days=18)).strftime('%Y-%m-%d'), dueDate=(today - timedelta(days=18)).strftime('%Y-%m-%d'), status='paid', items=json.dumps([{'id': 'item1', 'description': 'Room Charge (2 nights)', 'quantity': 2, 'unitPrice': 3500, 'total': 7000}])),
             Bill(id='bill3', guestName='Peter Jones', roomNumber='103', total=4500, subtotal=4000, tax=500, createdAt=(today).strftime('%Y-%m-%d'), dueDate=(today + timedelta(days=1)).strftime('%Y-%m-%d'), status='unpaid', items=json.dumps([{'id': 'item1', 'description': 'Room Charge (2 nights)', 'quantity': 2, 'unitPrice': 2000, 'total': 4000}, {'id': 'item2', 'description': 'Room Service', 'quantity': 1, 'unitPrice': 500, 'total': 500}])),
        ]
        db.session.add_all(bills)

        # 5. Reviews
        reviews = [
            Review(id='rev1', guestName='Alice Brown', rating=5, comment='Amazing hotel, great service!', date=(today - timedelta(days=15)).strftime('%Y-%m-%d'), verified=True),
            Review(id='rev2', guestName='Bob Wilson', rating=4, comment='Good value for money, but breakfast could be better.', date=(today - timedelta(days=45)).strftime('%Y-%m-%d'), verified=True),
            Review(id='rev3', guestName='Charlie ', rating=2, comment='Noisy neighbors.', date=(today - timedelta(days=60)).strftime('%Y-%m-%d'), verified=False),
             Review(id='rev4', guestName='Diana Prince', rating=5, comment='The Presidential Suite is absolutely stunning!', date=(today - timedelta(days=5)).strftime('%Y-%m-%d'), verified=True),
        ]
        db.session.add_all(reviews)

        # 6. Services
        services = [
            Service(id='serv1', name='Room Service Breakfast', category='Dining', description='Continental breakfast with coffee, juice, and pastries.', price=500),
            Service(id='serv2', name='All-Day Dining', category='Dining', description='Full menu available 24/7.', price=0),
            Service(id='serv3', name='Laundry Service', category='Housekeeping', description='Wash, dry, and fold service per kg.', price=200),
            Service(id='serv4', name='Dry Cleaning', category='Housekeeping', description='Professional dry cleaning for suits and dresses.', price=400),
            Service(id='serv5', name='Airport Transfer', category='Transportation', description='Private luxury car for airport pickup/drop.', price=1500),
            Service(id='serv6', name='City Tour', category='Transportation', description='Guided tour of the city highlights (4 hours).', price=2000),
            Service(id='serv7', name='Swedish Massage', category='Wellness', description='Relaxing full body massage (60 mins).', price=2500),
            Service(id='serv8', name='Deep Tissue Massage', category='Wellness', description='Therapeutic massage for muscle relief (60 mins).', price=3000),
        ]
        db.session.add_all(services)

        # 7. Housekeeping Tasks
        tasks = [
            HousekeepingTask(id='hk1', roomId='101', status='clean', assignedTo='Maria'),
            HousekeepingTask(id='hk2', roomId='102', status='dirty', assignedTo='John'),
            HousekeepingTask(id='hk3', roomId='103', status='in-progress', assignedTo='Maria'),
            HousekeepingTask(id='hk4', roomId='201', status='clean', assignedTo='Elena'),
            HousekeepingTask(id='hk5', roomId='301', status='dirty', assignedTo='John'),
        ]
        db.session.add_all(tasks)

        # 8. Food Orders
        orders = [
            FoodOrder(id='fo1', roomId='101', items=json.dumps(['Club Sandwich', 'Fries']), status='delivered', createdAt=(today - timedelta(hours=2)).isoformat()),
            FoodOrder(id='fo2', roomId='103', items=json.dumps(['Pizza', 'Coke']), status='preparing', createdAt=(today - timedelta(minutes=30)).isoformat()),
             FoodOrder(id='fo3', roomId='202', items=json.dumps(['Caesar Salad', 'Sparkling Water']), status='pending', createdAt=today.isoformat()),
        ]
        db.session.add_all(orders)

        # 9. Maintenance Requests
        reqs = [
            MaintenanceRequest(id='mr1', roomId='102', description='Leaky faucet in the bathroom', status='in-progress', reportedAt=(today - timedelta(days=1)).isoformat()),
            MaintenanceRequest(id='mr2', roomId='101', description='AC not cooling properly', status='resolved', reportedAt=(today - timedelta(days=3)).isoformat()),
            MaintenanceRequest(id='mr3', roomId='103', description='TV remote not working', status='pending', reportedAt=(today - timedelta(hours=4)).isoformat()),
            MaintenanceRequest(id='mr4', roomId='301', description='Balcony door stuck', status='pending', reportedAt=(today - timedelta(hours=1)).isoformat()),
        ]
        db.session.add_all(reqs)

        # 10. Customer Bookings (For logged in user)
        # Assuming 'cust1' (John Doe) is the logged in user
        bookings = [
            CustomerBooking(id='book1', roomId='101', checkIn=(today - timedelta(days=2)).strftime('%Y-%m-%d'), checkOut=(today + timedelta(days=3)).strftime('%Y-%m-%d'), status='confirmed', total=25000),
            CustomerBooking(id='book2', roomId='102', checkIn=(today + timedelta(days=30)).strftime('%Y-%m-%d'), checkOut=(today + timedelta(days=35)).strftime('%Y-%m-%d'), status='pending', total=17500),
        ]
        db.session.add_all(bookings)

        db.session.commit()
        print("Database seeded with rich mock data!")

if __name__ == '__main__':
    seed_data()
