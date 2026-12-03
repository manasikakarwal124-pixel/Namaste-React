const useRestaurantMenu=()=>{
   const[resInfo,setResInfo]=useState(null);

   useEffect(()=>{
    fetchData();
   },[])

   const fetchData=async ()=>{
    const data=await fetch(Menu_API+resId);
    const json=await data.json();
    setResInfo(json.data);
   };
    return resInfo;
};

export default resInfo;