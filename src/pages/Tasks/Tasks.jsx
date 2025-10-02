"use client"

import { useState } from "react"
import { useAppStore } from "../../store/appStore"
import { formatRelativeTime } from "../../utils/helpers"
import { Plus, Search, CheckSquare, Square, Star, Calendar, Flag, MoreVertical, Trash2, Clock, CheckCircle } from "lucide-react"

export default function Tasks() {
  const { tasks, addTask, updateTask, deleteTask, toggleTask } = useAppStore()
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState("all") // all, pending, completed
  const [filterPriority, setFilterPriority] = useState("all") // all, high, medium, low
  const [isCreating, setIsCreating] = useState(false)
  const [newTask, setNewTask] = useState({ title: "", description: "", priority: "medium", dueDate: "" })

  // Mock tasks if none exist
  const mockTasks = [
    {
      id: 1,
      title: "Review project proposal",
      description: "Go through the Q1 project proposal and provide feedback on budget allocation and timeline",
      priority: "high",
      completed: false,
      dueDate: "2024-01-20T09:00:00Z",
      createdAt: "2024-01-15T10:30:00Z",
    },
    {
      id: 2,
      title: "Update documentation",
      description: "Update the API documentation with new endpoints and examples",
      priority: "medium",
      completed: false,
      dueDate: "2024-01-25T17:00:00Z",
      createdAt: "2024-01-14T14:20:00Z",
    },
    {
      id: 3,
      title: "Team meeting preparation",
      description: "Prepare agenda and materials for the weekly team sync",
      priority: "medium",
      completed: true,
      dueDate: "2024-01-16T10:00:00Z",
      createdAt: "2024-01-13T09:15:00Z",
    },
    {
      id: 4,
      title: "Code review",
      description: "Review pull requests from the development team",
      priority: "high",
      completed: false,
      dueDate: "2024-01-18T15:00:00Z",
      createdAt: "2024-01-12T11:45:00Z",
    },
    {
      id: 5,
      title: "Client presentation",
      description: "Prepare slides for the client demo next week",
      priority: "low",
      completed: false,
      dueDate: "2024-01-30T14:00:00Z",
      createdAt: "2024-01-11T16:20:00Z",
    },
  ]

  const displayTasks = tasks.length > 0 ? tasks : mockTasks
  const filteredTasks = displayTasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus =
      filterStatus === "all" ||
      (filterStatus === "pending" && !task.completed) ||
      (filterStatus === "completed" && task.completed)
    const matchesPriority = filterPriority === "all" || task.priority === filterPriority
    return matchesSearch && matchesStatus && matchesPriority
  })

  const handleCreateTask = () => {
    if (newTask.title.trim()) {
      addTask(newTask)
      setNewTask({ title: "", description: "", priority: "medium", dueDate: "" })
      setIsCreating(false)
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/30"
      case "medium":
        return "text-yellow-600 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/30"
      case "low":
        return "text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30"
      default:
        return "text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700"
    }
  }

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case "high":
        return <Flag className="w-3 h-3 text-red-500" />
      case "medium":
        return <Flag className="w-3 h-3 text-yellow-500" />
      case "low":
        return <Flag className="w-3 h-3 text-green-500" />
      default:
        return <Flag className="w-3 h-3 text-gray-400" />
    }
  }

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date()
  }

  const completedTasks = filteredTasks.filter((task) => task.completed).length
  const pendingTasks = filteredTasks.filter((task) => !task.completed).length
  const overdueTasks = filteredTasks.filter((task) => !task.completed && isOverdue(task.dueDate)).length

  return (
    <div className="min-h-screen  p-8 sm:p-12">
      <div className="space-y-6 max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-stone-50">Tasks</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Manage your tasks and stay organized</p>
          </div>
          <button onClick={() => setIsCreating(true)} className="bg-gray-900 dark:bg-stone-50 text-white dark:text-gray-900 px-6 py-3 rounded-2xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center space-x-2">
            <Plus className="w-5 h-5" />
            <span>New Task</span>
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Tasks</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-stone-50">{filteredTasks.length}</p>
              </div>
              <CheckSquare className="w-8 h-8 text-indigo-500" />
            </div>
          </div>
          <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Pending</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-stone-50">{pendingTasks}</p>
              </div>
              <Square className="w-8 h-8 text-amber-500" />
            </div>
          </div>
          <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Completed</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-stone-50">{completedTasks}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </div>
          <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Overdue</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-stone-50">{overdueTasks}</p>
              </div>
              <Flag className="w-8 h-8 text-red-500" />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
          <div className="relative w-full sm:w-auto">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-64 bg-gray-100 dark:bg-neutral-900 text-gray-900 dark:text-stone-50 placeholder-gray-500 dark:placeholder-gray-400 rounded-xl px-4 py-3 pl-10 focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-zinc-600 transition-all duration-200"
            />
          </div>
          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="w-full sm:w-auto bg-gray-100 dark:bg-neutral-900 text-gray-900 dark:text-stone-50 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-zinc-600 transition-all duration-200">
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
            <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)} className="w-full sm:w-auto bg-gray-100 dark:bg-neutral-900 text-gray-900 dark:text-stone-50 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-zinc-600 transition-all duration-200">
              <option value="all">All Priority</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>

        {/* Tasks List */}
        <div className="flex-1 overflow-hidden">
          {filteredTasks.length === 0 ? (
            <div className="flex items-center justify-center h-[calc(100vh-300px)]">
              <div className="text-center space-y-4">
                <CheckSquare className="w-16 h-16 text-gray-400 mx-auto" />
                <h3 className="text-xl font-medium text-gray-900 dark:text-stone-50">No tasks found</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {searchQuery ? "Try adjusting your search terms" : "Create your first task to get started"}
                </p>
                {!searchQuery && (
                  <button onClick={() => setIsCreating(true)} className="bg-gray-900 dark:bg-stone-50 text-white dark:text-gray-900 px-6 py-3 rounded-2xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105">
                    Create Task
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="h-full overflow-y-auto space-y-4">
              {filteredTasks.map((task) => (
                <div
                  key={task.id}
                  className={`bg-white dark:bg-zinc-800 rounded-3xl shadow-xl p-4 hover:shadow-2xl transition-all ${
                    task.completed ? "opacity-75" : ""
                  } ${!task.completed && isOverdue(task.dueDate) ? "border-l-4 border-red-500 pl-3" : ""}`}
                >
                  <div className="flex items-start space-x-4">
                    <button
                      onClick={() => toggleTask(task.id)}
                      className="mt-1 p-1 hover:bg-gray-100 dark:hover:bg-neutral-900 rounded-xl transition-colors"
                    >
                      {task.completed ? (
                        <CheckSquare className="w-6 h-6 text-green-500" />
                      ) : (
                        <Square className="w-6 h-6 text-gray-400 hover:text-indigo-500" />
                      )}
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3
                            className={`font-semibold text-lg text-gray-900 dark:text-stone-50 ${
                              task.completed ? "line-through" : ""
                            }`}
                          >
                            {task.title}
                          </h3>
                          {task.description && (
                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
                              {task.description}
                            </p>
                          )}
                          <div className="flex items-center space-x-4 mt-3 text-xs text-gray-500 dark:text-gray-400">
                            <div className="flex items-center space-x-1">
                              {getPriorityIcon(task.priority)}
                              <span
                                className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}
                              >
                                {task.priority}
                              </span>
                            </div>
                            {task.dueDate && (
                              <div className="flex items-center space-x-1">
                                <Calendar className="w-3 h-3" />
                                <span
                                  className={
                                    !task.completed && isOverdue(task.dueDate)
                                      ? "text-red-600 dark:text-red-400 font-medium"
                                      : ""
                                  }
                                >
                                  Due {formatRelativeTime(task.dueDate)}
                                </span>
                              </div>
                            )}
                            <span>Created {formatRelativeTime(task.createdAt)}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-1 ml-4">
                          <button className="p-2 hover:bg-gray-100 dark:hover:bg-neutral-900 rounded-xl transition-colors">
                            <Star className="w-4 h-4 text-gray-400 hover:text-yellow-500" />
                          </button>
                          <button
                            onClick={() => deleteTask(task.id)}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-neutral-900 rounded-xl transition-colors"
                          >
                            <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-500" />
                          </button>
                          <button className="p-2 hover:bg-gray-100 dark:hover:bg-neutral-900 rounded-xl transition-colors">
                            <MoreVertical className="w-4 h-4 text-gray-400" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Create Task Modal */}
        {isCreating && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white dark:bg-zinc-800 rounded-3xl shadow-2xl w-full max-w-md mx-4">
              <div className="p-6 border-b border-gray-200 dark:border-zinc-700">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-stone-50">Create New Task</h2>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Title</label>
                  <input
                    type="text"
                    value={newTask.title}
                    onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                    placeholder="Enter task title..."
                    className="bg-white dark:bg-zinc-900 text-gray-900 dark:text-stone-50 w-full rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-zinc-600 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Description</label>
                  <textarea
                    value={newTask.description}
                    onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                    placeholder="Enter task description..."
                    rows={3}
                    className="bg-white dark:bg-zinc-900 text-gray-900 dark:text-stone-50 w-full rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-zinc-600 transition-all resize-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Priority</label>
                    <select
                      value={newTask.priority}
                      onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                      className="bg-white dark:bg-zinc-900 text-gray-900 dark:text-stone-50 w-full rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-zinc-600 transition-all"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Due Date</label>
                    <input
                      type="datetime-local"
                      value={newTask.dueDate}
                      onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                      className="bg-white dark:bg-zinc-900 text-gray-900 dark:text-stone-50 w-full rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-gray-300 dark:focus:ring-zinc-600 transition-all"
                    />
                  </div>
                </div>
              </div>
              <div className="p-6 border-t border-gray-200 dark:border-zinc-700 flex justify-end space-x-3">
                <button
                  onClick={() => {
                    setIsCreating(false)
                    setNewTask({ title: "", description: "", priority: "medium", dueDate: "" })
                  }}
                  className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button onClick={handleCreateTask} className="bg-gray-900 dark:bg-stone-50 text-white dark:text-gray-900 px-6 py-3 rounded-2xl hover:bg-gray-800 dark:hover:bg-gray-200 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl">
                  Create Task
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}