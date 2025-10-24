
const TodoData = (props) => {
    const { todoList, deleteTodo } = props;

    // console.log(">>> Check Props: ", todoList);

    // const { name, age, data } = props; 
    // const name = props.name;
    // const age = props.age;
    // const data = props.data; // C2
    const handleClick = (id) => {
       deleteTodo(id);
    }
    return (
        <div className='todo-data'>
            {/* Ghi gọi const thì nó sẽ không cần gọi props.
            <div>My name is {props.name }</div> */}
            {/* <div>My name is {name}</div> */}
            {todoList.map((item, index) => {
                console.log(">>> Check map: ", item, index)
                return (
                    <div className={`todo-item`} key={item.id}>
                        <div>{item.name}</div>
                        <button
                            
                            onClick={() => handleClick(item.id)}
                            style={{ cursor: "pointer" }}
                        >Delete</button>
                    </div>)
            })}
        </div>
    );
}

export default TodoData;