import {useState} from "react"
import {z} from 'zod'
//schema
const emailschema=z.string().email("invalid email")
const urlschema=z.string().url("invalid url")
const ageschema=z.coerce.number().int("must be whole number").min(18,"must be 18+").max(99,"invalid age")

function App() {
  const [email,setemail]=useState('')
  const [url,seturl]=useState('')
  const [age,setage]=useState('')

//helper--validate my input
function validate(schema,value){
  if(!value) return ""
const result=schema.safeParse(value)
if(result.success) return "valid"
return result.error.issues[0].message
}


//task - we will validate  email url age
  return (
    <>
    <div>
    <label>email</label>
    <input type="text" placeholder='email'   onChange={(e)=>{setemail(e.target.value)}} />
    <p>{validate(emailschema,email)}</p>
    </div>

    <div>
          <label>age</label>
    <input type="text" placeholder='age'  onChange={(e)=>{setage(e.target.value)}}   />
           <p>{validate(ageschema,age)}</p>


    </div>

    <div>
         <label>url</label>
    <input type="text" placeholder='url'  onChange={(e)=>{seturl(e.target.value)}}  />
        <p>{validate(urlschema,url)}</p>

    </div>
    </>
  )
}

export default App
