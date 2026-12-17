
import Select from 'react-select' 
import { useState, useEffect } from 'react'
import { optionsLayers, optionsSides } from './options'; 
import Input from './Input'; 
import styles from './App.module.css'; 
import { useSelector, useDispatch } from 'react-redux'; 

export default function App() { 
  const [ rfiNo, setRfiNo ] = useState(''); 
  const [ chainage1, setChainage1 ] = useState(''); 
  const [ chainage2, setChainage2 ] = useState('') 
  const [ side, setSide ] = useState(''); 
  const [ date, setDate ] = useState(''); 
  const [ layer, setLayer ] = useState(''); 

  const rfiList = useSelector((state) => state.rfiList); 
  const dispatch = useDispatch();  

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('http://localhost:5000/rfis', {
          method: 'GET', 
          headers: { "Content-Type": "application/json" } 
        }) 
        const data = await response.json(); 
        console.log(data) 
        dispatch({type: "LOAD", payload: data })
      } catch(error) {
        console.log(error); 
      }
    }
    fetchData() 

  }, [dispatch]) 

const handleAdd = async () => {
  const rfi = { rfiNo, chainage1, chainage2, side, layer, date };  

  try {
    const response = await fetch('http://localhost:5000/api/rfi', {
      method: "POST", 
      headers: {'Content-Type': 'application/json' }, 
      body: JSON.stringify(rfi) 
    }); 

    if (!response.ok) {
      throw new Error('Failed to add RFI'); 
    } 

    const savedRfi = await response.json(); 

    dispatch({type: 'ADD', payload: savedRfi });  
    alert(`RFI number: ${rfiNo} was saved to database.`)

    setRfiNo('') 
    setChainage1('') 
    setChainage2('')
    setSide('') 
    setDate('') 
    setLayer('') 
    

  } catch(error) {
    console.error(error) 
  }
}

const handleRemove = async (id) => { 
  try {
    const response = await fetch("http://localhost:5000/api/rfi", {
      method: "DELETE", 
      headers: {"Content-Type": "application/json" }, 
      body: JSON.stringify({ id })
    })
    if (!response.ok) {
      throw new Error(`REQUEST FAILED ${response.status} ${response.statusText}`); 
    } 
    dispatch({type: 'REMOVE', payload: id }) 
    alert(`RFI number: ${id} was removed from database.`) 
  } catch(error) {
    console.log(error) 
  }
  
}

  return (
    <div className={styles.container}>
      <h1>Request For Inspection Database</h1>
      <form onSubmit={handleAdd}>
        <Input
        labelText="Enter Request Number"  
        type="text"
        placeholder="Enter your request number"
        onChange={(e) => {
          setRfiNo(e.target.value) 
        }} 
        value={rfiNo} 
        ></Input>
        <Input
        labelText="Enter first Chainage" 
        type="text" 
        placeholder="Enter first chainage eg. 43 + 500"
        onChange={(e) => {
          setChainage1(e.target.value) 
        }} 
        value={chainage1}
        ></Input> 
        <Input
        labelText="Enter second chainage" 
        type="text" 
        placeholder="Enter second chainge eg. 44+ 000"
        onChange={(e) => {
          setChainage2(e.target.value) 
        }} 
        value={chainage2} 
        >
        </Input>
        <div className={styles.containerSelect}>
          <label className={styles.labelSide}>Select a side</label>
          <Select
            options={optionsSides}
            value={optionsSides.find((o) => o.value === side)}
            onChange={(option) => setSide(option.value)}
            className={styles.sideSelect}
            required
          />  
        </div>
        <div className={styles.containerSelect}>
          <label className={styles.labelLayer}>Layer </label> 
          <Select
            options={optionsLayers}
            value={optionsLayers.find((o) => o.value === layer) || null}
            onChange={(option) => setLayer(option.value)}
            className={styles.layerSelect}
            required
          />
        </div>
        <Input
        labelText="Select Date" 
        type="date" 
        onChange={(e) => {
          setDate(e.target.value) 
        }} 
        value={date} 
        />
        <button type="button" className={styles.submitButton} onClick={handleAdd}>Add</button>
      </form>
      <div>
        <h3>Number of RFIs :  {rfiList.length}</h3>
        <table className={styles.table}>
          <thead>
            <tr className={styles.tableRow}>
              <th className={styles.tableData}>Number</th>
              <th className={styles.tableData}>RFI Number</th> 
              <th className={styles.tableData}>First Chainage</th> 
              <th className={styles.tableData}>Second Chainage</th> 
              <th className={styles.tableData}>Layer</th> 
              <th className={styles.tableData}>Side</th> 
              <th className={styles.tableData}>Date</th>
              <th className={styles.tableData}>Remove</th>
            </tr>
          </thead>
          <tbody>
            {rfiList.map((rfi, index) => (
              <tr key={rfi.request_number} className={styles.tableRow}>
                <td className={styles.tableData}>{index + 1 }</td>
                <td className={styles.tableData}>{rfi.request_number}</td> 
                <td className={styles.tableData}>{rfi.first_chainage}</td> 
                <td className={styles.tableData}>{rfi.second_chainage}</td> 
                <td className={styles.tableData}>{rfi.side}</td> 
                <td className={styles.tableData}>{rfi.layer}</td> 
                <td className={styles.tableData}>{rfi.date}</td>
                <td onClick={() => handleRemove(rfi.request_number)} className={styles.deleteButton}>X</td>
              </tr> 
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}