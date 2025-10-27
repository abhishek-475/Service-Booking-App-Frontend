import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const BookingList = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [editingBooking, setEditingBooking] = useState(null);
  const [isAddMode, setIsAddMode] = useState(false);
  const [formData, setFormData] = useState({
    customerName: "",
    email: "",
    serviceType: "booking",
    bookingDate: "",
    status: "pending",
    amount: "",
  });

  const fetchBookings = async () => {
    try {
      const res = await axios.get("https://service-booking-app-backend-1.onrender.com/api/bookings");
      setBookings(res.data);
      setLoading(false);
    } catch (err) {
      toast.error("Failed to load bookings");
      console.log(err);

    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleAdd = () => {
    setFormData({
      customerName: "",
      email: "",
      serviceType: "booking",
      bookingDate: "",
      status: "pending",
      amount: "",
    });
    setIsAddMode(true);
    setEditingBooking(true);
  };

  const handleEdit = (booking) => {
    setEditingBooking(booking);
    setIsAddMode(false);
    setFormData({
      customerName: booking.customerName,
      email: booking.email,
      serviceType: booking.serviceType,
      bookingDate: booking.bookingDate.split("T")[0],
      status: booking.status,
      amount: booking.amount,
    });
  };

  const handleSave = async () => {
    try {
      if (isAddMode) {
        await axios.post("https://service-booking-app-backend-1.onrender.com/api/bookings", formData);
        toast.success("Booking added successfully");
      } else {
        await axios.put(
          `https://service-booking-app-backend-1.onrender.com/api/bookings/${editingBooking._id}`,
          {
            status: formData.status,
            amount: formData.amount,
          }
        );
        toast.success("Booking updated successfully");
      }
      setEditingBooking(null);
      fetchBookings();
    } catch (err) {
      toast.error("Failed to save booking");
      console.log(err);

    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this booking?");
    if (!confirmed) return;

    try {
      await axios.delete(`https://service-booking-app-backend-1.onrender.com/api/bookings/${id}`);
      toast.success("Booking deleted");
      fetchBookings();
    } catch (err) {
      toast.error("Failed to delete booking");
      console.log(err);
      
    }
  };

  const filtered = bookings.filter(
    (b) =>
      b.customerName.toLowerCase().includes(search.toLowerCase()) ||
      b.email.toLowerCase().includes(search.toLowerCase()) ||
      b.serviceType.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p className="p-5 text-center">Loading bookings...</p>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Booking List</h2>
        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-3 py-1 rounded"
        >
          + Add Booking
        </button>
      </div>

      <input
        type="text"
        placeholder="Search by customerName, email, or serviceType"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border px-3 py-2 w-full mb-4 rounded"
      />

      {filtered.length === 0 ? (
        <p className="text-gray-500">No bookings found.</p>
      ) : (
        <table className="w-full border text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">CustomerName</th>
              <th className="p-2 border">Email</th>
              <th className="p-2 border">ServiceType</th>
              <th className="p-2 border">BookingDate</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border">Amount</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((b) => (
              <tr key={b._id} className="text-center border-t">
                <td className="p-2">{b.customerName}</td>
                <td className="p-2">{b.email}</td>
                <td className="p-2 capitalize">{b.serviceType}</td>
                <td className="p-2">
                  {new Date(b.bookingDate).toLocaleDateString()}
                </td>
                <td className="p-2 capitalize">{b.status}</td>
                <td className="p-2">₹{b.amount}</td>
                <td className="p-2 space-x-2">
                  <button
                    onClick={() => handleEdit(b)}
                    className="bg-yellow-500 text-white px-2 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(b._id)}
                    className="bg-red-600 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {editingBooking && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded p-5 w-80">
            <h3 className="text-lg font-semibold mb-3">
              {isAddMode ? "Add Booking" : "Edit Booking"}
            </h3>

            <div className="space-y-2">
              <input
                type="text"
                placeholder="CustomerName"
                value={formData.customerName}
                disabled={!isAddMode}
                onChange={(e) =>
                  setFormData({ ...formData, customerName: e.target.value })
                }
                className="border w-full px-3 py-2 rounded bg-gray-100"
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                disabled={!isAddMode}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="border w-full px-3 py-2 rounded bg-gray-100"
              />
              <select
                value={formData.serviceType}
                disabled={!isAddMode}
                onChange={(e) =>
                  setFormData({ ...formData, serviceType: e.target.value })
                }
                className="border w-full px-3 py-2 rounded bg-gray-100"
              >
                <option value="booking">Booking</option>
                <option value="enquiry">Enquiry</option>
              </select>
              <input
                type="date"
                value={formData.bookingDate}
                disabled={!isAddMode}
                onChange={(e) =>
                  setFormData({ ...formData, bookingDate: e.target.value })
                }
                className="border w-full px-3 py-2 rounded bg-gray-100"
              />
              <select
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
                className="border w-full px-3 py-2 rounded"
              >
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="rejected">Rejected</option>
              </select>
              <input
                type="number"
                placeholder="Amount"
                value={formData.amount}
                onChange={(e) =>
                  setFormData({ ...formData, amount: e.target.value })
                }
                className="border w-full px-3 py-2 rounded"
              />
            </div>

            <div className="flex justify-end space-x-2 mt-4">
              <button
                onClick={() => setEditingBooking(null)}
                className="bg-gray-300 px-3 py-1 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="bg-blue-600 text-white px-3 py-1 rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingList;
