import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import api from "@/helpers/axios/axiosInstance";

const EditAuctionModal = ({ isOpen, setIsOpen, onSubmit, defaultValues }) => {
  const [formData, setFormData] = useState(defaultValues);
  const [admins, setAdmins] = useState([]); 

  useEffect(() => {
    getAdmins();
  }, []);

  const getAdmins = async () => {
    const res = await api.get("/api/admin/admins");
    const data = res.data;
    setAdmins(data.admins);
  }

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (event.target.id === "modal-overlay") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      window.addEventListener("click", handleOutsideClick);
    } else {
      window.removeEventListener("click", handleOutsideClick);
    }

    return () => window.removeEventListener("click", handleOutsideClick);
  }, [isOpen, setIsOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({
      ...prev,
      [name]: value,
    }));
    console.log(formData);
  };

  const handleSubmit = () => {
    onSubmit(formData);
    setIsOpen(false);
  };

  return isOpen ? (
    <div
      id="modal-overlay"
      className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
    >
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-lg w-full">
        <h2 className="text-xl font-semibold mb-4">Edit Auction Details</h2>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Auksjonsgebyr</label>
            <input
              type="number"
              name="auctionFee"
              value={formData.auctionFee || 5000}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Minimum pris</label>
            <input
              type="number"
              name="minimumPrice"
              value={formData.minimumPrice}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Auksjonstid</label>
            <select
              name="auctionTime"
              value={formData.auctionTime || "7 dager"}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg"
            >
              <option value="3">3 dager</option>
              <option value="5">5 dager</option>
              <option value="7">7 dager</option>
              <option value="10">10 dager</option>
              <option value="14">14 dager</option>
            </select>
          </div>

          
          <div>
            <label className="block text-sm font-medium">Selges som</label>
            <select
              name="sellAs"
              value={formData.sellAs || "Næringsvirksomhet"}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg"
            >
              <option value="Næringsvirksomhet">Næringsvirksomhet</option>
              <option value="Privatperson">Privatperson</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Minste budøkning</label>
            <input
              type="number"
              name="minimumBid"
              value={formData.minimumBid || 2000}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded-lg"
            />
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              name="confirmChanges"
              id="confirmChanges"
              className="mr-2"
            />
            <label htmlFor="confirmChanges" className="text-sm">
              Vennligst bekreft endringer
            </label>
          </div>

          <div className="flex justify-end space-x-2 mt-4">
            <Button onClick={() => setIsOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmit} className="bg-[#0B5F7C] text-white">
              Save Changes
            </Button>
          </div>
        </form>
      </div>
    </div>
  ) : null;
};

export default EditAuctionModal;
