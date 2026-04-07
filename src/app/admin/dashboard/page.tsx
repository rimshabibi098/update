import { 
  LayoutDashboard, 
  Coffee, 
  Users, 
  DollarSign, 
  Plus, 
  Settings, 
  LogOut 
} from "lucide-react";

export const metadata = {
  title: "Admin Dashboard | Khan Baba Coffee",
};

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex">
      
      {/* 1. Sidebar (Optional if not in layout) */}
      <aside className="w-64 bg-black border-r border-white/10 hidden md:flex flex-col p-6">
        <h2 className="text-xl font-bold text-yellow-500 mb-10 tracking-tighter">KHAN BABA ADMIN</h2>
        <nav className="space-y-2 flex-1">
          <SidebarLink icon={<LayoutDashboard size={20} />} label="Overview" active />
          <SidebarLink icon={<Coffee size={20} />} label="Menu Items" />
          <SidebarLink icon={<Users size={20} />} label="Customers" />
          <SidebarLink icon={<DollarSign size={20} />} label="Sales" />
        </nav>
        <button className="flex items-center gap-3 text-red-500 hover:bg-red-500/10 p-3 rounded-xl transition-all">
          <LogOut size={20} /> Logout
        </button>
      </aside>

      {/* 2. Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold">Dashboard Overview</h1>
            <p className="text-gray-500">Welcome back, Chief! Here's what's happening today.</p>
          </div>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-2 px-4 rounded-lg flex items-center gap-2 transition-transform active:scale-95">
            <Plus size={20} /> Add New Item
          </button>
        </header>

        {/* 3. Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatCard title="Total Revenue" value="$12,840" growth="+12%" icon={<DollarSign className="text-green-500" />} />
          <StatCard title="Total Orders" value="456" growth="+5%" icon={<Coffee className="text-yellow-500" />} />
          <StatCard title="New Customers" value="89" growth="+18%" icon={<Users className="text-blue-500" />} />
          <SidebarLink icon={<Settings size={20} />} label="Settings" />
        </div>

        {/* 4. Recent Activities / Table */}
        <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
          <div className="p-6 border-b border-white/10 flex justify-between items-center">
            <h3 className="text-xl font-bold">Recent Orders</h3>
            <button className="text-yellow-500 text-sm hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-gray-500 text-sm border-b border-white/5">
                  <th className="p-6 font-medium">Customer</th>
                  <th className="p-6 font-medium">Product</th>
                  <th className="p-6 font-medium">Amount</th>
                  <th className="p-6 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <TableRow name="Ali Khan" item="Caramel Macchiato" price="$5.50" status="Completed" />
                <TableRow name="Sara Ahmed" item="Dark Roast Blend" price="$12.00" status="Processing" />
                <TableRow name="Zain Malik" item="Iced Latte" price="$4.50" status="Completed" />
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

// --- Helper Components ---

function StatCard({ title, value, growth, icon }: any) {
  return (
    <div className="bg-white/5 border border-white/10 p-6 rounded-3xl space-y-3 hover:bg-white/10 transition-colors">
      <div className="flex justify-between items-start">
        <div className="p-3 bg-black rounded-2xl border border-white/10">{icon}</div>
        <span className="text-xs font-bold text-green-500 bg-green-500/10 px-2 py-1 rounded-md">{growth}</span>
      </div>
      <div>
        <p className="text-gray-500 text-sm">{title}</p>
        <h4 className="text-2xl font-bold">{value}</h4>
      </div>
    </div>
  );
}

function SidebarLink({ icon, label, active = false }: any) {
  return (
    <div className={`flex items-center gap-3 p-4 rounded-xl cursor-pointer transition-all ${active ? 'bg-yellow-500 text-black font-bold' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
      {icon} <span>{label}</span>
    </div>
  );
}

function TableRow({ name, item, price, status }: any) {
  return (
    <tr className="hover:bg-white/5 transition-colors">
      <td className="p-6 font-medium">{name}</td>
      <td className="p-6 text-gray-400">{item}</td>
      <td className="p-6 font-bold text-yellow-500">{price}</td>
      <td className="p-6">
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${status === 'Completed' ? 'bg-green-500/10 text-green-500' : 'bg-orange-500/10 text-orange-500'}`}>
          {status}
        </span>
      </td>
    </tr>
  );
}