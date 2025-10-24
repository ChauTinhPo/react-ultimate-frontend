import { useState } from "react";

const TodoNew = (props) => {

    // const valueInput = ""
    const [valueInput, setValueInput] = useState("Phong")
    const { addNewTodo } = props;
    // addNewTodo()
    const handleClick = () => {
        // alert("Click me")
        addNewTodo(valueInput);
        setValueInput("");

        // console.log(">>> check value Input: ", valueInput)
    }
    const handleOnChange = (name) => {
        setValueInput(name)

    }
    return (
        <div className='todo-new'>
            <input type="text" onChange={(event) => handleOnChange(event.target.value)} value={valueInput} />
            <button style={{ cursor: "pointer" }} onClick={handleClick}>Add</button>
            <div>
                My test input is = {valueInput}
            </div>
        </div>

    )
}
export default TodoNew;