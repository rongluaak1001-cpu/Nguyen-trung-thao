import { useState } from 'react'
import {
  Archive,
  BarChart3,
  Bell,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Download,
  FileCheck2,
  FileInput,
  FileOutput,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  Search,
  Settings,
  Users,
} from 'lucide-react'
import './App.css'

const incoming = [
  { no: '128', date: '18/12/2026', agency: 'Tỉnh ủy Gia Lai', symbol: '12-TB/TU', summary: 'Thông báo họp Ban Chấp hành Đảng bộ tỉnh', assignee: 'Nguyễn Thị Mai', status: 'Đang xử lý', due: '22/12' },
  { no: '127', date: '17/12/2026', agency: 'Ban Tuyên giáo Tỉnh ủy', symbol: '345-CV/BTGTU', summary: 'Triển khai công tác tuyên truyền cuối năm', assignee: 'Trần Văn Hùng', status: 'Sắp hết hạn', due: '20/12' },
  { no: '126', date: '16/12/2026', agency: 'Đảng ủy xã Đak Pơ', symbol: '89-CV/ĐU', summary: 'Báo cáo chuẩn bị lớp bồi dưỡng chính trị', assignee: 'Lê Thị Lan', status: 'Đã xử lý', due: '19/12' },
]

const navItems = [
  { label: 'Tổng quan', icon: LayoutDashboard },
  { label: 'Văn bản đến', icon: FileInput, badge: '12' },
  { label: 'Văn bản đi', icon: FileOutput },
  { label: 'Hồ sơ các lớp', icon: FolderKanban },
  { label: 'Học viên & chứng nhận', icon: GraduationCap },
  { label: 'Tra cứu & lưu trữ', icon: Archive },
]

