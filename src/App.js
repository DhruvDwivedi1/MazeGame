import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Zap, Activity } from 'lucide-react';

// Maze Generator using Recursive Backtracking
class MazeGenerator {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.maze = Array(height).fill(null).map(() => Array(width).fill(1));
  }

  generate() {
    const carve = (x, y) => {
      this.maze[y][x] = 0;
      
      const directions = [[0, -2], [2, 0], [0, 2], [-2, 0]];
      directions.sort(() => Math.random() - 0.5);
      
      for (const [dx, dy] of directions) {
        const nx = x + dx;
        const ny = y + dy;
        
        if (nx > 0 && nx < this.width - 1 && ny > 0 && ny < this.height - 1 && this.maze[ny][nx] === 1) {
          this.maze[y + Math.floor(dy / 2)][x + Math.floor(dx / 2)] = 0;
          carve(nx, ny);
        }
      }
    };
    
    carve(1, 1);
    this.maze[1][1] = 0;
    this.maze[this.height - 2][this.width - 2] = 0;
    
    return this.maze;
  }
}

// A* Algorithm
class AStar {
  constructor(maze) {
    this.maze = maze;
    this.height = maze.length;
    this.width = maze[0].length;
  }

  heuristic(a, b) {
    return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
  }

  getNeighbors(node) {
    const [x, y] = node;
    const neighbors = [];
    const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    
    for (const [dx, dy] of directions) {
      const nx = x + dx;
      const ny = y + dy;
      if (nx >= 0 && nx < this.width && ny >= 0 && ny < this.height && this.maze[ny][nx] === 0) {
        neighbors.push([nx, ny]);
      }
    }
    return neighbors;
  }

  solve(start, goal) {
    const startTime = Date.now();
    const openSet = [[0, start]];
    const cameFrom = new Map();
    const gScore = new Map();
    const fScore = new Map();
    const visited = [];
    
    gScore.set(start.toString(), 0);
    fScore.set(start.toString(), this.heuristic(start, goal));
    
    while (openSet.length > 0) {
      openSet.sort((a, b) => a[0] - b[0]);
      const current = openSet.shift()[1];
      visited.push(current);
      
      if (current[0] === goal[0] && current[1] === goal[1]) {
        const path = this.reconstructPath(cameFrom, current);
        return { path, visited, time: Date.now() - startTime };
      }
      
      for (const neighbor of this.getNeighbors(current)) {
        const tentativeG = gScore.get(current.toString()) + 1;
        const neighborKey = neighbor.toString();
        
        if (!gScore.has(neighborKey) || tentativeG < gScore.get(neighborKey)) {
          cameFrom.set(neighborKey, current);
          gScore.set(neighborKey, tentativeG);
          const f = tentativeG + this.heuristic(neighbor, goal);
          fScore.set(neighborKey, f);
          openSet.push([f, neighbor]);
        }
      }
    }
    
    return { path: [], visited, time: Date.now() - startTime };
  }

  reconstructPath(cameFrom, current) {
    const path = [current];
    let currentKey = current.toString();
    
    while (cameFrom.has(currentKey)) {
      current = cameFrom.get(currentKey);
      path.unshift(current);
      currentKey = current.toString();
    }
    return path;
  }
}

// BFS Algorithm
class BFS {
  constructor(maze) {
    this.maze = maze;
    this.height = maze.length;
    this.width = maze[0].length;
  }

  getNeighbors(node) {
    const [x, y] = node;
    const neighbors = [];
    const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    
    for (const [dx, dy] of directions) {
      const nx = x + dx;
      const ny = y + dy;
      if (nx >= 0 && nx < this.width && ny >= 0 && ny < this.height && this.maze[ny][nx] === 0) {
        neighbors.push([nx, ny]);
      }
    }
    return neighbors;
  }

  solve(start, goal) {
    const startTime = Date.now();
    const queue = [start];
    const cameFrom = new Map();
    const visited = [];
    
    cameFrom.set(start.toString(), null);
    
    while (queue.length > 0) {
      const current = queue.shift();
      visited.push(current);
      
      if (current[0] === goal[0] && current[1] === goal[1]) {
        const path = this.reconstructPath(cameFrom, current);
        return { path, visited, time: Date.now() - startTime };
      }
      
      for (const neighbor of this.getNeighbors(current)) {
        const neighborKey = neighbor.toString();
        if (!cameFrom.has(neighborKey)) {
          cameFrom.set(neighborKey, current);
          queue.push(neighbor);
        }
      }
    }
    
    return { path: [], visited, time: Date.now() - startTime };
  }

  reconstructPath(cameFrom, current) {
    const path = [current];
    let currentKey = current.toString();
    
    while (cameFrom.get(currentKey)) {
      current = cameFrom.get(currentKey);
      path.unshift(current);
      currentKey = current.toString();
    }
    return path;
  }
}

