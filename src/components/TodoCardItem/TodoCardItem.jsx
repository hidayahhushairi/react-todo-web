import React from "react";
import { useState } from "react";
import styles from "./TodoCardItem.module.css";
import Inputbox from "../Inputbox";

const TodoCardItem = ({ 
    index, 
    isChecked, 
    text, 
    handleDelete, 
    handleComplete,
    handleEdit,
}) => {

const [isEdit, setIsEdit] = useState(false);

    return (
        <>
            <div className={styles.container}>
                <input type="checkbox"
                onClick={() => handleComplete(index)}
                 value={isChecked}
                />

                {isEdit ? (
                    <Inputbox
                        defaultText={text}
                        addTodoText={(text) => {
                            handleEdit(index, text);
                            setIsEdit(!isEdit);
                        }} 
                    />
                ) : (
                    <div>{text}</div>
                )}

                <div className = {styles.actionButton}>
                    <button onClick={()=>setIsEdit(!isEdit)}>Edit</button>
                    <button onClick={()=>handleDelete(index)}>Delete</button>
                </div>
            </div> 
        </>
    );
};

export default TodoCardItem;    