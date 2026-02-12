const verifyRole=async (req,res)=>{
    try{
        const userId=req.userId;
        if(!userId){
            return res.status(401).json({
                success: false,
                message:"please login again"
            });

        }
        const user=await User.findById(userId).select("role");
        if(user || user?.role !=="admin"){
            return res.status(403).json({
                success: false,
                message: "you don't have permission to perform this action"
            })

        }



    }catch(error){


    }

}