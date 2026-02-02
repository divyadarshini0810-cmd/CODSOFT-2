from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# Temporary storage (later we can use database)
tasks = []

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/add", methods=["POST"])
def add_task():
    data = request.get_json()
    task = data.get("task")

    if task:
        tasks.append(task)
        return jsonify({"message": "Task added", "tasks": tasks})

    return jsonify({"error": "No task provided"}), 400

@app.route("/tasks")
def get_tasks():
    return jsonify(tasks)

if __name__ == "__main__":
    app.run(debug=True)