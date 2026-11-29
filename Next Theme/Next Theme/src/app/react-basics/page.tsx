"use client"; //usestate, use effect, onClick

import{useState,useEffect}  from "react";
//component

function Header() {
    return <h1 className="text-3xl font-bold">My 1st react code</h1>;
}

//props(typescript = using for the name is text, student is number)

function CourseCard({name,students}:{name:string ; students:number}) {
return(
    <div className = "my -2- rounded-lg border p-3">
        <h3 className="font-semi bold">{name}</h3>
        <p>{students} students</p>

        {students >=40 && <p> Popular Course </p>}
    </div>
)
}

//states and events

function Counter() {
    const [count,setCount] = useState(0);
    //use effect
    useEffect(()=>{
        document.title= "count:" + count;
    },[count]);

return (
    <div className ="my-4 rounder-ig border p-3">
        <h3 className="font-semi bold">Counter: {count}</h3>
        <button onClick={() => setCount(count + 1)} className = "mr -2 rounder border px-3"> +1</button>
        <button onClick={() => setCount(count - 1)} className = "mr -2 rounder border px-3"> -1</button>
        <button onClick={() => setCount(0)} className = "mr -2 rounder border px-3"> reset</button>
        <p> {count >= 0 ? "Positive" : "Negative" } </p>
    </div>
);
}

//list == add+ show/hide

function CourseList(){
    const [course, setCourse]= useState(
        [
            {
                id:1, name:"AWT", students:40
            },
            {
                id:2,name:"DS", students:30
            },
        ])

        const [newName, setName]= useState("");
        const [newStudents, setStudents]= useState("");
        const [show,setShow]= useState(true);

        function addCourse()
        {
            if(newName===""|| newStudents==="")
                return;
            setCourse([...course,{id:Date.now(),name:newName,students:Number(newStudents)}]);
            setName("");
            setStudents("");
        }

        return(
            <div>
                
                <h2 className ="text -x1 font semibold">Course(course.length)</h2>  
                <input value = {newName}
                onChange={(e)=>setName(e.target.value)}
                placeholder="New Course Name"
                className="mr-2 rounded border px-3" />

                 <br />

                <input
                 type="text"
                 inputMode="numeric"
                 value={newStudents}
                onChange={(e)=>setStudents(e.target.value)}
                placeholder="Student Capacity"
                className="my-2 mr-2 rounded border px-3"
                 />

                <br />
                <button onClick={addCourse} className="mr-2 rounded border px-3">Add </button>
                <button onClick={() => setShow(!show)} className="mr-2 rounded border px-3">{show ? "Hide" :"Show"} </button>
                {show && course.map((c)=>(<CourseCard key={c.id} name= {c.name} students ={c.students}/>))}
                </div>

               
        )

        
}
 //Main page
                export default function ReactBasicsPage(){
                    return(
                        <main className="mx-auto max-w-xl p-10">
                            <Header />
                            <Counter />
                            <CourseList />
                        </main>
                    )
                    
                }