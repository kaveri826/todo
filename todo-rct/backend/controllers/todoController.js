const List = require("../models/List");

exports.getTodos = async (req, res) => {
  try {
    const todos = await List.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json({ todos });
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: "Failed to fetch todos" });
  }
};

exports.createTodo = async (req, res) => {
  try {
    const { title, description } = req.body;
    const todo = new List({
      title,
      description: description || "",
      status: "pending",
      user: req.user.id,
    });
    await todo.save();
    res.status(200).json({ todo });
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: "Failed to create todo" });
  }
};

exports.updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    const todo = await List.findOne({ _id: id, user: req.user.id });
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    if (title) todo.title = title;
    if (description) todo.description = description;
    if (status) todo.status = status;

    await todo.save();
    res.status(200).json({ todo });
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: "Failed to update todo" });
  }
};

exports.deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await List.findOneAndDelete({ _id: id, user: req.user.id });
    if (!todo) {
      return res.status(404).json({ message: "Todo not found" });
    }
    res.status(200).json({ message: "Todo deleted" });
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: "Failed to delete todo" });
  }
};