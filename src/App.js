import { useEffect, useState } from "react";


function App() {
  const [data, setData] = useState({});
  const [list, setList] = useState([]);
  const [isEdit, setIsEdit] = useState(false);
  //const [editedText, setEditedText] = useState([]);
  const [daily_task, setDailyTask] = useState([]);
  

  const handleUpdate = (id)=>{
    console.log("id",id);
    
     const currentData = list.map((item)=> item.id === id ? { ...item, value: data.value} : item);
    console.log("current data", currentData);
    setList(currentData);
    setData({id:"", value:""});
    setIsEdit(false);
  }


  const handleAdd = () => {
    var obj = {
      "id":list.length +1,
      "value":data.value
    }
    setList([...list, obj]);
    setData({
      id:"",
      value:""
    });


  }

  const handleEdit = (id) => {
    console.log("id",id);
    
    const editedText = list.find((item)=> item.id === id)
    console.log("editedText", editedText);
    
    setData(editedText);
    setIsEdit(true);

  }

  


  const handleDelete = (id) => {
    const deleted =list.filter((todo) => todo.id !== id);
    setList(deleted);
  }

  const handleDailyTasks = () => {
    const daily_task = ['execise', 'reading'];
    setDailyTask(daily_task);
    console.log(daily_task);
  }

  return (
    <div className="App" id="App">
      <input type="text" id="myInput" name="todo" value={data.value} onChange={(e) => setData({
        id: data?.id ? data?.id : "",
        value: e.target.value
      })} />
      <button onClick={() => (isEdit ? handleUpdate(data.id) : handleAdd())}>{isEdit ? "Update" : "Add"}</button>
      <button onClick={handleDailyTasks}>daily tasks</button>

      <div>
        <ul>
          {
            list.map((data) => (
              <li key={data.id} >
                {/* {data.id} */}
                {data.value}
                
                <button onClick={() => handleEdit(data.id)}>edit</button>
                <button onClick={() => handleDelete(data.id)}>delete</button>
              </li>

            ))
          }
        </ul>
      </div>


      <div>
        <ul>
          {

            daily_task.map((value) => (
              <li>{value}</li>
            ))
          }
        </ul>

      </div>
    </div>

  );
}

export default App;
