import React from "react";

const UserDetailsModal = ({ user, isOpen, onClose }) => {
  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 backdrop-filter backdrop-blur-md bg-grey-100 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg w-11/12 md:w-2/3 lg:w-1/2 p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-4">{user.name}</h2>
        <p className="text-gray-700 mb-2">
          <strong>Username:</strong> {user.username}
        </p>
        <p className="text-gray-700 mb-2">
          <strong>Email:</strong> {user.email}
        </p>
        <p className="text-gray-700 mb-2">
          <strong>Company:</strong> {user.company?.name}
        </p>
        <p className="text-gray-700 mb-2">
          <strong>Address:</strong> {user.address?.street}, {user.address?.city}
        </p>

        <p className="text-gray-700 mb-2">
          <strong>Phone:</strong> {user?.phone}
        </p>

        <p className="text-gray-700 mb-2">
          <strong>Website:</strong> {user.website}
        </p>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserDetailsModal;
