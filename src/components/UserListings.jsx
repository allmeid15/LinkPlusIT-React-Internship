import React, { useEffect, useState } from "react";
import UserListing from "./UserListing";
import { createHttpClient } from "../api";
import { AddUserModal } from "./AddUserModal";
import { FaSort } from "react-icons/fa";

const UserListings = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [sortDirection, setSortDirection] = useState(false);

  const fetchData = async () => {
    const usersClient = createHttpClient(
      "https://jsonplaceholder.typicode.com"
    );
    const response = await usersClient.get("/users");
    setUsers(response.data);
  };

  const filteredUsers = users.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.email.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    fetchData();
  }, []);

  const sortedUsers = filteredUsers.sort((a, b) => {
    if (sortDirection) return a.name.localeCompare(b.name);
    return b.name.localeCompare(a.name);
  });

  return (
    <section className="bg-blue-50 px-4 py-10">
      <AddUserModal setUsers={setUsers} />
      <div className="container-xl lg:container m-auto">
        <h2 className="text-3xl font-bold text-indigo-500 mb-6 text-center">
          Browse Users
        </h2>
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-indigo-200"
          />
          <button
            onClick={() => setSortDirection((prev) => !prev)}
            className="p-2 bg-gray-200 hover:bg-gray-300 rounded"
            title="Sort by Name"
          >
            <div className="flex justify-center items-center">
              Sort By
              <FaSort className="text-gray-600" />
            </div>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {sortedUsers.map((user) => (
            <UserListing key={user.id} user={user} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default UserListings;
