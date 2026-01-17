import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Pencil, Trash2, Users, X } from 'lucide-react';

const API_URL = "http://localhost:5000/api/employees";

function App() {
  const [employees, setEmployees] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', department: '', position: '' });

  useEffect(() => { fetchEmployees(); }, []);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get(API_URL);
      setEmployees(res.data);
    } catch (err) { console.error("Error fetching data", err); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`${API_URL}/${editId}`, form);
      } else {
        await axios.post(API_URL, form);
      }
      closeModal();
      fetchEmployees();
    } catch (err) { alert("Error saving employee"); }
  };

  const startEdit = (emp) => {
    setForm(emp);
    setEditId(emp._id);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditId(null);
    setForm({ name: '', email: '', department: '', position: '' });
  };

  const deleteEmployee = async (id) => {
    if (window.confirm("Are you sure?")) {
      await axios.delete(`${API_URL}/${id}`);
      fetchEmployees();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-12">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        
        {/* Table Header */}
        <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-slate-100 rounded-lg"><Users className="text-slate-800" /></div>
            <h1 className="text-xl font-bold text-slate-800">Employee Management</h1>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-[#0f172a] hover:bg-slate-800 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 transition-all"
          >
            <Plus size={18} /> Add Employee
          </button>
        </div>

        {/* Table Body */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-gray-400 text-xs uppercase tracking-widest border-b border-gray-100">
                <th className="px-6 py-4 font-semibold">Name</th>
                <th className="px-6 py-4 font-semibold">Email</th>
                <th className="px-6 py-4 font-semibold">Department</th>
                <th className="px-6 py-4 font-semibold">Position</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 text-sm">
              {employees.map((emp) => (
                <tr key={emp._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-900">{emp.name}</td>
                  <td className="px-6 py-4 text-gray-500">{emp.email}</td>
                  <td className="px-6 py-4 text-gray-500">{emp.department}</td>
                  <td className="px-6 py-4 text-gray-500">{emp.position}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => startEdit(emp)} className="p-2 text-gray-400 hover:text-blue-600 border rounded-md transition-all"><Pencil size={16}/></button>
                      <button onClick={() => deleteEmployee(emp._id)} className="p-2 text-gray-400 hover:text-red-600 border rounded-md transition-all"><Trash2 size={16}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-xl font-bold">{editId ? 'Update' : 'Add'} Employee</h2>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-600"><X size={20}/></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <input className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-slate-800 outline-none transition-all" placeholder="Full Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
              <input className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-slate-800 outline-none transition-all" type="email" placeholder="Email Address" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
              <input className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-slate-800 outline-none transition-all" placeholder="Department (e.g. HR, IT)" value={form.department} onChange={e => setForm({...form, department: e.target.value})} required />
              <input className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-slate-800 outline-none transition-all" placeholder="Position (e.g. Manager)" value={form.position} onChange={e => setForm({...form, position: e.target.value})} required />
              <div className="flex gap-3 justify-end mt-6">
                <button type="button" onClick={closeModal} className="px-4 py-2 text-gray-500 font-medium">Cancel</button>
                <button type="submit" className="bg-slate-900 text-white px-8 py-2 rounded-lg font-medium hover:bg-slate-800 transition-all">
                  {editId ? 'Update Details' : 'Save Employee'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;