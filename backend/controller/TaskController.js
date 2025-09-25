const Task = require("../model/TaskModel");


/**
 * @swagger
 * /api/task/add:
 *   post:
 *     summary: Add a new task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - taskUser
 *               - taskTitle
 *               - taskDesc
 *               - taskRemindFrom
 *               - taskRemindTo
 *               - taskStatus
 *             properties:
 *               taskUser:
 *                 type: string
 *               taskTitle:
 *                 type: string
 *               taskDesc:
 *                 type: string
 *               taskRemindFrom:
 *                 type: string
 *               taskRemindTo:
 *                 type: string
 *               taskStatus:
 *                 type: string
 *     responses:
 *       201:
 *         description: Task added successfully
 *       400:
 *         description: All fields are required
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
exports.addTask = async(req, res) => {
    try{
        const {taskUser, taskTitle, taskDesc, taskRemindFrom, taskRemindTo, taskStatus} = req.body;

        //validating required fields
        if(!taskUser || !taskTitle || !taskDesc || !taskRemindFrom || !taskRemindTo || !taskStatus){
            return res.status(400).json({message: "All fields are required"});
        }

        //checking request user exists
        if(!req.user || !req.user.id){
            return res.status(401).json({message: "Unauthorized access"});
        }

        //create new task
        const newTask = new Task({UserId: req.user.id,taskUser, taskTitle, taskDesc, taskRemindFrom, taskRemindTo, taskStatus})

        //saved to db
        const savedTask = await newTask.save();

        //success msge
        res.status(201).json({message: "New task added successfully", task: savedTask});

    } catch(error){
        console.error(error);
        res.status(500).json({error: "Internal server errorrr"});
    }
};


/**
 * @swagger
 * /api/task/update/{id}:
 *   put:
 *     summary: Update an existing task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Task ID
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               taskUser:
 *                 type: string
 *               taskTitle:
 *                 type: string
 *               taskDesc:
 *                 type: string
 *               taskRemindFrom:
 *                 type: string
 *               taskRemindTo:
 *                 type: string
 *               taskStatus:
 *                 type: string
 *     responses:
 *       200:
 *         description: Task updated successfully
 *       400:
 *         description: No fields provided for update
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Task not found
 *       500:
 *         description: Internal server error
 */
exports.updateTask = async(req, res) => {
    try {
        const {taskUser, taskTitle, taskDesc, taskRemindFrom, taskRemindTo, taskStatus} = req.body;

        const updatedTask = {};
        if(taskUser) updatedTask.taskUser = taskUser;
        if(taskTitle) updatedTask.taskTitle = taskTitle;
        if(taskDesc) updatedTask.taskDesc = taskDesc;
        if(taskRemindFrom) updatedTask.taskRemindFrom = taskRemindFrom;
        if(taskRemindTo) updatedTask.taskRemindTo = taskRemindTo;
        if(taskStatus) updatedTask.taskStatus = taskStatus;

        // Ensure at least one field is being updated
        if(Object.keys(updatedTask).length === 0){
            return res.status(400).json({error: "At least one field must be provided for update"});
        }

        let task = await Task.findById(req.params.id);
        if(!task) return res.status(404).json({error: "Task not found"});
        // console.log(task);
        if(!task.UserId || task.UserId.toString() !== req.user.id.toString()){
            return res.status(401).json({error: "Unauthorized access"});
        }

        task = await Task.findByIdAndUpdate(req.params.id, {$set: updatedTask}, {new:true});
        res.status(200).json({message: "Task updated successfully", task});

    } catch (error) {
        console.error(error);
        return res.status(500).json({error: "internal server error"});

    }
}


/**
 * @swagger
 * /api/task/delete/{id}:
 *   delete:
 *     summary: Delete a task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Task ID
 *     responses:
 *       200:
 *         description: Task deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Task not found
 *       500:
 *         description: Internal server error
 */
exports.deleteTask = async(req, res) => {
    try {
        let task = await Task.findById(req.params.id);
        if(!task) return res.status(404).json({error: "Task not found"});
        if(!task.UserId || task.UserId.toString() !== req.user.id.toString()){
            return res.status(401).json({error: "Unauthorized access"});
        }
        await Task.findByIdAndDelete(req.params.id);
        res.status(200).json({message: "Task deleted successfully"});
    } catch (error) {
        console.error(error);
        return res.status(500).json({error: "internal server error"});
    }
};


/**
 * @swagger
 * /api/task/fetchall:
 *   get:
 *     summary: Fetch all tasks for the authenticated user
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Tasks fetched successfully (or no tasks found)
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Internal server error
 */
exports.fetchAllTasks = async(req, res) => {
    try {
        const tasks = await Task.find({UserId: req.user.id}).sort({date: -1});
        
        //checking task exists
        if(!tasks || tasks.length == 0 )
            return res.status(404).json({error: "No tasks found"});

        //success msge
        res.status(200).json({message: "Tasks fetched successfully", tasks});


    } catch (error) {
        console.error(error);
        return res.status(500).json({error: "internal server error"});
    }
}
