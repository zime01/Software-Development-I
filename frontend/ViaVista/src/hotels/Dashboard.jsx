import { useEffect, useState } from "react";
import axios from "axios";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Line,
  LineChart,
} from "recharts";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  const [reservationsPerMonth, setReservationsPerMonth] = useState([]);
  const [revenuePerMonth, setRevenuePerMonth] = useState([]);
  const [topHotels, setTopHotels] = useState([]);
  const [starsDistribution, setStarsDistribution] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5028/api/HotelsGetHotelsStats/GetHotelsStats"
        );
        setStats(res.data);
      } catch (err) {
        console.error("Error fetching stats", err);
      }
    };
    fetchStats();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [res1, res2, res3, res4] = await Promise.all([
          axios.get(
            "http://localhost:5028/api/Stats/GetReservationsPerMonth/2025"
          ),
          axios.get("http://localhost:5028/api/Stats/GetRevenuePerMonth/2025"),
          axios.get("http://localhost:5028/api/Stats/GetTopHotels"),
          axios.get("http://localhost:5028/api/Stats/GetStarsDistribution"),
        ]);

        setReservationsPerMonth(res1.data);
        setRevenuePerMonth(res2.data);
        setTopHotels(res3.data);
        setStarsDistribution(res4.data);
      } catch (err) {
        console.error("Error fetching dashboard data", err);
      }
    };

    fetchData();
  }, []);

  if (!stats) return <p>Loading...</p>;

  return (
    <>
      <div className="p-6 grid grid-cols-2 gap-8">
        <div className="bg-white shadow rounded p-4">
          <h2 className="text-xl font-semibold mb-4">Hotels by cities</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={stats.hotelsByCity}
                dataKey="count"
                nameKey="city"
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                label
              >
                {stats.hotelsByCity.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={
                      ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"][index % 4]
                    }
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white shadow rounded p-4">
          <h2 className="text-xl font-semibold mb-4">Overall</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={[
                { name: "Hotels", value: stats.totalHotels },
                { name: "Reservations", value: stats.totalReservations },
              ]}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="p-6 grid grid-cols-2 gap-8">
        {/* 1. Rezervacije po mjesecima */}
        <div className="bg-white shadow rounded p-4">
          <h2 className="text-xl font-semibold mb-4">Reservations per month</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={reservationsPerMonth}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="count" stroke="#8884d8" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* 2. Prihod po mjesecima */}
        <div className="bg-white shadow rounded p-4">
          <h2 className="text-xl font-semibold mb-4">Revenue per month</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenuePerMonth}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="revenue" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* 3. Top 5 hotela */}
        <div className="bg-white shadow rounded p-4">
          <h2 className="text-xl font-semibold mb-4">Top 5 Hotels</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topHotels}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hotel" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#ff7300" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* 4. Distribucija zvjezdica */}
        <div className="bg-white shadow rounded p-4">
          <h2 className="text-xl font-semibold mb-4">
            Hotel Stars Distribution
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={starsDistribution}
                dataKey="count"
                nameKey="stars"
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                label
              >
                {starsDistribution.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={
                      ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"][index % 4]
                    }
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </>
  );
}
