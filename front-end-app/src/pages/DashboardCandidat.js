const DashboardCandidat = () => {
    return (
      <div style={styles.container}>
        {/* Navbar */}
        <header style={styles.navbar}>
          <h1 style={styles.navbarBrand}>ERP Solution</h1>
          <nav style={styles.navLinks}>
            <a href="#" style={styles.navLink}>Home</a>
            <a href="#" style={styles.navLink}>About</a>
            <a href="#" style={styles.navLink}>Contact</a>
          </nav>
        </header>
  
        {/* Main Layout */}
        <div style={styles.main}>
          {/* Sidebar */}
          <aside style={styles.sidebar}>
            <ul style={styles.menu}>
              <li style={styles.menuItem}>Dashboard</li>
              <li style={styles.menuItem}>Analytics</li>
              <li style={styles.menuItem}>Inventory</li>
              <li style={styles.menuItem}>Sales</li>
              <li style={styles.menuItem}>Settings</li>
            </ul>
          </aside>
  
          {/* Content Area */}
          <main style={styles.content}>
            <h2 style={styles.contentHeader}>Welcome to the ERP Dashboard</h2>
            {/* Table */}
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.tableHeader}>Item ID</th>
                  <th style={styles.tableHeader}>Name</th>
                  <th style={styles.tableHeader}>Category</th>
                  <th style={styles.tableHeader}>Stock</th>
                  <th style={styles.tableHeader}>Price</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={styles.tableCell}>1</td>
                  <td style={styles.tableCell}>Item A</td>
                  <td style={styles.tableCell}>Category 1</td>
                  <td style={styles.tableCell}>100</td>
                  <td style={styles.tableCell}>$10.00</td>
                </tr>
                <tr>
                  <td style={styles.tableCell}>2</td>
                  <td style={styles.tableCell}>Item B</td>
                  <td style={styles.tableCell}>Category 2</td>
                  <td style={styles.tableCell}>50</td>
                  <td style={styles.tableCell}>$15.00</td>
                </tr>
                <tr>
                  <td style={styles.tableCell}>3</td>
                  <td style={styles.tableCell}>Item C</td>
                  <td style={styles.tableCell}>Category 1</td>
                  <td style={styles.tableCell}>75</td>
                  <td style={styles.tableCell}>$20.00</td>
                </tr>
              </tbody>
            </table>
          </main>
        </div>
  
        {/* Footer */}
        <footer style={styles.footer}>
          <p>&copy; 2024 ERP Solution. All Rights Reserved.</p>
        </footer>
      </div>
    );
  };
  
  // Inline styles for the layout
  const styles = {
    container: {
      fontFamily: "'Roboto', sans-serif", // Modern font
      display: "flex",
      flexDirection: "column",
      height: "100vh",
      backgroundColor: "#f4f6f9", // Light background
      color: "#4a4a4a", // Neutral text color
    },
    navbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      backgroundColor: "#343a40", // Dark, professional navbar
      color: "#fff",
      padding: "15px 30px",
      boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)", // Subtle shadow for depth
    },
    navbarBrand: {
      fontSize: "24px",
      fontWeight: "bold",
      textTransform: "uppercase",
      letterSpacing: "1px",
    },
    navLinks: {
      display: "flex",
      gap: "20px",
    },
    navLink: {
      color: "#ddd",
      textDecoration: "none",
      fontSize: "16px",
      fontWeight: "500",
      transition: "color 0.3s",
      cursor: "pointer",
    },
    navLinkHover: {
      color: "#f8f9fa",
    },
    main: {
      display: "flex",
      flex: 1,
      overflow: "hidden",
    },
    sidebar: {
      width: "220px",
      backgroundColor: "#ffffff", // Clean white
      padding: "20px",
      borderRight: "1px solid #ddd",
      boxShadow: "2px 0 4px rgba(0, 0, 0, 0.1)", // Subtle shadow for the sidebar
    },
    menu: {
      listStyle: "none",
      padding: 0,
    },
    menuItem: {
      padding: "12px 20px",
      marginBottom: "10px",
      fontSize: "16px",
      fontWeight: "500",
      color: "#4a4a4a",
      backgroundColor: "#f8f9fa",
      borderRadius: "6px",
      transition: "all 0.3s",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
    },
    menuItemHover: {
      backgroundColor: "#007BFF", // Highlight on hover
      color: "#fff",
      boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
    },
    menuItemIcon: {
      marginRight: "10px",
    },
    content: {
      flex: 1,
      padding: "30px",
      overflowY: "auto",
      backgroundColor: "#f4f6f9", // Matches container background
    },
    contentHeader: {
      marginBottom: "20px",
      fontSize: "22px",
      fontWeight: "bold",
      color: "#333",
    },
    table: {
      width: "100%",
      borderCollapse: "separate",
      borderSpacing: "0 8px", // Add space between rows
    },
    tableHeader: {
      backgroundColor: "#007BFF", // Professional blue
      color: "#fff",
      padding: "12px",
      textAlign: "left",
      fontWeight: "bold",
      textTransform: "uppercase",
      letterSpacing: "0.8px",
    },
    tableRow: {
      backgroundColor: "#fff", // Clean rows
      borderRadius: "6px",
      boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
    },
    tableCell: {
      padding: "12px",
      color: "#4a4a4a",
      fontSize: "14px",
    },
    tableCellHover: {
      backgroundColor: "#f8f9fa", // Highlight on hover
    },
    footer: {
      textAlign: "center",
      padding: "15px",
      backgroundColor: "#343a40",
      color: "#fff",
      fontSize: "14px",
      boxShadow: "0 -2px 4px rgba(0, 0, 0, 0.1)",
    },
  };
  
  export default DashboardCandidat;