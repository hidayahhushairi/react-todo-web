import { useState } from "react";
import styles from "./App.module.css";
import Inputbox from "./components/Inputbox"; 
import TodoListContainer from "./components/TodoListContainer/TodoListContainer";
import Header from "./components/Header";

function App() {

  const [todoList, setTodoList] = useState([]); 

  const addTodoText = (text) => { 
    setTodoList((prev) => [...prev, { value: text.trim(), isChecked : false }]);  
  };

  const handleEdit = (index, text) => {
  const updatedList = todoList.map((item, i) =>
    index === i
      ? { value: text.trim(), isChecked: item.isChecked }
      : item
  );
  setTodoList(updatedList);
};

  const handleDelete = (index) => {
    let currentList = todoList;
    setTodoList(currentList.filter((item, i) => index != i));  
  };

  const handleComplete = (index) => {
     let currentList = todoList;
     currentList[index].isChecked = !currentList[index].isChecked;
    
     setTodoList(currentList);  
  };

  return(  
    <div className={styles.container}>
      <Header titleText={"React ToDo App"} color={"blue"} />
      <Inputbox setTodoList={setTodoList} addTodoText={addTodoText} />
      <TodoListContainer todoList={todoList}
       handleDelete={handleDelete}
       handleComplete={handleComplete}
       handleEdit={handleEdit}
      /> 
    </div>
  );
}

export default App;