// DFS Algorithm
class DFS {
  constructor(maze) {
    this.maze = maze;
    this.height = maze.length;
    this.width = maze[0].length;
  }

  getNeighbors(node) {
    const [x, y] = node;
    const neighbors = [];
    // DFS explores in a fixed order (prioritizes one direction)
    // This makes it take longer, more exploratory paths
    const directions = [[1, 0], [0, 1], [-1, 0], [0, -1]];
    
    for (const [dx, dy] of directions) {
      const nx = x + dx;
      const ny = y + dy;
      if (nx >= 0 && nx < this.width && ny >= 0 && ny < this.height && this.maze[ny][nx] === 0) {
        neighbors.push([nx, ny]);
      }
    }
    return neighbors;
  }

  solve(start, goal) {
    const startTime = Date.now();
    const stack = [start];
    const cameFrom = new Map();
    const visitedSet = new Set();
    const visited = [];
    
    cameFrom.set(start.toString(), null);
    
    while (stack.length > 0) {
      const current = stack.pop();
      const currentKey = current.toString();
      
      if (visitedSet.has(currentKey)) continue;
      
      visitedSet.add(currentKey);
      visited.push(current);
      
      if (current[0] === goal[0] && current[1] === goal[1]) {
        const path = this.reconstructPath(cameFrom, current);
        return { path, visited, time: Date.now() - startTime };
      }
      
      // Add neighbors in reverse order so DFS explores depth-first
      // This creates more winding, sub-optimal paths
      const neighbors = this.getNeighbors(current);
      for (let i = neighbors.length - 1; i >= 0; i--) {
        const neighbor = neighbors[i];
        const neighborKey = neighbor.toString();
        if (!cameFrom.has(neighborKey)) {
          cameFrom.set(neighborKey, current);
          stack.push(neighbor);
        }
      }
    }
    
    return { path: [], visited, time: Date.now() - startTime };
  }

  reconstructPath(cameFrom, current) {
    const path = [current];
    let currentKey = current.toString();
    
    while (cameFrom.get(currentKey)) {
      current = cameFrom.get(currentKey);
      path.unshift(current);
      currentKey = current.toString();
    }
    return path;
  }
}

// Styles
const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0f172a 0%, #581c87 50%, #0f172a 100%)',
    color: 'white',
    padding: '24px',
    fontFamily: 'system-ui, -apple-system, sans-serif'
  },
  maxWidth: {
    maxWidth: '1400px',
    margin: '0 auto'
  },
  header: {
    textAlign: 'center',
    marginBottom: '32px'
  },
  title: {
    fontSize: '48px',
    fontWeight: 'bold',
    marginBottom: '8px',
    background: 'linear-gradient(90deg, #60a5fa, #a78bfa)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  },
  subtitle: {
    color: '#9ca3af',
    fontSize: '14px'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '24px'
  },
  gridLarge: {
    display: 'grid',
    gridTemplateColumns: '350px 1fr',
    gap: '24px'
  },
  card: {
    background: '#1e293b',
    borderRadius: '8px',
    padding: '24px',
    border: '1px solid #334155'
  },
  cardTitle: {
    fontSize: '20px',
    fontWeight: '600',
    marginBottom: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px'
  },
  label: {
    display: 'block',
    fontSize: '14px',
    fontWeight: '500',
    marginBottom: '8px'
  },
  select: {
    width: '100%',
    background: '#334155',
    border: '1px solid #475569',
    borderRadius: '4px',
    padding: '8px 12px',
    color: 'white',
    fontSize: '14px'
  },
  input: {
    width: '100%',
    accentColor: '#3b82f6'
  },
  buttonGroup: {
    display: 'flex',
    gap: '8px'
  },
  button: {
    flex: 1,
    background: '#2563eb',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    padding: '10px 16px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'background 0.2s'
  },
  buttonPurple: {
    flex: 1,
    background: '#7c3aed',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    padding: '10px 16px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    fontSize: '14px',
    fontWeight: '500'
  },
  buttonDisabled: {
    background: '#475569',
    cursor: 'not-allowed'
  },
  resultRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '14px',
    marginBottom: '8px'
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '14px',
    marginBottom: '8px'
  },
  colorBox: {
    width: '16px',
    height: '16px',
    borderRadius: '2px'
  },
  mazeContainer: {
    display: 'flex',
    justifyContent: 'center'
  }
};

