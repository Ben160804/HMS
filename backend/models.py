from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
import json

db = SQLAlchemy()

class Room(db.Model):
    id = db.Column(db.String, primary_key=True)
    name = db.Column(db.String(100))
    type = db.Column(db.String(50))
    price = db.Column(db.Float)
    maxGuests = db.Column(db.Integer)
    amenities = db.Column(db.Text)  # JSON string
    image = db.Column(db.String(500))

    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'type': self.type,
            'price': self.price,
            'maxGuests': self.maxGuests,
            'amenities': json.loads(self.amenities) if self.amenities else [],
            'image': self.image
        }

class Reservation(db.Model):
    id = db.Column(db.String, primary_key=True)
    guestName = db.Column(db.String(100))
    roomId = db.Column(db.String, db.ForeignKey('room.id'))
    checkIn = db.Column(db.String(20))
    checkOut = db.Column(db.String(20))
    guests = db.Column(db.Integer)
    status = db.Column(db.String(20))

    def to_dict(self):
        return {
            'id': self.id,
            'guestName': self.guestName,
            'roomId': self.roomId,
            'checkIn': self.checkIn,
            'checkOut': self.checkOut,
            'guests': self.guests,
            'status': self.status
        }

class Bill(db.Model):
    id = db.Column(db.String, primary_key=True)
    guestName = db.Column(db.String(100))
    roomNumber = db.Column(db.String(10))
    total = db.Column(db.Float)
    subtotal = db.Column(db.Float)
    tax = db.Column(db.Float)
    createdAt = db.Column(db.String(20))
    dueDate = db.Column(db.String(20))
    status = db.Column(db.String(20))
    items = db.Column(db.Text) # JSON string

    def to_dict(self):
        return {
            'id': self.id,
            'guestName': self.guestName,
            'roomNumber': self.roomNumber,
            'total': self.total,
            'subtotal': self.subtotal,
            'tax': self.tax,
            'createdAt': self.createdAt,
            'dueDate': self.dueDate,
            'status': self.status,
            'items': json.loads(self.items) if self.items else []
        }

class Review(db.Model):
    id = db.Column(db.String, primary_key=True)
    guestName = db.Column(db.String(100))
    rating = db.Column(db.Integer)
    comment = db.Column(db.Text)
    date = db.Column(db.String(20))
    verified = db.Column(db.Boolean)

    def to_dict(self):
        return {
            'id': self.id,
            'guestName': self.guestName,
            'rating': self.rating,
            'comment': self.comment,
            'date': self.date,
            'verified': self.verified
        }

class Service(db.Model):
    id = db.Column(db.String, primary_key=True)
    name = db.Column(db.String(100))
    category = db.Column(db.String(50))
    description = db.Column(db.Text)
    price = db.Column(db.Float)

    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'category': self.category,
            'description': self.description,
            'price': self.price
        }

class HousekeepingTask(db.Model):
    id = db.Column(db.String, primary_key=True)
    roomId = db.Column(db.String, db.ForeignKey('room.id'))
    status = db.Column(db.String(20))
    assignedTo = db.Column(db.String(50))

    def to_dict(self):
        return {
            'id': self.id,
            'roomId': self.roomId,
            'status': self.status,
            'assignedTo': self.assignedTo
        }

class FoodOrder(db.Model):
    id = db.Column(db.String, primary_key=True)
    roomId = db.Column(db.String, db.ForeignKey('room.id'))
    items = db.Column(db.Text) # JSON string list
    status = db.Column(db.String(20))
    createdAt = db.Column(db.String(30))

    def to_dict(self):
        return {
            'id': self.id,
            'roomId': self.roomId,
            'items': json.loads(self.items) if self.items else [],
            'status': self.status,
            'createdAt': self.createdAt
        }

class MaintenanceRequest(db.Model):
    id = db.Column(db.String, primary_key=True)
    roomId = db.Column(db.String, db.ForeignKey('room.id'))
    description = db.Column(db.Text)
    status = db.Column(db.String(20))
    reportedAt = db.Column(db.String(30))

    def to_dict(self):
        return {
            'id': self.id,
            'roomId': self.roomId,
            'description': self.description,
            'status': self.status,
            'reportedAt': self.reportedAt
        }

class Customer(db.Model):
    id = db.Column(db.String, primary_key=True)
    username = db.Column(db.String(50), unique=True)
    password = db.Column(db.String(100))
    name = db.Column(db.String(100))

    def to_dict(self):
        return {
            'id': self.id,
            'username': self.username,
            'name': self.name
        }

class CustomerBooking(db.Model):
    id = db.Column(db.String, primary_key=True)
    roomId = db.Column(db.String, db.ForeignKey('room.id'))
    checkIn = db.Column(db.String(20))
    checkOut = db.Column(db.String(20))
    status = db.Column(db.String(20))
    total = db.Column(db.Float)

    def to_dict(self):
        return {
            'id': self.id,
            'roomId': self.roomId,
            'checkIn': self.checkIn,
            'checkOut': self.checkOut,
            'status': self.status,
            'total': self.total
        }
