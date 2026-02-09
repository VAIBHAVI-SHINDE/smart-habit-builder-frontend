import { useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement);

export default function Dashboard() {
  const [habit, setHabit] = useState("");
  const [habits, setHabits] = useState([]);
  const [streak, setStreak] = useState(0);

  const addHabit = () => {
    if (!habit) return;
    setHabits([...habits, { name: habit, done: false }]);
    setHabit("");
  };

  const toggleDone = (index) => {
    const updated = [...habits];
    updated[index].done = !updated[index].done;
    setHabits(updated);
    setStreak(streak + 1);
  };

  const data = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Progress",
        data: [1, 0, 1, 1, 0, 1, 1],
      },
    ],
  };

  return (
    <div style={styles.container}>
      <h2>Smart Habit Builder</h2>

      <input value={habit} onChange={(e) => setHabit(e.target.value)} placeholder="New Habit" />
      <button onClick={addHabit}>Add Habit</button>

      <h3>Streak: {streak} 🔥</h3>

      {habits.map((h, i) => (
        <div key={i} style={styles.habit}>
          <span>{h.name}</span>
          <input type="checkbox" checked={h.done} onChange={() => toggleDone(i)} />
        </div>
      ))}

      <Line data={data} />
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "50px auto",
    textAlign: "center",
  },
  habit: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px",
  },
};
