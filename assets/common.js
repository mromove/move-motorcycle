/* MOVE-Motorcycle Admin — shared navbar/footer/auth guard */
(function () {
  const path = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const inSubfolder = window.location.pathname.toLowerCase().includes('/stock/');
  const prefix = inSubfolder ? '../' : '';
  const isLogin = path === 'index.html' || path === '';

  // Auth guard
  if (!isLogin && !sessionStorage.getItem('move_auth')) {
    window.location.href = prefix + 'index.html';
    return;
  }

  const navbarHTML = `
    <nav class="main-header navbar navbar-expand-lg navbar-move">
      <div class="container-fluid">
        <a class="navbar-brand" href="${prefix}dashboard.html">
          <i class="fas fa-motorcycle mr-2"></i>MOVE
        </a>
        <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#moveNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="moveNav">
          <ul class="navbar-nav mr-auto">
            <li class="nav-item"><a class="nav-link" data-page="dashboard.html" href="${prefix}dashboard.html"><i class="fas fa-tachometer-alt mr-1"></i>Dashboard</a></li>
            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle" data-toggle="dropdown" href="#"><i class="fas fa-cash-register mr-1"></i>Sales</a>
              <div class="dropdown-menu">
                <a class="dropdown-item" data-page="sales.html" href="${prefix}sales.html">Sales</a>
                <a class="dropdown-item" data-page="receive.html" href="${prefix}receive.html">Receipt</a>
              </div>
            </li>
            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle" data-toggle="dropdown" href="#"><i class="fas fa-boxes mr-1"></i>Stock</a>
              <div class="dropdown-menu">
                <a class="dropdown-item" data-page="product.html" href="${prefix}product.html">Products</a>
                <a class="dropdown-item" data-page="receiveorder.html" href="${prefix}stock/receiveorder.html">Receipt Orders</a>
                <a class="dropdown-item" data-page="receives.html" href="${prefix}stock/receives.html">Stock List</a>
              </div>
            </li>
            <li class="nav-item"><a class="nav-link" data-page="customer.html" href="${prefix}customer.html"><i class="fas fa-users mr-1"></i>Customer</a></li>
            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle" data-toggle="dropdown" href="#"><i class="fas fa-chart-bar mr-1"></i>Report</a>
              <div class="dropdown-menu">
                <a class="dropdown-item" data-page="report.html" href="${prefix}report.html">Report</a>
                <a class="dropdown-item" data-page="report_customer.html" href="${prefix}report_customer.html">Customer Report</a>
              </div>
            </li>
            <li class="nav-item"><a class="nav-link" data-page="product.html" href="${prefix}product.html"><i class="fas fa-cube mr-1"></i>Product</a></li>
            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle" data-toggle="dropdown" href="#"><i class="fas fa-cog mr-1"></i>Setting</a>
              <div class="dropdown-menu">
                <a class="dropdown-item" data-page="company.html" href="${prefix}company.html">Company</a>
                <a class="dropdown-item" data-page="staff.html" href="${prefix}staff.html">Staff</a>
                <a class="dropdown-item" data-page="technician.html" href="${prefix}technician.html">Technician</a>
                <a class="dropdown-item" data-page="authorization.html" href="${prefix}authorization.html">กำหนดสิทธิ์</a>
              </div>
            </li>
          </ul>
          <ul class="navbar-nav">
            <li class="nav-item"><a class="nav-link" data-page="search.html" href="${prefix}search.html"><i class="fas fa-search"></i></a></li>
            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle" data-toggle="dropdown" href="#">
                <i class="fas fa-user-circle mr-1"></i>Khun O
              </a>
              <div class="dropdown-menu dropdown-menu-right">
                <a class="dropdown-item" href="#" id="moveLogoutBtn"><i class="fas fa-sign-out-alt mr-2"></i>Logout</a>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </nav>`;

  const footerHTML = `
    <footer class="main-footer">
      <strong>Copyright &copy; 2020 Move-Motorcycle</strong> | Version 0.0.1
    </footer>`;

  document.addEventListener('DOMContentLoaded', function () {
    if (isLogin) return;

    const navSlot = document.getElementById('navbar-slot');
    const footSlot = document.getElementById('footer-slot');
    if (navSlot) navSlot.innerHTML = navbarHTML;
    if (footSlot) footSlot.innerHTML = footerHTML;

    // Highlight active nav item
    document.querySelectorAll('[data-page]').forEach(function (a) {
      if (a.getAttribute('data-page') === path) a.classList.add('active');
    });

    // Logout
    const logoutBtn = document.getElementById('moveLogoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function (e) {
        e.preventDefault();
        sessionStorage.removeItem('move_auth');
        window.location.href = prefix + 'index.html';
      });
    }
  });
})();
