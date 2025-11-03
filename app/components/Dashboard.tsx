'use client'

import { useState } from 'react'
import {
  LayoutDashboard,
  User,
  Settings,
  CreditCard,
  FileText,
  Bell,
  LogOut,
  Menu,
  X,
  TrendingUp,
  ShoppingCart,
  Calendar,
  Download
} from 'lucide-react'

interface DashboardProps {
  onLogout: () => void
  userEmail: string
}

export default function Dashboard({ onLogout, userEmail }: DashboardProps) {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'profile', label: 'Profil', icon: User },
    { id: 'orders', label: 'Pesanan', icon: ShoppingCart },
    { id: 'billing', label: 'Pembayaran', icon: CreditCard },
    { id: 'documents', label: 'Dokumen', icon: FileText },
    { id: 'settings', label: 'Pengaturan', icon: Settings },
  ]

  const stats = [
    { label: 'Total Pesanan', value: '24', icon: ShoppingCart, color: 'bg-blue-500' },
    { label: 'Aktif', value: '12', icon: TrendingUp, color: 'bg-green-500' },
    { label: 'Selesai', value: '8', icon: Calendar, color: 'bg-purple-500' },
    { label: 'Pending', value: '4', icon: Bell, color: 'bg-yellow-500' },
  ]

  const recentActivities = [
    { title: 'Pesanan #1234 selesai', date: '2 jam yang lalu', type: 'success' },
    { title: 'Pembayaran diterima', date: '5 jam yang lalu', type: 'info' },
    { title: 'Profil diperbarui', date: '1 hari yang lalu', type: 'warning' },
    { title: 'Dokumen diunduh', date: '2 hari yang lalu', type: 'info' },
  ]

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white rounded-lg shadow p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-600 text-sm">{stat.label}</p>
                      <p className="text-3xl font-bold text-gray-800 mt-2">{stat.value}</p>
                    </div>
                    <div className={`${stat.color} p-3 rounded-lg`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Aktivitas Terkini</h3>
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-3 pb-4 border-b last:border-0">
                      <div className={`w-2 h-2 mt-2 rounded-full ${
                        activity.type === 'success' ? 'bg-green-500' :
                        activity.type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                      }`}></div>
                      <div className="flex-1">
                        <p className="text-gray-800 font-medium">{activity.title}</p>
                        <p className="text-gray-500 text-sm">{activity.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Aksi Cepat</h3>
                <div className="space-y-3">
                  <button className="w-full flex items-center justify-between p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition">
                    <span className="text-blue-700 font-medium">Buat Pesanan Baru</span>
                    <ShoppingCart className="w-5 h-5 text-blue-700" />
                  </button>
                  <button className="w-full flex items-center justify-between p-4 bg-green-50 hover:bg-green-100 rounded-lg transition">
                    <span className="text-green-700 font-medium">Unduh Laporan</span>
                    <Download className="w-5 h-5 text-green-700" />
                  </button>
                  <button className="w-full flex items-center justify-between p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition">
                    <span className="text-purple-700 font-medium">Lihat Dokumen</span>
                    <FileText className="w-5 h-5 text-purple-700" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )

      case 'profile':
        return (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Profil Saya</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={userEmail}
                  readOnly
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-800"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap</label>
                <input
                  type="text"
                  placeholder="Masukkan nama lengkap"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nomor Telepon</label>
                <input
                  type="tel"
                  placeholder="Masukkan nomor telepon"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800"
                />
              </div>
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition">
                Simpan Perubahan
              </button>
            </div>
          </div>
        )

      case 'orders':
        return (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Pesanan Saya</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 text-gray-700">ID Pesanan</th>
                    <th className="text-left py-3 px-4 text-gray-700">Tanggal</th>
                    <th className="text-left py-3 px-4 text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 text-gray-700">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <tr key={i} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 text-gray-800">#123{i}</td>
                      <td className="py-3 px-4 text-gray-600">01/01/2024</td>
                      <td className="py-3 px-4">
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                          Selesai
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-800 font-semibold">Rp {i}50.000</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )

      case 'billing':
        return (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Pembayaran</h2>
            <div className="space-y-4">
              <div className="p-4 border border-gray-200 rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-gray-800">Metode Pembayaran</p>
                    <p className="text-gray-600 text-sm">•••• •••• •••• 4242</p>
                  </div>
                  <CreditCard className="w-8 h-8 text-gray-400" />
                </div>
              </div>
              <button className="text-blue-500 hover:text-blue-600 font-medium">
                + Tambah Metode Pembayaran
              </button>
            </div>
          </div>
        )

      case 'documents':
        return (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Dokumen</h2>
            <div className="space-y-3">
              {['Invoice #1234.pdf', 'Kontrak.pdf', 'Laporan_Bulanan.pdf'].map((doc, i) => (
                <div key={i} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div className="flex items-center space-x-3">
                    <FileText className="w-6 h-6 text-blue-500" />
                    <span className="text-gray-800">{doc}</span>
                  </div>
                  <Download className="w-5 h-5 text-gray-400 cursor-pointer hover:text-gray-600" />
                </div>
              ))}
            </div>
          </div>
        )

      case 'settings':
        return (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Pengaturan</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <p className="font-semibold text-gray-800">Notifikasi Email</p>
                  <p className="text-gray-600 text-sm">Terima email tentang aktivitas akun</p>
                </div>
                <input type="checkbox" className="w-5 h-5" defaultChecked />
              </div>
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <p className="font-semibold text-gray-800">Autentikasi Dua Faktor</p>
                  <p className="text-gray-600 text-sm">Tambah keamanan ekstra ke akun Anda</p>
                </div>
                <input type="checkbox" className="w-5 h-5" />
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-white p-2 rounded-lg shadow-lg"
      >
        {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-white shadow-lg transform transition-transform duration-300 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        <div className="p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-800">Member Area</h2>
          <p className="text-sm text-gray-600 mt-1">{userEmail}</p>
        </div>

        <nav className="p-4">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id)
                setSidebarOpen(false)
              }}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg mb-2 transition ${
                activeTab === item.id
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}

          <button
            onClick={onLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg mt-4 text-red-600 hover:bg-red-50 transition"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Keluar</span>
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 p-4 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8 mt-12 lg:mt-0">
            <h1 className="text-3xl font-bold text-gray-800">
              {menuItems.find(item => item.id === activeTab)?.label || 'Dashboard'}
            </h1>
            <Bell className="w-6 h-6 text-gray-600 cursor-pointer hover:text-gray-800" />
          </div>

          {renderContent()}
        </div>
      </main>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
        ></div>
      )}
    </div>
  )
}
