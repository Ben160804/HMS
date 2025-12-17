// src/utils/pdfGenerator.ts
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Bill } from '../context/HotelContext';

export const generateInvoicePDF = (bill: Bill) => {
    const doc = new jsPDF();

    // Add header
    doc.setFontSize(20);
    doc.text('Invoice', 10, 20);
    doc.setFontSize(12);
    doc.text(`Invoice #${bill.id}`, 10, 30);
    doc.text(`Date: ${new Date(bill.createdAt).toLocaleDateString()}`, 10, 35);

    // Add hotel and guest details
    doc.setFontSize(10);
    doc.text('SereneScape Hotel', 150, 20);
    doc.text('123 Luxury Avenue, Premium District', 150, 25);
    doc.text('Phone: +1 (555) 123-4567', 150, 30);
    doc.text('Email: info@serenescape.com', 150, 35);

    doc.setFontSize(12);
    doc.text('Bill To:', 10, 50);
    doc.setFontSize(10);
    doc.text(bill.guestName, 10, 55);
    doc.text(`Room: ${bill.roomNumber}`, 10, 60);

    // Add bill items table
    const tableColumn = ["Description", "Quantity", "Unit Price", "Total"];
    const tableRows: (string | number)[][] = [];

    bill.items.forEach(item => {
        const itemData = [
            item.description,
            item.quantity,
            `₹${item.unitPrice.toFixed(2)}`,
            `₹${item.total.toFixed(2)}`,
        ];
        tableRows.push(itemData);
    });

    autoTable(doc, {
        startY: 70,
        head: [tableColumn],
        body: tableRows,
    });

    // Add totals
    const finalY = (doc as any).lastAutoTable.finalY;
    doc.setFontSize(10);
    doc.text(`Subtotal: ₹${bill.subtotal.toFixed(2)}`, 150, finalY + 10);
    doc.text(`Tax: ₹${bill.tax.toFixed(2)}`, 150, finalY + 15);
    doc.setFontSize(12);
    doc.text(`Total: ₹${bill.total.toFixed(2)}`, 150, finalY + 25);

    // Save the PDF
    doc.save(`invoice-${bill.id}.pdf`);
};
