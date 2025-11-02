import React, { useState } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, Package, DollarSign, ShoppingCart } from "lucide-react";

const SalesDashboard = () => {
  const [activeView, setActiveView] = useState("overview");

  // Sales data by product
  const productSales = [
    { product: "Apples", quantity: 450, revenue: 1350, unitPrice: 3 },
    { product: "Bananas", quantity: 680, revenue: 1020, unitPrice: 1.5 },
    { product: "Oranges", quantity: 320, revenue: 960, unitPrice: 3 },
    { product: "Tomatoes", quantity: 290, revenue: 1160, unitPrice: 4 },
    { product: "Potatoes", quantity: 520, revenue: 1040, unitPrice: 2 },
    { product: "Carrots", quantity: 380, revenue: 760, unitPrice: 2 },
    { product: "Lettuce", quantity: 210, revenue: 735, unitPrice: 3.5 },
    { product: "Milk", quantity: 340, revenue: 1360, unitPrice: 4 },
    { product: "Bread", quantity: 550, revenue: 1375, unitPrice: 2.5 },
    { product: "Eggs", quantity: 420, revenue: 1680, unitPrice: 4 },
  ];

  // Monthly sales trend
  const monthlySales = [
    { month: "Jan", sales: 8500 },
    { month: "Feb", sales: 9200 },
    { month: "Mar", sales: 8800 },
    { month: "Apr", sales: 10200 },
    { month: "May", sales: 11500 },
    { month: "Jun", sales: 11440 },
  ];

  // Category breakdown
  const categoryData = [
    { name: "Fruits", value: 3330, percentage: 29.1 },
    { name: "Vegetables", value: 2960, percentage: 25.8 },
    { name: "Dairy", value: 3040, percentage: 26.5 },
    { name: "Bakery", value: 2110, percentage: 18.4 },
  ];

  const COLORS = ["#4F46E5", "#10B981", "#F59E0B", "#EF4444"];

  const totalRevenue = productSales.reduce(
    (sum, item) => sum + item.revenue,
    0
  );
  const totalQuantity = productSales.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
  const avgPrice = totalRevenue / totalQuantity;

  return (
    <div className="min-vh-100 p-4">
      <div className="container-fluid">
        {/* Header */}
        <div className="mb-4">
          <h1 className="display-4 fw-bold mb-2">Market Sales Dashboard</h1>
          <p className="text-muted">
            Comprehensive sales analytics and performance metrics
          </p>
        </div>

        {/* Stats Cards */}
        <div className="row g-4 mb-4">
          <div className="col-12 col-md-6 col-lg-3">
            <div className="stats-card card-gradient-primary">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <DollarSign className="icon" />
                <span className="text-white-50">+12.5%</span>
              </div>
              <div className="h2 mb-1">${totalRevenue.toLocaleString()}</div>
              <div className="text-white-50">Total Revenue</div>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-3">
            <div className="stats-card card-gradient-success">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <ShoppingCart className="icon" />
                <span className="text-white-50">+8.3%</span>
              </div>
              <div className="h2 mb-1">{totalQuantity.toLocaleString()}</div>
              <div className="text-white-50">Units Sold</div>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-3">
            <div className="stats-card card-gradient-warning">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <Package className="icon" />
                <span className="text-white-50">10 Items</span>
              </div>
              <div className="h2 mb-1">${avgPrice.toFixed(2)}</div>
              <div className="text-white-50">Avg Unit Price</div>
            </div>
          </div>

          <div className="col-12 col-md-6 col-lg-3">
            <div className="stats-card card-gradient-danger">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <TrendingUp className="icon" />
                <span className="text-white-50">+15.2%</span>
              </div>
              <div className="h2 mb-1">$11,440</div>
              <div className="text-white-50">June Sales</div>
            </div>
          </div>
        </div>

        {/* View Tabs */}
        <ul className="nav nav-tabs mb-4">
          {["overview", "products", "trends"].map((view) => (
            <li className="nav-item" key={view}>
              <button
                onClick={() => setActiveView(view)}
                className={`nav-link ${activeView === view ? "active" : ""}`}
              >
                {view.charAt(0).toUpperCase() + view.slice(1)}
              </button>
            </li>
          ))}
        </ul>

        {/* Charts Section */}
        {activeView === "overview" && (
          <div className="row g-4 mb-4">
            <div className="col-12 col-lg-6">
              <div className="chart-container">
                <h3 className="h4 mb-4">Sales by Category</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percentage }) => `${name} ${percentage}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <div className="chart-container">
                <h3 className="h4 mb-4">Top 5 Products by Revenue</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={productSales.slice(0, 5)}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#495057" />
                    <XAxis dataKey="product" stroke="#adb5bd" />
                    <YAxis stroke="#adb5bd" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#343a40",
                        border: "none",
                        borderRadius: "8px",
                      }}
                    />
                    <Bar
                      dataKey="revenue"
                      fill="#4361ee"
                      radius={[8, 8, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {activeView === "trends" && (
          <div className="chart-container mb-4">
            <h3 className="h4 mb-4">Monthly Sales Trend</h3>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={monthlySales}>
                <CartesianGrid strokeDasharray="3 3" stroke="#495057" />
                <XAxis dataKey="month" stroke="#adb5bd" />
                <YAxis stroke="#adb5bd" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#343a40",
                    border: "none",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="sales"
                  stroke="#4361ee"
                  strokeWidth={3}
                  dot={{ fill: "#4361ee", r: 6 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Product Sales Table */}
        <div className="chart-container mb-4">
          <h3 className="h4 mb-4">Product Sales Details</h3>
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Product</th>
                  <th className="text-end">Quantity</th>
                  <th className="text-end">Unit Price</th>
                  <th className="text-end">Total Revenue</th>
                  <th className="text-end">% of Total</th>
                </tr>
              </thead>
              <tbody>
                {productSales.map((item, index) => (
                  <tr key={index}>
                    <td className="fw-medium">{item.product}</td>
                    <td className="text-end">{item.quantity}</td>
                    <td className="text-end">${item.unitPrice.toFixed(2)}</td>
                    <td className="text-end fw-semibold text-success">
                      ${item.revenue.toLocaleString()}
                    </td>
                    <td className="text-end text-muted">
                      {((item.revenue / totalRevenue) * 100).toFixed(1)}%
                    </td>
                  </tr>
                ))}
                <tr className="table-active fw-bold">
                  <td>TOTAL</td>
                  <td className="text-end">{totalQuantity}</td>
                  <td className="text-end">-</td>
                  <td className="text-end text-success">
                    ${totalRevenue.toLocaleString()}
                  </td>
                  <td className="text-end">100%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Category Summary Table */}
        <div className="chart-container">
          <h3 className="h4 mb-4">Category Summary</h3>
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>Category</th>
                  <th className="text-end">Total Sales</th>
                  <th className="text-end">Percentage</th>
                  <th>Visual</th>
                </tr>
              </thead>
              <tbody>
                {categoryData.map((item, index) => (
                  <tr key={index}>
                    <td className="fw-medium">{item.name}</td>
                    <td className="text-end fw-semibold text-success">
                      ${item.value.toLocaleString()}
                    </td>
                    <td className="text-end">{item.percentage}%</td>
                    <td className="w-25">
                      <div className="progress">
                        <div
                          className="progress-bar"
                          style={{
                            width: `${item.percentage}%`,
                            backgroundColor: COLORS[index],
                          }}
                          role="progressbar"
                          aria-valuenow={item.percentage}
                          aria-valuemin="0"
                          aria-valuemax="100"
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SalesDashboard;
