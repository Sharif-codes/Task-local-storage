import "./ViewTask.css"
const ViewTask = () => {

    const tasks = []

    for (let index = 1; index <= localStorage.length; index++) {
        tasks.push(JSON.parse(localStorage.getItem(index)))

    }

    console.log(tasks.length);
    const handleDelete = (key) => {
        localStorage.removeItem(key);
        location.reload()
    }

    return (
        <div className="task-View">
            {tasks.length > 0 ?
                tasks?.map(item => (
                    <div>
                        <p>Title: {item?.title}</p>
                        <p>Description: {item?.des}</p>
                        <button onClick={() => handleDelete(item?.keyValue)} >Remove Item</button>
                    </div>
                )): <p>No item!</p>
            }

        </div>
    );
};

export default ViewTask;