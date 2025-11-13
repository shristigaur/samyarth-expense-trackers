import { useState } from 'react';
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

function App(){
  const [decs, setDecs]= useState("");
  const [prize, setPrize]=useState("");
  const [expense, setExpense]=useState([]);
  const addExpense = (e)=>{
    e.preventDefault();
    if(!decs || !prize) return;
    const rate={
      id: Date.now(),
      decs,
      prize: parseFloat(prize),
    }
    setExpense([...expense, rate]);
    setPrize("");
    setDecs("");
  }
  const total = expense.reduce((sum, i)=> sum + i.prize, 0);
  const deleteExpense = (id)=>{
    setExpense(expense.filter((i)=>i.id!==id));
  }
  return (
    <>
      <form onSubmit={addExpense}>
        <input 
        type="text"
        placeholder='write a decsription'
        value={decs}
        onChange={(e)=>setDecs(e.target.value)}
        />
        <input 
        type="number"
        placeholder='write prize'
        value={prize}
        onChange={(e)=>setPrize(e.target.value)}
        />
        <button type="submit">add</button>
      </form>
      <h3>total: {total}</h3>
      <ul>
        {expense.map((i)=>(
          <li key={i.id}>
            {i.decs}:-{i.prize}
            <button onClick={()=>deleteExpense(i.id)}>X</button>
          </li>
        ))};
      </ul>
    </>
  );
}
export default App;