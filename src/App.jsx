import { useMemo, useState } from "react";

const initialEmployees = [
  {
    id: 1,
    name: "Rahul Das",
    employeeId: "FARM001",
    department: "Field Operations",
    gender: "Male",
    phone: "9876543210",
    localAddress: "Village Road, Kolkata",
    permanentAddress: "Digha, Purba Medinipur"
  },
  {
    id: 2,
    name: "Priya Sharma",
    employeeId: "FARM002",
    department: "Administration",
    gender: "Female",
    phone: "9876501234",
    localAddress: "Salt Lake, Kolkata",
    permanentAddress: "Howrah, West Bengal"
  },
  {
    id: 3,
    name: "Amit Roy",
    employeeId: "FARM003",
    department: "Maintenance",
    gender: "Male",
    phone: "9123456780",
    localAddress: "New Town, Kolkata",
    permanentAddress: "Barasat, West Bengal"
  }
];

const emptyForm = {
  name: "",
  employeeId: "",
  department: "",
  gender: "",
  phone: "",
  localAddress: "",
  permanentAddress: ""
};

function App() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");

  const departments = ["All", ...new Set(employees.map((employee) => employee.department))];

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const query = search.toLowerCase().trim();
      const matchesSearch =
        employee.name.toLowerCase().includes(query) ||
        employee.employeeId.toLowerCase().includes(query) ||
        employee.department.toLowerCase().includes(query);
      const matchesDepartment =
        departmentFilter === "All" || employee.department === departmentFilter;
      return matchesSearch && matchesDepartment;
    });
  }, [employees, search, departmentFilter]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!/^[0-9]{10}$/.test(form.phone)) {
      setMessage("Please enter a valid 10-digit phone number.");
      return;
    }

    const duplicateId = employees.some(
      (employee) =>
        employee.employeeId.toLowerCase() === form.employeeId.trim().toLowerCase() &&
        employee.id !== editingId
    );

    if (duplicateId) {
      setMessage("This Employee ID already exists. Please use a unique ID.");
      return;
    }

    if (editingId !== null) {
      setEmployees((current) =>
        current.map((employee) =>
          employee.id === editingId ? { ...form, id: editingId } : employee
        )
      );
      setMessage("Employee details updated successfully.");
    } else {
      setEmployees((current) => [
        ...current,
        { ...form, id: Date.now() }
      ]);
      setMessage("Employee added successfully.");
    }

    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  }

  function handleEdit(employee) {
    setForm({
      name: employee.name,
      employeeId: employee.employeeId,
      department: employee.department,
      gender: employee.gender,
      phone: employee.phone,
      localAddress: employee.localAddress,
      permanentAddress: employee.permanentAddress
    });
    setEditingId(employee.id);
    setShowForm(true);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleDelete(id) {
    const employee = employees.find((item) => item.id === id);
    if (window.confirm(`Are you sure you want to delete ${employee?.name}?`)) {
      setEmployees((current) => current.filter((item) => item.id !== id));
      setMessage("Employee deleted successfully.");
    }
  }

  function openAddForm() {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
    setMessage("");
  }

  function cancelForm() {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
    setMessage("");
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">🌱</div>
          <div>
            <h1>Farm Employee Directory</h1>
            <p>Manage your farm team in one place</p>
          </div>
        </div>
        <span className="header-tag">EMPLOYEE MANAGEMENT</span>
      </header>

      <main className="container">
        <section className="welcome">
          <div>
            <p className="eyebrow">DASHBOARD</p>
            <h2>Employee Directory</h2>
            <p className="welcome-copy">Add, view, search and manage employee information.</p>
          </div>
          <button className="primary-button add-main" onClick={openAddForm}>
            <span>＋</span> Add Employee
          </button>
        </section>

        <section className="stats-grid" aria-label="Employee statistics">
          <div className="stat-card">
            <div className="stat-icon green">👥</div>
            <div><p>Total Employees</p><strong>{employees.length}</strong></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon blue">🏢</div>
            <div><p>Departments</p><strong>{new Set(employees.map((e) => e.department)).size}</strong></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon orange">🔎</div>
            <div><p>Showing Results</p><strong>{filteredEmployees.length}</strong></div>
          </div>
        </section>

        {message && <div className="message" role="status">{message}</div>}

        {showForm && (
          <section className="panel form-panel">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{editingId !== null ? "UPDATE RECORD" : "NEW RECORD"}</p>
                <h3>{editingId !== null ? "Edit Employee Details" : "Add New Employee"}</h3>
              </div>
              <button className="close-button" onClick={cancelForm} aria-label="Close form">✕</button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <label>Full Name *
                  <input name="name" value={form.name} onChange={handleChange} placeholder="Enter employee name" required />
                </label>
                <label>Employee ID *
                  <input name="employeeId" value={form.employeeId} onChange={handleChange} placeholder="e.g. FARM004" required />
                </label>
                <label>Department Name *
                  <select name="department" value={form.department} onChange={handleChange} required>
                    <option value="">Select department</option>
                    <option>Field Operations</option>
                    <option>Administration</option>
                    <option>Maintenance</option>
                    <option>Animal Care</option>
                    <option>Finance</option>
                    <option>Harvesting</option>
                    <option>Other</option>
                  </select>
                </label>
                <label>Gender *
                  <select name="gender" value={form.gender} onChange={handleChange} required>
                    <option value="">Select gender</option>
                    <option>Female</option>
                    <option>Male</option>
                    <option>Other</option>
                    <option>Prefer not to say</option>
                  </select>
                </label>
                <label>Phone Number *
                  <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="10-digit phone number" maxLength="10" required />
                </label>
                <label>Local Address *
                  <input name="localAddress" value={form.localAddress} onChange={handleChange} placeholder="Current/local address" required />
                </label>
                <label className="full-width">Permanent Address *
                  <textarea name="permanentAddress" value={form.permanentAddress} onChange={handleChange} placeholder="Enter permanent address" rows="2" required />
                </label>
              </div>
              <div className="form-actions">
                <button type="button" className="secondary-button" onClick={cancelForm}>Cancel</button>
                <button type="submit" className="primary-button">{editingId !== null ? "Save Changes" : "Add Employee"}</button>
              </div>
            </form>
          </section>
        )}

        <section className="panel directory-panel">
          <div className="directory-heading">
            <div>
              <p className="eyebrow">TEAM RECORDS</p>
              <h3>All Employees <span className="count-pill">{filteredEmployees.length}</span></h3>
            </div>
          </div>

          <div className="filters">
            <div className="search-box">
              <span>⌕</span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by name, employee ID or department..."
                aria-label="Search employees"
              />
            </div>
            <select
              className="filter-select"
              value={departmentFilter}
              onChange={(event) => setDepartmentFilter(event.target.value)}
              aria-label="Filter by department"
            >
              <option value="All">All Departments</option>
              {[...new Set(employees.map((employee) => employee.department))].map((department) => (
                <option key={department} value={department}>{department}</option>
              ))}
            </select>
          </div>

          {filteredEmployees.length === 0 ? (
            <div className="empty-state">
              <div>📋</div>
              <h4>No employees found</h4>
              <p>Try changing your search or department filter, or add a new employee.</p>
            </div>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>EMPLOYEE</th>
                    <th>EMPLOYEE ID</th>
                    <th>DEPARTMENT</th>
                    <th>GENDER</th>
                    <th>PHONE NUMBER</th>
                    <th>LOCAL ADDRESS</th>
                    <th>PERMANENT ADDRESS</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEmployees.map((employee) => (
                    <tr key={employee.id}>
                      <td>
                        <div className="employee-cell">
                          <div className="avatar">{employee.name.charAt(0).toUpperCase()}</div>
                          <strong>{employee.name}</strong>
                        </div>
                      </td>
                      <td><span className="id-text">{employee.employeeId}</span></td>
                      <td><span className="department-tag">{employee.department}</span></td>
                      <td>{employee.gender}</td>
                      <td>{employee.phone}</td>
                      <td>{employee.localAddress}</td>
                      <td>{employee.permanentAddress}</td>
                      <td>
                        <div className="actions">
                          <button className="edit-button" onClick={() => handleEdit(employee)} title="Edit employee">✎ Edit</button>
                          <button className="delete-button" onClick={() => handleDelete(employee.id)} title="Delete employee">⌫ Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <div className="table-footer">Showing <strong>{filteredEmployees.length}</strong> of <strong>{employees.length}</strong> employees</div>
        </section>

        <footer>Farm Employee Directory <span>•</span> Built with React useState, Event Handling & Conditional Rendering</footer>
      </main>
    </div>
  );
}

export default App;