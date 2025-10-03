import React from "react";
import { useState } from "react";
import { FaMapMarker } from "react-icons/fa";
import UserDetailsModal from "./UserDetailsModal";

const UserListing = ({ user }) => {
  const [showUserDetails, setShowUserDetails] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-md relative">
      {showUserDetails && (
        <UserDetailsModal
          user={user}
          isOpen={showUserDetails}
          onClose={() => setShowUserDetails(false)}
        />
      )}
      <div className="p-4">
        <div className="mb-6">
          <div className="text-gray-600 my-2">{user.username}</div>
          <h3 className="text-xl font-bold">{user.name}</h3>
        </div>
        <div className="mb-2">{user.email}</div>
        <br></br>

        <div className="mb-3">{"Company: " + user.company.name}</div>

        <div className="border border-gray-100 mb-5"></div>

        <div className="flex flex-col lg:flex-row justify-between mb-4">
          <div className="text-orange-700 mb-3">
            <FaMapMarker className="inline text-lg mb-1 mr-1" />
            {user.address?.city}
          </div>
          <button
            className="h-[36px] bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg text-center text-sm"
            onClick={() => setShowUserDetails(true)}
          >
            Read More
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserListing;
