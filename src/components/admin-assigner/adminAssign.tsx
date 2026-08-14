import { useState, useEffect } from 'react';

const AdminDropdown = ({
  admins,
  onAdminSelect
}: {
  admins: any[],
  onAdminSelect: (adminId: string) => void
}) => {
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const [selectedAdmin, setSelectedAdmin] = useState<any>(null); // Initialize with null

  const toggleDropdown = () => {
    setIsDropdownVisible((prev) => !prev);
  };

  const handleAdminSelect = (admin: any) => {
    setSelectedAdmin(admin); // Select admin
    onAdminSelect(admin.id); // Pass selected admin ID to the parent
    setIsDropdownVisible(false); // Close dropdown after selection
  };

  // Close dropdown if clicking outside
  useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (!event.target.closest(".admin-dropdown-container")) {
        setIsDropdownVisible(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="admin-dropdown-container relative w-full"> {/* Add relative for positioning */}
      <button
        onClick={toggleDropdown}
        className="p-4 w-full bg-blue-600 hover:bg-blue-800 text-white font-semibold rounded-md transition-all duration-200 whitespace-nowrap overflow-hidden text-ellipsis"
      >
        {selectedAdmin ? `Assign Admin: ${selectedAdmin.firstName} ${selectedAdmin.lastName}` : 'TILORDNE ADMIN'}
      </button>

      {/* Dropdown list */}
      {isDropdownVisible && (
        <ul className="absolute z-10 bg-white border rounded-md mt-1 w-full shadow-lg max-h-60 overflow-y-auto">
          {admins.map((admin) => (
            <li
              key={admin.id}
              onClick={() => handleAdminSelect(admin)}
              className="cursor-pointer p-2 hover:bg-gray-200 transition-all duration-150"
            >
              {admin.firstName + " " + admin.lastName}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AdminDropdown;
