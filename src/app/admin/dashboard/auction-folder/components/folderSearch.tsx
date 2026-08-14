import React, { useEffect, useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import api from "@/helpers/axios/axiosInstance";

interface Auction {
  id: string;
  name: string;
}

const AuctionSelector = ({searchFolder}:{
    searchFolder: (folderId: string) => void
}) => {
  const [auctions, setAuctions] = useState<Auction[]>([]);
  const [filteredAuctions, setFilteredAuctions] = useState<Auction[]>([]);
  const [selectedAuction, setSelectedAuction] = useState<string | null>(null);
  const [searchInput, setSearchInput] = useState<string>("");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const fetchAuctions = async () => {
      try {
        const res = await api.get("/api/admin/auctionfolder");
        const data = res.data;

        if (data.success) {
          setAuctions(data.auctionFolder);
          setFilteredAuctions(data.auctionFolder);
        }
      } catch (error) {
        console.error("Failed to fetch auctions:", error);
      }
    };

    fetchAuctions();
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toLowerCase();
    setSearchInput(value);

    const filtered = auctions.filter((auction) =>
      auction.name.toLowerCase().includes(value)
    );
    setFilteredAuctions(filtered);
  };

  const handleAuctionSelect = (auctionId: string) => {
    setSelectedAuction(auctionId);
    setIsOpen(false);
  };

  const handleConfirm = () => {
    if (selectedAuction) {
      searchFolder(selectedAuction);
    }
  };

  return (
    <ScrollArea className="h-full bg-white rounded-lg p-6">
      <div className="space-y-4">
        <h2 className="text-lg font-bold">Velg Auksjon</h2>

        <div className="relative">
          {filteredAuctions && (
            <select
              className="w-full border rounded-lg p-2 text-black bg-white"
              value={selectedAuction || ""}
              onChange={(e) => handleAuctionSelect(e.target.value)}
            >
              <option value="" disabled>
                Utvalgte biler fra Mercedes Ensjø
              </option>
              {filteredAuctions.map((auction: any) => (
                <option key={auction.id} value={auction.id}>
                  {auction.folderName}
                </option>
              ))}
            </select>
          )}
        </div>

        <div className="flex justify-end w-full space-x-2">
          <button
            onClick={handleConfirm}
            className="bg-[#376E80] hover:bg-slate-800 text-white p-2 rounded-md flex items-center"
          >
            Vis biler i denne auksjonen
            
          </button>
        </div>
      </div>
    </ScrollArea>
  );
};

export default AuctionSelector;
