import ClipLoader from "react-spinners/ClipLoader";

export default function Loader({loading}:{
    loading:boolean
}) {
    
    return <div className="w-full h-full flex justify-center items-center">
    <ClipLoader color="#FF003D" loading={loading} size={150} />
  </div>;

}