function App() {
  const [activeNav, setActiveNav] = useState('Tổng quan')
  const [year, setYear] = useState('2026')

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <span>Đ</span>
          </div>
          <div>
            <strong>TRUNG TÂM CHÍNH TRỊ</strong>
            <span>Xã Đak Pơ</span>
          </div>
        </div>

        <nav className="main-nav">
          <p className="nav-caption">QUẢN LÝ VĂN THƯ</p>
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.label}
                className={`nav-item ${activeNav === item.label ? 'active' : ''}`}
                onClick={() => setActiveNav(item.label)}
              >
                <Icon size={18} strokeWidth={1.8} />
                <span>{item.label}</span>
                {item.badge && <b className="nav-badge">{item.badge}</b>}
              </button>
            )
          })}
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item">
            <Settings size={18} strokeWidth={1.8} />
            <span>Cài đặt danh mục</span>
          </button>
          <div className="user-card">
            <div className="avatar">TM</div>
            <div>
              <strong>Nguyễn Thị Mai</strong>
              <span>Văn thư</span>
            </div>
            <ChevronDown size={16} />
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Hệ thống điều hành</span>
            <ChevronRight size={14} />
            <strong>{activeNav}</strong>
          </div>
          <div className="top-actions">
            <button className="icon-button" aria-label="Thông báo">
              <Bell size={19} />
              <span className="notice-dot">3</span>
            </button>
            <button className="export-button">
              <Download size={17} />
              Xuất dữ liệu
            </button>
          </div>
        </header>

        <div className="content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">CHÀO BUỔI CHIỀU</p>
              <h1>Bảng điều hành</h1>
            </div>
            <div className="year-picker">
              <span>Năm</span>
              <button onClick={() => setYear(year === '2026' ? '2025' : '2026')}>
                {year} <ChevronDown size={14} />
              </button>
            </div>
          </div>

          <section className="stat-grid">
            <article className="stat-card red">
              <div className="stat-icon"><FileInput size={20} /></div>
              <div className="stat-content">
                <span>Văn bản đến</span>
                <strong>128</strong>
                <small><b>+12</b> so với tháng trước</small>
              </div>
            </article>
            <article className="stat-card blue">
              <div className="stat-icon"><FileOutput size={20} /></div>
              <div className="stat-content">
                <span>Văn bản đi</span>
                <strong>96</strong>
                <small><b>+8</b> so với tháng trước</small>
              </div>
            </article>
            <article className="stat-card amber">
              <div className="stat-icon"><Users size={20} /></div>
              <div className="stat-content">
                <span>Học viên</span>
                <strong>486</strong>
                <small><b>24 lớp</b> đang/đã mở</small>
              </div>
            </article>
            <article className="stat-card green">
              <div className="stat-icon"><FileCheck2 size={20} /></div>
              <div className="stat-content">
                <span>Giấy chứng nhận</span>
                <strong>452</strong>
                <small><b>93%</b> đã cấp</small>
              </div>
            </article>
          </section>

          <section className="middle-grid">
            <article className="panel chart-panel">
              <div className="panel-header">
                <div>
                  <h2>Tình hình văn bản</h2>
                  <p>Thống kê theo tháng — năm {year}</p>
                </div>
                <div className="legend">
                  <span><i className="dot incoming" />Văn bản đến</span>
                  <span><i className="dot outgoing" />Văn bản đi</span>
                </div>
              </div>
              <div className="chart">
                <div className="y-axis">
                  <span>40</span><span>30</span><span>20</span><span>10</span><span>0</span>
                </div>
                <div className="plot">
                  <div className="grid-line l1" /><div className="grid-line l2" />
                  <div className="grid-line l3" /><div className="grid-line l4" />
                  <div className="bars">
                    {[18, 23, 20, 28, 25, 32, 27, 35, 31, 30, 38, 34].map((v, i) => (
                      <div className="month" key={i}>
                        <div className="bar-wrap">
                          <span className="bar in" style={{ height: `${v * 2.15}px` }} />
                          <span className="bar out" style={{ height: `${[14,18,16,21,19,24,20,27,23,22,29,26][i] * 2.15}px` }} />
                        </div>
                        <span className="month-label">{i + 1}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>

            <article className="panel alert-panel">
              <div className="panel-header">
                <div>
                  <h2>Cần chú ý</h2>
                  <p>Công việc đang đến hạn</p>
                </div>
                <button className="text-button">Xem tất cả</button>
              </div>
              <div className="alert-list">
                <div className="alert-item">
                  <div className="alert-icon overdue"><Bell size={17} /></div>
                  <div><strong>3 văn bản đến</strong><span>Sắp hết hạn xử lý trong 2 ngày</span></div>
                  <ChevronRight size={16} />
                </div>
                <div className="alert-item">
                  <div className="alert-icon missing"><ClipboardList size={17} /></div>
                  <div><strong>5 hồ sơ lớp</strong><span>Còn thiếu thành phần hồ sơ</span></div>
                  <ChevronRight size={16} />
                </div>
                <div className="alert-item">
                  <div className="alert-icon cert"><GraduationCap size={17} /></div>
                  <div><strong>34 học viên</strong><span>Chờ cấp giấy chứng nhận</span></div>
                  <ChevronRight size={16} />
                </div>
              </div>
            </article>
          </section>

          <section className="panel document-panel">
            <div className="panel-header document-header">
              <div>
                <h2>Văn bản đến gần đây</h2>
                <p>Sổ đăng ký điện tử — năm {year}</p>
              </div>
              <div className="table-actions">
                <label className="search-box">
                  <Search size={16} />
                  <input placeholder="Tìm văn bản..." />
                </label>
                <button className="outline-button">Lọc <ChevronDown size={14} /></button>
                <button className="primary-button"><span>+</span> Thêm văn bản</button>
              </div>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>SỐ ĐẾN</th>
                    <th>NGÀY ĐẾN</th>
                    <th>CƠ QUAN GỬI</th>
                    <th>SỐ, KÝ HIỆU</th>
                    <th>TRÍCH YẾU</th>
                    <th>NGƯỜI XỬ LÝ</th>
                    <th>HẠN XỬ LÝ</th>
                    <th>TÌNH TRẠNG</th>
                  </tr>
                </thead>
                <tbody>
                  {incoming.map((row) => (
                    <tr key={row.no}>
                      <td><strong>{row.no}</strong></td>
                      <td>{row.date}</td>
                      <td>{row.agency}</td>
                      <td><span className="symbol">{row.symbol}</span></td>
                      <td className="summary-cell">{row.summary}</td>
                      <td>{row.assignee}</td>
                      <td>{row.due}</td>
                      <td><span className={`status ${row.status === 'Đã xử lý' ? 'done' : row.status === 'Sắp hết hạn' ? 'warning' : 'progress'}`}>{row.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="table-footer">
              <span>Hiển thị 1–3 trên 128 văn bản</span>
              <div className="pagination">
                <button disabled>‹</button>
                <button className="current">1</button>
                <button>2</button>
                <button>3</button>
                <span>...</span>
                <button>43</button>
                <button>›</button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default App
