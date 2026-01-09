import React from "react";
import { useState,useEffect } from "react";
import { data } from "react-router-dom";

const Home = () => {
    const [blogs,setBlogs] = useState([]);

    useEffect(()=>{
     async function getData() {
       await fetch("https://nodeblogapi-j6gf.onrender.com",{
                method: "GET",
               
            }).then((res)=>res.json())
            .then(data=> setBlogs(data)
            )
            .catch(err=>console.log(err)
            )
           
            

            
        }

        getData();
    },[])



    return(
        <div className="flex flex-col justify-center items-center py-10 gap-10">

            {
               blogs.map((item,index)=>(
                    <div key={index} className="border-2 w-[80vw] h-[150px] px-5 flex justify-between items-center">
                        
                        <div>
                             <div className="text-2xl font-bold">{item.title}</div>
                                <div>{item.author}</div>
                                <div>{item.date}</div>
                                <p>{item.description}</p>
                        </div>

                        <div>
                            <button onClick={()=>{
                                alert("done")
                            }} className="bg-red-600 w-[100px] font-semibold">Delete</button>
                        </div>
                        
                       

                    </div>


               ))
            }


           
           
           
        </div>
    )
}

export default Home;