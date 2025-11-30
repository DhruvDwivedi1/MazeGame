# 🤖 MazeGame — AI Maze Pathfinding Visualizer

A fully interactive **maze generator + pathfinding visualizer** built with **React**.

This project visualizes **maze generation** (recursive backtracking) and multiple **pathfinding algorithms** ($\text{A*}$, $\text{BFS}$, $\text{DFS}$) step-by-step. The application includes controls for speed, maze size, and algorithm comparison.

---

## 🔗 Quick Links

* **Live Demo:** [https://maze-game-gamma-virid.vercel.app/](https://maze-game-gamma-virid.vercel.app/)
* **Repository:** `https://github.com/DhruvDwivedi1/MazeGame`

---

## ✨ Features & Overview

This application generates a maze using the **recursive backtracking** algorithm and visualizes the process of pathfinding from a starting point (top-left) to the target (bottom-right).

### Algorithms Visualized
| Algorithm | Type | Key Characteristic | Guarantees Shortest Path? |
| :--- | :--- | :--- | :--- |
| **A\*** | Heuristic Search | Uses **Manhattan distance** heuristic with a **priority queue** to find the most optimal path efficiently. | Yes |
| **BFS** | Graph Traversal | **Breadth-First Search** explores neighbors layer by layer using a **queue**. | Yes (on unweighted grids) |
| **DFS** | Graph Traversal | **Depth-First Search** explores as deeply as possible along one branch using a **stack**. | No (exploratory) |

### Key Features
* **Step-by-Step Visualization:** Animates the discovery of **visited nodes** and the animation of the **final path**.
* **Algorithm Comparison:** Provides metrics such as **path length**, **nodes explored**, and **execution time**.
* **Adjustable Controls:**
    * **Maze Size:** Choose an odd number between 11 and 41.
    * **Animation Speed:** Adjustable in milliseconds.
* **Clean UI:** Interactive visual legend and a dark-mode user interface (using `lucide-react` icons).

---

## 🧠 How Algorithms Work (Summary)

### $\text{A*}$ (A-Star)
* Uses **Manhattan distance** as its heuristic.
* Employs a **priority queue** (`openSet`).
* Tracks $\text{gScore}$ (cost from start), $\text{fScore}$ (estimated total cost), and $\text{cameFrom}$ (parent node).

### $\text{BFS}$ (Breadth-First Search)
* Uses a **queue** for node management.
* Explores nodes evenly, guaranteeing the **shortest path** for unweighted graphs like a standard maze grid.

### $\text{DFS}$ (Depth-First Search)
* Uses a **stack** for node management.
* Explores deeply, finding a path quickly but potentially one that is **suboptimal** in length.
* Highly useful for comparing **visited nodes** and **execution time** against the optimal algorithms.

---

## 📁 Files of Interest

The main logic is contained within the `src/` directory.

* `src/App.js`: The main React component containing the UI, core logic, and the implementation classes for `MazeGenerator`, `AStar`, `BFS`, and `DFS`.
* `src/index.js`: The React application entry point.
* `public/`: Static HTML and assets.
* `package.json`: Project scripts and dependency list.

---

## 🛠️ Installation & Run (Local)

To run this project on your local machine, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/DhruvDwivedi1/MazeGame.git](https://github.com/DhruvDwivedi1/MazeGame.git)
    cd MazeGame
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the development server:**
    ```bash
    npm start
    ```

4.  **Open in your browser:**
    The application will automatically open at `http://localhost:3000`.

### Build for Production
```bash
npm run build
```
