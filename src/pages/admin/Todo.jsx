import Addtodo from '../../components/forms/todo/Addtodo';
import Deletetodo from '../../components/forms/todo/Deletetodo';
import PostList from '../../components/datatables/Todolist';
import Updatetodo from '../../components/forms/todo/Updatetodo';

function Todo() {
  return (
    <div className="App todolist">

      <PostList />
      <Addtodo />
      <Updatetodo />
      <Deletetodo />

    </div>
  );
}

export default Todo;