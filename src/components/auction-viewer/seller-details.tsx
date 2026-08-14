interface SellerInfoProps {
    name: string;
    address: string;
    city: string;
    postalCode: string;
    email: string;
    phone: string;
    adminName: string;
  }
  
  const SellerInfoCard: React.FC<SellerInfoProps> = ({
    name,
    address,
    city,
    postalCode,
    email,
    phone,
    adminName,
  }) => {
    return (
      <div className="border border-blue-400 p-4 bg-gray-100 rounded-md max-w-md ">
        <h2 className="text-lg font-semibold underline text-blue-900 mb-4">
          Selger info:
        </h2>
  
        <div className="flex justify-between mb-2 gap-2">
          <div>
            <p className="font-bold">
              Navn: <span className="font-normal">{name}</span>
            </p>
            <p className="text-sm">
              Adresse: <span className="font-normal">{address}</span>
            </p>
            <p className="text-sm">
              By: <span className="font-normal">{city}</span>
            </p>
            <p className="text-sm">
              Postnummer: <span className="font-normal">{postalCode}</span>
            </p>
          </div>
  
          <div>
            <p className="text-sm">
              E-post: <span className="font-normal">{email}</span>
            </p>
            <p className="text-sm">
              Telefonnummer: <span className="font-normal">{phone}</span>
            </p>
          </div>

          <div>
            <p className="text-sm">
              Admin: <span className="font-normal">{adminName}</span>
            </p>
          </div>
        </div>
      </div>
    );
  };
  
  export default SellerInfoCard;
  