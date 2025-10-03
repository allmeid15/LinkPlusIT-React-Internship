import React, { useState } from "react";
import HomeCards from "./HomeCards";

export const AddUserModal = ({ setUsers }) => {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    company: {
      name: "",
    },
    city: "",
    phone: "",
    website: "",
    address: {
      city: "",
    },
  });

  const handleChange = (e) => {
    setFormData((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setFormData({
      name: "",
      username: "",
      email: "",
      company: {
        name: "",
      },
      address: {
        city: "",
      },
      city: "",
      phone: "",
      website: "",
    });

    setUsers((prevUsers) => [
      { ...formData, id: prevUsers.length + 1 },
      ...prevUsers,
    ]);
    onClose();
  };

  const onClose = () => {
    setOpen(false);
  };
  return (
    <>
      <HomeCards setOpenModal={() => setOpen(true)} />
      {open && (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg w-11/12 md:w-2/3 lg:w-1/2 p-6 relative">
            <button
              onClick={onClose}
              className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>

            <h2 className="text-2xl font-bold mb-6 text-center">
              Add New User
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded"
                required
              />
              <input
                type="text"
                name="username"
                placeholder="Username"
                value={formData.username}
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded"
                required
              />
              <input
                type="text"
                name="company"
                placeholder="Company Name"
                value={formData.company.name}
                onChange={(e) =>
                  setFormData((prevData) => ({
                    ...prevData,
                    company: {
                      ...prevData.company,
                      name: e.target.value,
                    },
                  }))
                }
                className="w-full p-2 border border-gray-300 rounded"
              />
              <input
                type="text"
                name="address"
                placeholder="Address"
                value={formData.address.city}
                onChange={(e) =>
                  setFormData((prevData) => ({
                    ...prevData,
                    address: {
                      ...prevData.address,
                      city: e.target.value,
                    },
                  }))
                }
                className="w-full p-2 border border-gray-300 rounded"
              />
              <input
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded"
              />

              <input
                type="text"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded"
              />

              <input
                type="text"
                name="website"
                placeholder="Website"
                value={formData.website}
                onChange={handleChange}
                className="w-full p-2 border border-gray-300 rounded"
              />

              <button
                type="submit"
                className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-2 rounded"
              >
                Add User
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