// Main Component
export default function MazePathfinding() {
  const [maze, setMaze] = useState([]);
  const [algorithm, setAlgorithm] = useState('astar');
  const [mazeSize, setMazeSize] = useState(21);
  const [isAnimating, setIsAnimating] = useState(false);
  const [visitedCells, setVisitedCells] = useState([]);
  const [pathCells, setPathCells] = useState([]);
  const [results, setResults] = useState(null);
  const [comparisonResults, setComparisonResults] = useState(null);
  const [animationSpeed, setAnimationSpeed] = useState(20);

  const start = [1, 1];
  const goal = [mazeSize - 2, mazeSize - 2];

  useEffect(() => {
    generateNewMaze();
  }, [mazeSize]);

  const generateNewMaze = () => {
    const generator = new MazeGenerator(mazeSize, mazeSize);
    const newMaze = generator.generate();
    setMaze(newMaze);
    setVisitedCells([]);
    setPathCells([]);
    setResults(null);
    setComparisonResults(null);
  };

  const compareAllAlgorithms = () => {
    if (isAnimating) return;
    
    const algorithms = [
      { name: 'A*', solver: new AStar(maze) },
      { name: 'BFS', solver: new BFS(maze) },
      { name: 'DFS', solver: new DFS(maze) }
    ];
    
    const comparison = algorithms.map(({ name, solver }) => {
      const result = solver.solve(start, goal);
      return {
        name,
        pathLength: result.path.length,
        nodesExplored: result.visited.length,
        time: result.time.toFixed(2)
      };
    });
    
    setComparisonResults(comparison);
    setResults(null);
  };

  const runAlgorithm = async () => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setVisitedCells([]);
    setPathCells([]);
    
    let solver;
    switch (algorithm) {
      case 'astar':
        solver = new AStar(maze);
        break;
      case 'bfs':
        solver = new BFS(maze);
        break;
      case 'dfs':
        solver = new DFS(maze);
        break;
      default:
        solver = new AStar(maze);
    }
    
    const result = solver.solve(start, goal);
    
    for (let i = 0; i < result.visited.length; i++) {
      setVisitedCells(prev => [...prev, result.visited[i]]);
      await new Promise(resolve => setTimeout(resolve, animationSpeed));
    }
    
    for (let i = 0; i < result.path.length; i++) {
      setPathCells(prev => [...prev, result.path[i]]);
      await new Promise(resolve => setTimeout(resolve, animationSpeed * 2));
    }
    
    setResults({
      algorithm: algorithm.toUpperCase(),
      pathLength: result.path.length,
      nodesExplored: result.visited.length,
      time: result.time
    });
    
    setIsAnimating(false);
  };

  const getCellColor = (x, y) => {
    if (x === start[0] && y === start[1]) return '#10b981';
    if (x === goal[0] && y === goal[1]) return '#ef4444';
    
    const isPath = pathCells.some(cell => cell[0] === x && cell[1] === y);
    if (isPath) return '#3b82f6';
    
    const isVisited = visitedCells.some(cell => cell[0] === x && cell[1] === y);
    if (isVisited) return '#fbbf24';
    
    return maze[y][x] === 1 ? '#1f2937' : '#ffffff';
  };

  const cellSize = Math.floor(Math.min(600, window.innerWidth - 100) / mazeSize);

  return (
    <div style={styles.container}>
      <div style={styles.maxWidth}>
        <div style={styles.header}>
          <h1 style={styles.title}>AI Maze Pathfinding</h1>
        </div>

        <div style={window.innerWidth > 1024 ? styles.gridLarge : styles.grid}>
          {/* Controls */}
          <div>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>
                <Activity size={20} />
                Controls
              </h3>

              <div style={{ marginBottom: '16px' }}>
                <label style={styles.label}>Algorithm</label>
                <select
                  value={algorithm}
                  onChange={(e) => setAlgorithm(e.target.value)}
                  disabled={isAnimating}
                  style={styles.select}
                >
                  <option value="astar">A* (Best)</option>
                  <option value="bfs">BFS (Optimal)</option>
                  <option value="dfs">DFS (Fast)</option>
                </select>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={styles.label}>Maze Size: {mazeSize}x{mazeSize}</label>
                <input
                  type="range"
                  min="11"
                  max="41"
                  step="2"
                  value={mazeSize}
                  onChange={(e) => setMazeSize(parseInt(e.target.value))}
                  disabled={isAnimating}
                  style={styles.input}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={styles.label}>Animation Speed: {animationSpeed}ms</label>
                <input
                  type="range"
                  min="1"
                  max="50"
                  value={animationSpeed}
                  onChange={(e) => setAnimationSpeed(parseInt(e.target.value))}
                  style={styles.input}
                />
              </div>

              <div style={styles.buttonGroup}>
                <button
                  onClick={runAlgorithm}
                  disabled={isAnimating}
                  style={{...styles.button, ...(isAnimating ? styles.buttonDisabled : {})}}
                >
                  {isAnimating ? <Pause size={16} /> : <Play size={16} />}
                  {isAnimating ? 'Running...' : 'Start'}
                </button>
                <button
                  onClick={generateNewMaze}
                  disabled={isAnimating}
                  style={{...styles.buttonPurple, ...(isAnimating ? styles.buttonDisabled : {})}}
                >
                  <RotateCcw size={16} />
                  New Maze
                </button>
              </div>
              
              <button
                onClick={compareAllAlgorithms}
                disabled={isAnimating}
                style={{...styles.button, background: '#059669', marginTop: '8px', width: '100%'}}
              >
                <Zap size={16} />
                Compare All Algorithms
              </button>
            </div>

            {results && (
              <div style={{...styles.card, marginTop: '16px'}}>
                <h3 style={styles.cardTitle}>
                  <Zap size={20} />
                  Results
                </h3>
                <div style={styles.resultRow}>
                  <span style={{ color: '#9ca3af' }}>Algorithm:</span>
                  <span style={{ fontWeight: '600' }}>{results.algorithm}</span>
                </div>
                <div style={styles.resultRow}>
                  <span style={{ color: '#9ca3af' }}>Path Length:</span>
                  <span style={{ fontWeight: '600', color: '#60a5fa' }}>{results.pathLength}</span>
                </div>
                <div style={styles.resultRow}>
                  <span style={{ color: '#9ca3af' }}>Nodes Explored:</span>
                  <span style={{ fontWeight: '600', color: '#fbbf24' }}>{results.nodesExplored}</span>
                </div>
                <div style={styles.resultRow}>
                  <span style={{ color: '#9ca3af' }}>Time:</span>
                  <span style={{ fontWeight: '600', color: '#10b981' }}>{results.time}ms</span>
                </div>
              </div>
            )}

            {comparisonResults && (
              <div style={{...styles.card, marginTop: '16px'}}>
                <h3 style={styles.cardTitle}>
                  <Activity size={20} />
                  Algorithm Comparison
                </h3>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', fontSize: '12px', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid #475569' }}>
                        <th style={{ padding: '8px', textAlign: 'left' }}>Algorithm</th>
                        <th style={{ padding: '8px', textAlign: 'right' }}>Path</th>
                        <th style={{ padding: '8px', textAlign: 'right' }}>Explored</th>
                        <th style={{ padding: '8px', textAlign: 'right' }}>Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonResults.map((result, idx) => (
                        <tr key={idx} style={{ borderBottom: '1px solid #334155' }}>
                          <td style={{ padding: '8px', fontWeight: '600' }}>{result.name}</td>
                          <td style={{ padding: '8px', textAlign: 'right', color: '#60a5fa' }}>{result.pathLength}</td>
                          <td style={{ padding: '8px', textAlign: 'right', color: '#fbbf24' }}>{result.nodesExplored}</td>
                          <td style={{ padding: '8px', textAlign: 'right', color: '#10b981' }}>{result.time}ms</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div style={{ marginTop: '12px', padding: '8px', background: '#334155', borderRadius: '4px', fontSize: '12px' }}>
                  <strong>💡 Key Differences:</strong>
                  <ul style={{ marginTop: '8px', marginLeft: '16px', lineHeight: '1.6' }}>
                    <li><strong>A*</strong> finds optimal path efficiently using heuristics</li>
                    <li><strong>BFS</strong> guarantees shortest path but explores more</li>
                    <li><strong>DFS</strong> explores deeply, often finds longer paths</li>
                  </ul>
                </div>
              </div>
            )}

            <div style={{...styles.card, marginTop: '16px'}}>
              <h3 style={styles.cardTitle}>Legend</h3>
              <div style={styles.legendItem}>
                <div style={{...styles.colorBox, background: '#10b981'}}></div>
                <span>Start</span>
              </div>
              <div style={styles.legendItem}>
                <div style={{...styles.colorBox, background: '#ef4444'}}></div>
                <span>Goal</span>
              </div>
              <div style={styles.legendItem}>
                <div style={{...styles.colorBox, background: '#fbbf24'}}></div>
                <span>Explored</span>
              </div>
              <div style={styles.legendItem}>
                <div style={{...styles.colorBox, background: '#3b82f6'}}></div>
                <span>Solution Path</span>
              </div>
              <div style={styles.legendItem}>
                <div style={{...styles.colorBox, background: '#1f2937'}}></div>
                <span>Wall</span>
              </div>
            </div>
          </div>

          {/* Maze */}
          <div style={styles.card}>
            <div style={styles.mazeContainer}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: `repeat(${mazeSize}, ${cellSize}px)`,
                  gap: '1px',
                  backgroundColor: '#374151',
                  border: '2px solid #475569'
                }}
              >
                {maze.map((row, y) =>
                  row.map((cell, x) => (
                    <div
                      key={`${x}-${y}`}
                      style={{
                        width: `${cellSize}px`,
                        height: `${cellSize}px`,
                        backgroundColor: getCellColor(x, y),
                        transition: 'background-color 0.3s'
                      }}
                    />
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}