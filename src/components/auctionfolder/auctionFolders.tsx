export default function AuctionsFolder({ folder }, { folder: any }) {
  return (
    <div className="flex flex-col justify-center shadow-sm rounded-xl">
      <div className="p-1 border-primaryred">
        <img src={folder.images[0]} alt="" />
      </div>

      <div className="font-bold flex flex-col justify-center items-center text-xl mt-5">
        <div>{folder.folderName}</div>
        <div className="text-primaryred">{folder.subtitle}</div>
        <div>{folder.description}</div>
      </div>
    </div>
  );
}
