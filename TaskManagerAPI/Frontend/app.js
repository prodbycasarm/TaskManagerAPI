angular.module('taskApp', [])
    .controller('TaskController', function ($scope, $http) {
        const apiUrl = 'https://localhost:7023/api/tasks';  // Your backend API URL

        $scope.tasks = [];            // Holds list of tasks
        $scope.newTaskTitle = '';     // Holds new task input value

        // Loads tasks from backend API
        $scope.loadTasks = function () {
            $http.get(apiUrl).then(response => {
                $scope.tasks = response.data;  // Save response tasks to scope
            });
        };

        // Adds a new task by sending POST to API
        $scope.addTask = function () {
            if (!$scope.newTaskTitle) return;  // Don't add empty tasks

            $http.post(apiUrl, { title: $scope.newTaskTitle, isCompleted: false })
                .then(() => {
                    $scope.newTaskTitle = '';  // Clear input
                    $scope.loadTasks();        // Reload tasks list from API
                });
        };

        // Updates a task (toggle completed) by sending PUT to API
        $scope.updateTask = function (task) {
            $http.put(`${apiUrl}/${task.id}`, task);
        };

        // Deletes a task by sending DELETE to API
        $scope.deleteTask = function (id) {
            $http.delete(`${apiUrl}/${id}`).then(() => {
                $scope.loadTasks();  // Reload tasks list after delete
            });
        };

        // Load tasks immediately when controller loads
        $scope.loadTasks();
    });
