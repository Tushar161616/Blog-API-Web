import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Form = () => {

    const navi = useNavigate();

    const [newblog,setNewblog] = useState({
        title: "",
        author: "",
        date : "",
        des : "",
    })

    const {title,author,date,des} = newblog;

    function SubmitForm(e){
        e.preventDefault();
        // console.log(newblog);
        if(!title || !author || !date || !des){
            alert("Please Fill All Filds!")
        }else{    

        fetch("https://nodeblogapi-j6gf.onrender.com",{
                method: "POST",
                headers: {
                    'Content-Type' : 'application/json'
                },

                body: JSON.stringify({
                    title : title,
                    author : author,
                    date : date,
                    description : des,
                })
               
            })
        
            alert("New Blog Add Succesfully!")
             navi("/")

        }
        
       
       
    }


    function updateForm(e){
         let key = e.target.name;
          setNewblog({...newblog,[key]: e.target.value});
    }
    
    return(
        <div className="flex justify-center items-center">
            <form onSubmit={SubmitForm} className="border m-[100px] flex flex-col justify-center font-semibold w-[30vw] h-[50vh] rounded-2xl bg-blue-400 p-8 gap-10">
                <input value={title} name="title" onChange={(e)=>updateForm(e)} type="text" placeholder="Enter Title..." className="border pl-2 rounded"/>
                <input value={author} name="author" onChange={(e)=>updateForm(e)} type="text" placeholder="Enter Author Name..." className="border pl-2 rounded"/>
                <input value={date} name="date" onChange={(e)=>updateForm(e)} type="date" placeholder="Enter Date..."className="border pl-2 rounded" />
                <input value={des} name="des" onChange={(e)=>updateForm(e)} type="text" placeholder="Enter Description..." className="border pl-2 rounded"/>
                <button type="submit" className="bg-black text-white w-[200px] h-[100px] self-center rounded">ADD NEW</button>
            </form>
        </div>
    )
}

export default Form;