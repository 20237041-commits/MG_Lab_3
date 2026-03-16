import React from "react";
import { useState } from "react";


export default function (){
    const [TheList,SetList] = useState <any[]> ([]);
    const [student,setstudent] = useState ({
        Name:"",
        Course:"",
        Year:"",
    });

    const InputHandling = (e:React.ChangeEvent<HTMLInputElement>) => {
        const {name,value} = e.target;
        setstudent((prev) => ({
            ...prev,
            [name]:value, 
        }))
    };

    const Buttonhandling =(e:React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        SetList((list) => [...list,student]);
        setstudent({Name:"",Course:"",Year:""})
    }

    return(
        <>

        <form onSubmit={Buttonhandling}>
            <table>
                <tr>
                    <td>
                        <input type="text" 
                        value={student.Name} 
                        name="name" onChange={InputHandling}
                        placeholder="Name"/>
                    </td>
                </tr>
            </table>


        </form>
        
        
        
        </>
    );


};