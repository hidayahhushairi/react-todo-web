import React from "react";
import { useState } from "react";
import styles from "./TodoListContainer.module.css";
import TodoCardItem from "../TodoCardItem/TodoCardItem";

const TodoListContainer = ({todoList, handleDelete, handleComplete, handleEdit}) => { 
    return (
    <div className={styles.container}>
       {todoList?.map((item, index) => (
            <TodoCardItem
                key={index}
                index={index} 
                text={item.value}
                isChecked={item.isChecked}
                handleDelete={handleDelete}
                handleComplete={handleComplete}
                handleEdit={handleEdit} 
            />
        ))}
    </div>
    );
};

export default TodoListContainer;   