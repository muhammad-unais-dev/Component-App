export default function Modal({open,setOpen}){
 if(!open) return null
 return(
 <div className='overlay'>
  <div className='modal'>
   <h2>Success Modal</h2>
   <p>Modal is now working</p>
   <button onClick={()=>setOpen(false)}>Close</button>
  </div>
 </div>
 );
}